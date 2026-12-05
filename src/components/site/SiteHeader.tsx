'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';

const ITEMS = [
  { href: '/news', label: 'ニュース', match: /^\/news/ },
  { href: '/service', label: 'サービス', match: /^\/(service|hakobunetlink|hakobunetdesk)/ },
  { href: '/company', label: '会社紹介', match: /^\/(company|experience)/ },
];
const CONTACT = {
  href: '/contact',
  label: 'お問い合わせ',
  match: /^\/contact/,
};

export default function SiteHeader() {
  const pathname = usePathname() ?? '';
  // 開いたときの pathname を保持する。遷移すると一致しなくなり自動で閉じる
  const [openAt, setOpenAt] = useState<string | null>(null);
  const menuOpen = openAt === pathname;
  const setMenuOpen = (o: boolean) => setOpenAt(o ? pathname : null);

  // Esc で閉じる
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpenAt(null);
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  const cur = (m: RegExp) => (m.test(pathname) ? ('page' as const) : undefined);

  return (
    <header className="hd">
      <Link href="/" aria-label="はこぶねっと トップへ">
        <Image
          src="/png/LOGO_LOGOTYPE_TAG_C.png"
          alt="はこぶねっと"
          width={780}
          height={214}
          priority
        />
      </Link>
      <nav className="nav dot" aria-label="メインメニュー">
        {ITEMS.map((i) => (
          <Link key={i.href} href={i.href} aria-current={cur(i.match)}>
            {i.label}
          </Link>
        ))}
        <Link href={CONTACT.href} className="cta" aria-current={cur(CONTACT.match)}>
          {CONTACT.label}
        </Link>
      </nav>
      <button
        className="menu"
        type="button"
        aria-expanded={menuOpen}
        aria-controls="mnav"
        aria-label={menuOpen ? 'メニューを閉じる' : 'メニューを開く'}
        onClick={() => setMenuOpen(!menuOpen)}
      >
        <span />
        <span />
        <span />
      </button>
      <nav className={`mnav dot${menuOpen ? ' open' : ''}`} id="mnav" aria-label="スマホ用メニュー">
        {ITEMS.map((i) => (
          <Link key={i.href} href={i.href} aria-current={cur(i.match)}>
            {i.label}
          </Link>
        ))}
        <Link href={CONTACT.href} className="pbtn" aria-current={cur(CONTACT.match)}>
          {CONTACT.label}
        </Link>
      </nav>
    </header>
  );
}
