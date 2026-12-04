// app/api/contact/route.js

import { NextResponse } from 'next/server';
import { SESv2Client, SendEmailCommand } from '@aws-sdk/client-sesv2';

// Edgeランタイムでは環境変数やIAM権限の問題が起きやすいため、Node.jsを明示
export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

// メールアドレスの簡易バリデーション（Reply-To用の最低限チェック）
const isEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

// HTMLサニタイズ
const esc = (s) =>
  String(s).replace(
    /[&<>"']/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]
  );

const inquiryTypeMap = {
  service: 'サービスについて',
  price: '料金について',
  support: 'サポートについて',
  other: 'その他',
};

const ses = new SESv2Client({
  region: process.env.REGION || 'ap-northeast-1',
});

export async function POST(request) {
  try {
    const {
      SES_MAIL_ADDRESS, // 送信元かつ受信先（SESで認証済みのアドレス）
    } = process.env;

    if (!SES_MAIL_ADDRESS) {
      throw new Error('SES_MAIL_ADDRESS が未設定です');
    }

    const { name, email, phone, inquiry_type, message } = await request.json();

    // 必須項目のチェック
    if (!name || !message) throw new Error('name / message は必須です');
    const jpType = inquiryTypeMap[inquiry_type] || String(inquiry_type || 'その他');

    const subject = `お問い合わせ: ${jpType}`;
    const textBody = `お名前: ${name}
          メールアドレス: ${email || '未記入'}
          電話番号: ${phone || '未記入'}
          お問い合わせ種類: ${jpType}

          内容:
          ${message}`;

    const htmlBody = `<p><strong>お名前:</strong> ${esc(name)}</p>
      <p><strong>メールアドレス:</strong> ${esc(email || '未記入')}</p>
      <p><strong>電話番号:</strong> ${esc(phone || '未記入')}</p>
      <p><strong>お問い合わせ種類:</strong> ${esc(jpType)}</p>
      <p><strong>内容:</strong><br>${esc(message).replace(/\n/g, '<br>')}</p>`;

    const cmd = new SendEmailCommand({
      FromEmailAddress: SES_MAIL_ADDRESS,
      Destination: { ToAddresses: [SES_MAIL_ADDRESS] },
      ReplyToAddresses: isEmail(email) ? [email] : undefined,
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
      { status: 500 }
    );
  }
}
