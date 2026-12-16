import type { Metadata, Viewport } from 'next';
import Link from 'next/link';
import NavBar from './components/NavBar';
import { site } from './lib/site';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: 'Velora Telecommunications · Local fiber internet, starting in Franklin, PA',
    template: '%s · Velora Telecommunications',
  },
  description:
    'Locally owned fiber internet, starting in Franklin, PA. Up to 2.5 Gig symmetrical, unlimited data, price lock, no deposits, and local technicians.',
  openGraph: {
    siteName: site.name,
    type: 'website',
    images: ['/velora-v-logo.png'],
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#070B17',
};

const footerCols = [
  {
    title: 'Internet',
    links: [
      ['/plans', 'Home internet'],
      ['/plans#addons', 'Add-ons'],
      ['/plans#heroes', 'Hometown Heroes'],
      ['/apartments', 'Apartments & property owners'],
      ['/business', 'Business internet'],
      ['/network', 'Our network'],
    ],
  },
  {
    title: 'Company',
    links: [
      ['/about', 'About Velora'],
      ['/faq', 'FAQ'],
      ['/contact', 'Contact'],
      ['/reserve', 'Reserve your spot'],
    ],
  },
];

const legal = [
  ['/broadband-labels', 'Broadband Facts'],
  ['/network-management', 'Network Management'],
  ['/discounts', 'Discounts'],
  ['/support', 'Support'],
  ['/privacy', 'Privacy'],
  ['/terms', 'Terms'],
];

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a href="#main" className="skip">Skip to content</a>
        <NavBar />
        <main id="main">{children}</main>

        <footer className="footer">
          <div className="wrap footer__grid">
            <div className="footer__brand">
              <img src="/velora-logo.png" alt="Velora Telecom" className="footer__logo" />
              <p>
                Locally owned fiber internet for the people and businesses of Venango County, starting in Franklin, Pennsylvania.
              </p>
            </div>
            {footerCols.map((c) => (
              <div key={c.title}>
                <div className="footer__title">{c.title}</div>
                <ul>
                  {c.links.map(([href, label]) => (
                    <li key={href}>
                      <Link href={href}>{label}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <div>
              <div className="footer__title">Get in touch</div>
              <ul>
                <li><a href={`mailto:${site.email}`}>{site.email}</a></li>
                <li><a href={site.phoneHref}>{site.phone}</a></li>
                <li className="muted">{site.area}</li>
              </ul>
            </div>
          </div>
          <div className="wrap footer__legal">
            <span>© {new Date().getFullYear()} Velora Telecommunications LLC</span>
            <nav className="footer__legalnav" aria-label="Legal and disclosures">
              {legal.map(([href, label]) => (
                <Link key={href} href={href}>{label}</Link>
              ))}
            </nav>
          </div>
        </footer>
      </body>
    </html>
  );
}
