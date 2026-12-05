// app/api/contact/route.js

import { NextResponse } from 'next/server';
import { SESv2Client, SendEmailCommand } from '@aws-sdk/client-sesv2';

// Edgeランタイムでは環境変数やIAM権限の問題が起きやすいため、Node.jsを明示
export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

// メールアドレスの簡易バリデーション（Reply-To用の最低限チェック）
// , < > " 空白 制御文字（U+0085 含む）を含むものは拒否（Reply-To への注入防止）
const isEmail = (v) =>
  /^[^\s@,<>"\u0000-\u001f\u007f-\u009f]+@[^\s@,<>"\u0000-\u001f\u007f-\u009f]+\.[^\s@,<>"\u0000-\u001f\u007f-\u009f]+$/.test(
    v,
  );

// HTMLサニタイズ
const esc = (s) =>
  String(s).replace(
    /[&<>"']/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c],
  );

const inquiryTypeMap = {
  consult: '開発のご相談',
  estimate: 'お見積り',
  media: '取材・講演',
  other: 'その他',
  // 旧フォームの値（デプロイ直後に古いページから送信された場合の互換。UI には出さない）
  service: 'サービスについて',
  price: '料金について',
  support: 'サポートについて',
};

// 文字数の上限（超えたら 400）
const LIMITS = { name: 100, company: 100, email: 254, phone: 30, message: 5000 };

const bad = (error) => NextResponse.json({ success: false, error }, { status: 400 });

const ses = new SESv2Client({
  region: process.env.REGION || 'ap-northeast-1',
});

export async function POST(request) {
  let data;
  try {
    data = await request.json();
  } catch {
    return bad('リクエストの形式が正しくありません');
  }
  if (!data || typeof data !== 'object' || Array.isArray(data)) {
    return bad('リクエストの形式が正しくありません');
  }

  // 文字列以外（オブジェクト等）は拒否。任意項目は未指定なら空文字
  const { inquiry_type, name, company = '', email, phone = '', message } = data;
  const fields = { name, company, email, phone, message };
  for (const [key, max] of Object.entries(LIMITS)) {
    if (typeof fields[key] !== 'string') return bad('入力内容が正しくありません');
    if (fields[key].length > max) return bad('入力が長すぎる項目があります');
  }
  if (!name.trim() || !message.trim()) return bad('お名前とご相談内容は必須です');
  if (!isEmail(email)) return bad('メールアドレスの形式が正しくありません');
  if (typeof inquiry_type !== 'string' || !Object.hasOwn(inquiryTypeMap, inquiry_type))
    return bad('ご用件が正しくありません');

  try {
    const {
      SES_MAIL_ADDRESS, // 送信元かつ受信先（SESで認証済みのアドレス）
    } = process.env;

    if (!SES_MAIL_ADDRESS) {
      throw new Error('SES_MAIL_ADDRESS が未設定です');
    }

    // 件名はマップ済みの固定ラベルのみ（入力値は入れない）
    const jpType = inquiryTypeMap[inquiry_type];
    const subject = `お問い合わせ: ${jpType}`;
    const textBody = [
      `お名前: ${name}`,
      `会社名・団体名: ${company || '未記入'}`,
      `メールアドレス: ${email}`,
      `電話番号: ${phone || '未記入'}`,
      `お問い合わせ種類: ${jpType}`,
      '',
      '内容:',
      message,
    ].join('\n');

    const htmlBody = `<p><strong>お名前:</strong> ${esc(name)}</p>
      <p><strong>会社名・団体名:</strong> ${esc(company || '未記入')}</p>
      <p><strong>メールアドレス:</strong> ${esc(email)}</p>
      <p><strong>電話番号:</strong> ${esc(phone || '未記入')}</p>
      <p><strong>お問い合わせ種類:</strong> ${esc(jpType)}</p>
      <p><strong>内容:</strong><br>${esc(message).replace(/\n/g, '<br>')}</p>`;

    const cmd = new SendEmailCommand({
      FromEmailAddress: SES_MAIL_ADDRESS,
      Destination: { ToAddresses: [SES_MAIL_ADDRESS] },
      ReplyToAddresses: [email],
      Content: {
        Simple: {
          Subject: { Data: subject, Charset: 'UTF-8' },
          Body: {
            Text: { Data: textBody, Charset: 'UTF-8' },
            Html: { Data: htmlBody, Charset: 'UTF-8' },
          },
        },
      },
    });

    await ses.send(cmd);
    return NextResponse.json({ success: true });
  } catch (err) {
    // 本番ではログ量を調整
    console.error('SES error', {
      name: err?.name,
      code: err?.code,
      status: err?.$metadata?.httpStatusCode,
      response: err?.$response,
      message: err?.message,
    });
    return NextResponse.json(
      { success: false, error: 'メール送信に失敗しました' },
      { status: 500 },
    );
  }
}
