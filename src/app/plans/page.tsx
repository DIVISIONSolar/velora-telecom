import type { Metadata } from 'next';
import Link from 'next/link';
import PageHero from '../components/PageHero';
import Plans from '../components/Plans';
import Icon from '../components/Icon';
import CtaBand from '../components/CtaBand';
import { site } from '../lib/site';

export const metadata: Metadata = {
  title: 'Home internet plans',
  description: 'Symmetrical fiber from $20/month. 100 Mbps, 300 Mbps, 1 Gig and 2.5 Gig, with no deposits and no promo-price jumps.',
};

export default function PlansPage() {
  return (
    <>
      <PageHero eyebrow="Home internet · Coming soon" title={<>Fiber plans with <span className="grad">honest prices.</span></>}>
        Every plan is symmetrical, with the same speed up and down. No first-year promo tricks, no surprise hikes,
        and no deposits or credit checks.
      </PageHero>

      <section className="wrap section section--flush">
        <Plans />
      </section>

      <section className="wrap section section--tight">
        <div className="split">
          <div className="tile tile--static">
            <div className="feature__icon"><Icon name="heart" /></div>
            <div className="eyebrow">Essential · $20/month</div>
            <h3>Affordable internet for every household.</h3>
            <p>
              Our 100 Mbps Essential plan is for income-qualified households, because a good connection matters
              for school, work and staying in touch. Reach out and we’ll walk you through whether you qualify.
            </p>
          </div>
          <div className="tile tile--static" id="heroes">
            <div className="feature__icon"><Icon name="star" /></div>
            <div className="eyebrow">Hometown Heroes discount</div>
            <h3>Special pricing for the people who keep us safe.</h3>
            <p>
              Police, firefighters (including volunteers), EMS, and hospital and healthcare workers get special
              pricing on Velora fiber. Mention it when you reserve your spot.
            </p>
          </div>
        </div>
      </section>

      <section className="wrap section section--tight">
        <div className="note">
          <div>
            <strong>Questions about which plan fits?</strong>
            <p className="muted">Call or email us. You’ll talk to someone right here in Franklin.</p>
          </div>
          <div className="actions">
            <a href={site.phoneHref} className="btn btn--ghost"><Icon name="phone" size={16} /> {site.phone}</a>
            <Link href="/faq" className="btn btn--ghost">Read the FAQ</Link>
          </div>
        </div>
      </section>

      <CtaBand title="Reserve your plan today." />
    </>
  );
}
