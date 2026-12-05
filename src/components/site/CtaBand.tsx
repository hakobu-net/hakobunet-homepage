import Link from 'next/link';
import Phrase from '@/components/site/Phrase';

export default function CtaBand() {
  return (
    <section className="cta-band">
      <p className="dot" style={{ margin: '0 0 6px', fontSize: 18, color: 'var(--sea2)' }}>
        NEXT STAGE
      </p>
      <p
        className="dot"
        style={{
          margin: '0 0 22px',
          fontSize: 'clamp(22px,3.4vw,32px)',
          lineHeight: 1.4,
        }}
      >
        <Phrase>つぎの冒険は、あなたの想いから。</Phrase>
      </p>
      <Link href="/contact" className="pbtn" style={{ fontSize: 20, padding: '12px 36px' }}>
        ▶ お問い合わせ
      </Link>
    </section>
  );
}
