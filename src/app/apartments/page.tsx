import type { Metadata } from 'next';
import Link from 'next/link';
import PageHero from '../components/PageHero';
import Icon, { IconName } from '../components/Icon';
import CtaBand from '../components/CtaBand';
import { site } from '../lib/site';

export const metadata: Metadata = {
  title: 'Apartments & property owners',
  description: 'Bulk fiber for every unit at no build cost to the property owner. Velora brings fiber to apartment communities, starting in Franklin, PA.',
};

const points: { icon: IconName; title: string; body: string }[] = [
  { icon: 'tag', title: 'No build cost', body: 'We bring fiber into your property at no build cost to the owner. No construction bill.' },
  { icon: 'building', title: 'Bulk fiber for every unit', body: 'Fast internet in every unit as a building-wide amenity residents can use from move-in day. Contact us for pricing.' },
  { icon: 'users', title: 'Resident plans', body: 'Prefer residents choose their own? They sign up for a Velora plan directly, with no deposits or credit checks.' },
  { icon: 'star', title: 'Units that rent faster', body: 'Fiber with symmetrical speeds is one of the first things renters look for. Make your listings stand out.' },
];

const steps = [
  ['Get in touch', 'Tell us about your property: where it is and how many units.'],
  ['We plan the build', 'Our team works out the route and the in-building wiring with you.'],
  ['Fiber goes in', 'We handle the construction, at no build cost to you.'],
  ['Residents connect', 'Bulk service turns on, or residents pick their own plan.'],
];

export default function Apartments() {
  return (
    <>
      <PageHero eyebrow="Apartments & property owners" title={<>Fiber for your building, <span className="grad">no build cost.</span></>}>
        Bulk fiber for every unit at no build cost to the property owner, with resident plans that make your units
        more attractive to renters. Contact us for pricing.
      </PageHero>

      <section className="wrap section section--flush">
        <div className="features features--4">
          {points.map((p) => (
            <div key={p.title} className="feature">
              <div className="feature__icon"><Icon name={p.icon} /></div>
              <h3>{p.title}</h3>
              <p>{p.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="wrap section">
        <div className="build">
          <div>
            <div className="eyebrow">How it works</div>
            <h2>From first call to first connection.</h2>
            <p className="muted">
              Apartment communities are first in line for the Velora network. If you own or manage a property in
              our build area, now is the time to talk.
            </p>
            <div className="actions">
              <Link href="/contact" className="btn btn--primary">Talk to us about your property</Link>
              <a href={site.phoneHref} className="btn btn--ghost"><Icon name="phone" size={16} /> {site.phone}</a>
            </div>
          </div>
          <ol className="areas">
            {steps.map(([t, b], i) => (
              <li key={t}>
                <span className="areas__n">0{i + 1}</span>
                <div>
                  <strong>{t}</strong>
                  <p>{b}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <CtaBand
        title="Live in an apartment?"
        body="Reserve your spot and tell us your building. The more residents who sign up, the sooner we build there."
      />
    </>
  );
}
