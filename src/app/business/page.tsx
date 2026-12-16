import type { Metadata } from 'next';
import Link from 'next/link';
import PageHero from '../components/PageHero';
import PrelaunchNotice from '../components/PrelaunchNotice';
import Plans from '../components/Plans';
import Icon, { IconName } from '../components/Icon';
import CtaBand from '../components/CtaBand';
import { businessPlans, site } from '../lib/site';

export const metadata: Metadata = {
  title: 'Business internet',
  description: 'Symmetrical business fiber from $80/month, starting in Franklin, PA, with a static IP on every plan, IP blocks, SLA options and dedicated internet.',
};

const extras: { icon: IconName; title: string; body: string }[] = [
  { icon: 'server', title: 'Static IP blocks', body: '/29 (5 usable) for $30/mo or /28 (13 usable) for $55/mo, on top of the static IP every plan includes.' },
  { icon: 'pin', title: 'Priority support', body: 'Local technicians and real people on the phone, with business customers at the front of the line.' },
  { icon: 'shield', title: 'SLA options', body: 'Uptime and repair commitments in writing, available on dedicated service.' },
  { icon: 'users', title: 'Managed networking & WiFi', body: 'We design, install and look after your network and WiFi, priced to fit your space.' },
];

export default function Business() {
  return (
    <>
      <PrelaunchNotice />
      <PageHero eyebrow="Business internet" title={<>Fiber that keeps <span className="grad">business moving.</span></>}>
        Symmetrical fiber for local businesses. Every business plan includes 1 static IP, with dedicated internet,
        IP blocks and SLA options when you need more.
      </PageHero>

      <section className="wrap section section--flush">
        <Plans
          plans={businessPlans}
          includes={['1 static IP included', 'Unlimited data', 'DDoS protection', 'Native IPv6']}
          later="10 Gig+ is coming later, by custom quote."
        />
      </section>

      <section className="wrap section section--tight">
        <div className="section__head">
          <div className="eyebrow">Business extras</div>
          <h2>Everything a growing business needs.</h2>
        </div>
        <div className="features features--4">
          {extras.map((p) => (
            <div key={p.title} className="feature">
              <div className="feature__icon"><Icon name={p.icon} /></div>
              <h3>{p.title}</h3>
              <p>{p.body}</p>
            </div>
          ))}
        </div>
        <p className="muted small-link">
          <Link href="/network">DDoS protection, WAF and network reliability <Icon name="arrow" size={14} /></Link>
        </p>
      </section>

      <section className="wrap section section--tight">
        <div className="note">
          <div>
            <strong>Get a quote for your business</strong>
            <p className="muted">
              Email us where you are and what you need, and we’ll put together options that fit. Email gets the fastest reply.
            </p>
          </div>
          <div className="actions">
            <a href={`mailto:${site.email}?subject=Business%20internet`} className="btn btn--primary">
              <Icon name="mail" size={16} /> Email us
            </a>
            <a href={site.phoneHref} className="btn btn--ghost"><Icon name="phone" size={16} /> {site.phone}</a>
          </div>
        </div>
      </section>

      <CtaBand
        title="Bring Velora to your block."
        body="Downtown Franklin is one of our first build areas. Reserve your spot so we know where business demand is."
      />
    </>
  );
}
