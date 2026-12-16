import type { Metadata } from 'next';
import Link from 'next/link';
import PageHero from '../components/PageHero';
import PrelaunchNotice from '../components/PrelaunchNotice';
import Plans from '../components/Plans';
import Included from '../components/Included';
import Icon from '../components/Icon';
import CtaBand from '../components/CtaBand';
import { addons, site } from '../lib/site';

export const metadata: Metadata = {
  title: 'Home internet plans',
  description: 'Symmetrical fiber from $20/month. 100 Mbps, 300 Mbps, 1 Gig and 2.5 Gig, with unlimited data, no deposits and no promo-price hikes.',
};

export default function PlansPage() {
  return (
    <>
      <PrelaunchNotice />
      <PageHero eyebrow="Home internet · Coming soon" title={<>Fiber plans with <span className="grad">honest prices.</span></>}>
        All plans are fiber and symmetrical, with the same speed up and down. Unlimited data, no deposits, and no
        promo-price hikes.
      </PageHero>

      <section className="wrap section section--flush">
        <Plans later="5 Gig and 10 Gig plans are coming later." />
      </section>

      <section className="wrap section section--tight">
        <div className="section__head">
          <div className="eyebrow">Included with every plan</div>
          <h2>No fine print. It’s all included.</h2>
        </div>
        <Included />
        <p className="muted small-link">
          <Link href="/network">How we keep the network fast and reliable <Icon name="arrow" size={14} /></Link>
        </p>
      </section>

      <section className="wrap section section--tight" id="addons">
        <div className="section__head">
          <div className="eyebrow">Add-ons</div>
          <h2>Extras when you need them.</h2>
        </div>
        <div className="addons">
          {addons.map((a) => (
            <div key={a.name} className="addon" id={a.name === 'Hometown Heroes' ? 'heroes' : undefined}>
              <div className="addon__top">
                <strong>{a.name}</strong>
                <span className="addon__price">{a.price}</span>
              </div>
              <p>{a.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="wrap section section--tight">
        <div className="split">
          <div className="tile tile--static">
            <div className="feature__icon"><Icon name="heart" /></div>
            <div className="eyebrow">Essentials · $20/month</div>
            <h3>Affordable internet for every household.</h3>
            <p>
              Our 100 Mbps Essentials plan is for households in a qualifying program such as SNAP, Medicaid, SSI,
              WIC, federal housing assistance, or free or reduced-price school lunch.{' '}
              <Link href="/discounts#essentials">Eligibility details</Link>
            </p>
          </div>
          <div className="tile tile--static">
            <div className="feature__icon"><Icon name="star" /></div>
            <div className="eyebrow">Hometown Heroes · $10 off</div>
            <h3>$10 off for the people who keep us safe.</h3>
            <p>
              Police, firefighters (including volunteers), EMS and healthcare workers get $10 off every month.
              One per household, verified with a work ID, badge or pay stub.{' '}
              <Link href="/discounts">Discount rules</Link>
            </p>
          </div>
        </div>
      </section>

      <section className="wrap section section--tight">
        <div className="note">
          <div>
            <strong>Questions about which plan fits?</strong>
            <p className="muted">Email us for the fastest reply. We’re a small team, so calls may not be answered right away.</p>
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
