'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import styles from './contact.module.css';
import Wbr from '@/components/site/Wbr';

const KINDS = [
  { value: 'consult', label: '開発のご相談' },
  { value: 'estimate', label: 'お見積り' },
  { value: 'media', label: '取材・講演' },
  { value: 'other', label: 'その他' },
] as const;

const STEPS = ['1 にゅうりょく', '2 かくにん', '3 かんりょう'];
const HEADINGS = ['にゅうりょく', 'かくにん', 'かんりょう'];

const EMPTY = { inquiry_type: 'consult', name: '', company: '', email: '', phone: '', message: '' };

export default function ContactForm() {
  const [step, setStep] = useState(0);
  const [v, setV] = useState(EMPTY);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');
  const headingRef = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);

  // ステップ切替時に見出しへフォーカス（初回表示では動かさない）
  useEffect(() => {
    if (moved.current) headingRef.current?.focus();
  }, [step]);

  const go = (n: number) => {
    moved.current = true;
    setError('');
    setStep(n);
  };
  const set = (k: keyof typeof EMPTY) => (e: { target: { value: string } }) =>
    setV((p) => ({ ...p, [k]: e.target.value }));

  const send = async () => {
    setSending(true);
    setError('');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(v),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.success) {
        setError(
          res.status === 400 && data.error
            ? data.error
            : '送信に失敗しました。お手数ですが、時間をおいて再度お試しください。',
        );
        return;
      }
      setV(EMPTY);
      go(2);
    } catch {
      setError('送信に失敗しました。お手数ですが、時間をおいて再度お試しください。');
    } finally {
      setSending(false);
    }
  };

  const kindLabel = KINDS.find((k) => k.value === v.inquiry_type)?.label;
  const rows: [string, string][] = [
    ['ご用件', kindLabel ?? ''],
    ['お名前', v.name],
    ['会社名・団体名', v.company || '未記入'],
    ['メールアドレス', v.email],
    ['電話番号', v.phone || '未記入'],
    ['ご相談内容', v.message],
  ];

  return (
    <div>
      <ol className={`${styles.steps} dot`} aria-label="お問い合わせの手順">
        {STEPS.flatMap((s, i) => [
          i > 0 && (
            <li key={`a${i}`} aria-hidden="true" className={styles.ar}>
              ▶
            </li>
          ),
          <li key={s} aria-current={i === step ? 'step' : undefined}>
            {s}
          </li>,
        ])}
      </ol>

      <form
        className={`box ${styles.fm}`}
        onSubmit={(e) => {
          e.preventDefault();
          if (step === 0) {
            if (!v.name.trim() || !v.message.trim()) {
              setError('お名前とご相談内容を入力してください。');
              return;
            }
            if (!/^[^\s@,<>"]+@[^\s@,<>"]+\.[^\s@,<>"]+$/.test(v.email)) {
              setError('メールアドレスの形式が正しくありません。');
              return;
            }
            go(1);
          } else if (step === 1 && !sending) send();
        }}
      >
        <h2 ref={headingRef} tabIndex={-1} className={`dot ${styles.step}`}>
          {HEADINGS[step]}
        </h2>

        {error && (
          <p role="alert" className={styles.err}>
            {error}
          </p>
        )}

        {step === 0 && (
          <>
            <p className="dot" style={{ margin: 0, fontSize: 16, color: 'var(--sea2)' }}>
              <Wbr parts={['はこぶロボ', '「まだ ', 'まとまってなくても ', 'だいじょうぶ！」']} />
            </p>
            <fieldset>
              <legend className={`dot ${styles.lb}`}>
                ご用件 <span className={styles.req}>必須</span>
              </legend>
              <div className={styles.kinds}>
                {KINDS.map((k) => (
                  <label key={k.value} className="dot">
                    <input
                      type="radio"
                      name="inquiry_type"
                      value={k.value}
                      checked={v.inquiry_type === k.value}
                      onChange={set('inquiry_type')}
                    />
                    {k.label}
                  </label>
                ))}
              </div>
            </fieldset>
            <label>
              <span className={`dot ${styles.lb}`}>
                お名前 <span className={styles.req}>必須</span>
              </span>
              <input
                className={styles.field}
                type="text"
                autoComplete="name"
                placeholder="例）日田 太郎"
                required
                maxLength={100}
                value={v.name}
                onChange={set('name')}
              />
            </label>
            <label>
              <span className={`dot ${styles.lb}`}>会社名・団体名</span>
              <input
                className={styles.field}
                type="text"
                autoComplete="organization"
                placeholder="例）〇〇株式会社"
                maxLength={100}
                value={v.company}
                onChange={set('company')}
              />
            </label>
            <label>
              <span className={`dot ${styles.lb}`}>
                メールアドレス <span className={styles.req}>必須</span>
              </span>
              <input
                className={styles.field}
                type="email"
                autoComplete="email"
                placeholder="例）info@example.com"
                required
                maxLength={254}
                value={v.email}
                onChange={set('email')}
              />
            </label>
            <label>
              <span className={`dot ${styles.lb}`}>電話番号</span>
              <input
                className={styles.field}
                type="tel"
                autoComplete="tel"
                placeholder="例）0973-00-0000"
                maxLength={30}
                value={v.phone}
                onChange={set('phone')}
              />
            </label>
            <label>
              <span className={`dot ${styles.lb}`}>
                ご相談内容 <span className={styles.req}>必須</span>
              </span>
              <textarea
                className={styles.field}
                rows={6}
                placeholder="やりたいこと、困っていること、なんでもどうぞ。"
                required
                maxLength={5000}
                value={v.message}
                onChange={set('message')}
              />
            </label>
            <div>
              <button type="submit" className="pbtn" style={{ fontSize: 20, padding: '12px 36px' }}>
                ▶ かくにん画面へ
              </button>
            </div>
          </>
        )}

        {step === 1 && (
          <>
            <dl className={styles.confirm}>
              {rows.map(([k, val]) => (
                <div key={k}>
                  <dt>{k}</dt>
                  <dd>{val}</dd>
                </div>
              ))}
            </dl>
            <div className={styles.actions}>
              <button type="button" className="pbtn" disabled={sending} onClick={() => go(0)}>
                ◀ もどる
              </button>
              <button type="submit" className="pbtn" disabled={sending}>
                {sending ? 'そうしんちゅう…' : '▶ そうしんする'}
              </button>
            </div>
          </>
        )}

        {step === 2 && (
          <>
            <p style={{ margin: 0 }}>
              お問い合わせありがとうございました。内容を確認のうえ、メールでご連絡します。
            </p>
            <div>
              <Link href="/" className="pbtn">
                ▶ トップへ
              </Link>
            </div>
          </>
        )}
      </form>
    </div>
  );
}
