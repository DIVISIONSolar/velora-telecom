'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const links = [
  { href: '/plans', label: 'Home Internet' },
  { href: '/apartments', label: 'Apartments' },
  { href: '/business', label: 'Business' },
  { href: '/network', label: 'Network' },
  { href: '/about', label: 'About' },
  { href: '/faq', label: 'FAQ' },
  { href: '/contact', label: 'Contact' },
];

export default function NavBar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => setOpen(false), [pathname]);

  return (
    <nav className="nav">
      <div className="wrap nav__bar">
        <Link href="/" className="nav__logo" aria-label="Velora Telecommunications home">
          <img src="/velora-logo.png" alt="Velora Telecom" />
        </Link>

        <div className="nav__links">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className={`nav__link${pathname === l.href ? ' is-active' : ''}`}>
              {l.label}
            </Link>
          ))}
          <Link href="/reserve" className="btn btn--primary btn--sm">
            Reserve your spot
          </Link>
        </div>

        <button
          className="nav__toggle"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          <svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
            {open ? <path d="M5 5l12 12M17 5L5 17" /> : <path d="M3 6h16M3 11h16M3 16h16" />}
          </svg>
        </button>
      </div>

      {open && (
        <div className="nav__mobile">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="nav__link">
              {l.label}
            </Link>
          ))}
          <Link href="/reserve" className="btn btn--primary btn--block">
            Reserve your spot
          </Link>
        </div>
      )}
    </nav>
  );
}
