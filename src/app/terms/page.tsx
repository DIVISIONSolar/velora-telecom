import type { Metadata } from 'next';
import Link from 'next/link';
import PageHero from '../components/PageHero';
import { site } from '../lib/site';

export const metadata: Metadata = {
  title: 'Service terms',
  description: 'Network and discount terms for Velora Telecommunications service.',
};

export default function Terms() {
  return (
    <>
      <PageHero eyebrow="Service terms" title="Service terms">
        The plain-English details behind our plans.
      </PageHero>

      <section className="wrap section section--flush">
        <div className="prose terms">
          <h2 id="network">Network and IP addresses</h2>
          <p>
            Home plans other than 2.5 Gig use shared IPv4 (CGNAT) along with full native IPv6. Customers who need a
            public IPv4 address for hosting, gaming servers or remote access can add a static IP for $10/mo. The
            2.5 Gig home plan includes a public IPv4 address, and every business plan includes 1 static IP.
          </p>

          <h2 id="heroes">Hometown Heroes discount</h2>
          <ul>
            <li>$10 off per month for police, firefighters (including volunteers), EMS and healthcare workers.</li>
            <li>One discount per household.</li>
            <li>Verified with a work ID, badge or pay stub.</li>
            <li>Can’t be combined with the Essentials plan.</li>
          </ul>

          <h2 id="attacks">Attack mitigation</h2>
          <p>
            If a denial-of-service attack is too large to filter, the targeted IP may be temporarily blackholed to
            protect the network. Service is restored as soon as the attack stops.
          </p>

          <h2>Questions</h2>
          <p>
            Call <a href={site.phoneHref}>{site.phone}</a> or email <a href={`mailto:${site.email}`}>{site.email}</a>.
            See also the <Link href="/faq">FAQ</Link>.
          </p>
        </div>
      </section>
    </>
  );
}
