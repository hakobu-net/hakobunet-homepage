import Link from 'next/link';
import Ship from './Ship';
import Phrase from '@/components/site/Phrase';

type Crumb = { href?: string; label: string };

export default function SubHero({
  stage,
  title,
  catchCopy,
  lead,
  crumbs,
  small = false,
}: {
  stage: string;
  title: string;
  /** h1 の下に出すゲーム風の小見出し。h1 は検索・AI 向けに何のページか分かる言葉にする */
  catchCopy?: string;
  lead?: string;
  crumbs: Crumb[];
  /** 長いタイトル（ニュース記事）用に見出しを小さくする */
  small?: boolean;
}) {
  return (
    <section className="hero" aria-label={stage}>
      <span className="cl" aria-hidden="true" style={{ left: '12%', top: '26%' }} />
      <span
        className="cl"
        aria-hidden="true"
        style={{ left: '62%', top: '40%', transform: 'scale(.75)' }}
      />
      <div className="mtn" aria-hidden="true" />
      <div className="sea" aria-hidden="true">
        <div className="wave" />
      </div>
      <Ship />
      <div className={small ? 'ttl sm' : 'ttl'}>
        <p className="crumb dot">
          {crumbs.map((c, i) => (
            <span key={c.label}>
              {i > 0 && ' ▶ '}
              {c.href ? <Link href={c.href}>{c.label}</Link> : c.label}
            </span>
          ))}
        </p>
        <div className="box">
          <p className="st dot">STAGE {stage}</p>
          <h1 className="dot">
            <Phrase>{title}</Phrase>
          </h1>
          {catchCopy && (
            <p className="cc dot">
              <Phrase>{catchCopy}</Phrase>
            </p>
          )}
          {lead && (
            <p className="lead">
              <Phrase>{lead}</Phrase>
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
