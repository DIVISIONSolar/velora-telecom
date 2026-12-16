import type { Metadata } from 'next';
import PageHero from '../components/PageHero';
import Icon, { IconName } from '../components/Icon';
import CtaBand from '../components/CtaBand';
import { site } from '../lib/site';

export const metadata: Metadata = {
  title: 'Business internet',
  description: 'Fast, reliable fiber for Franklin and Venango County businesses, with static IPs and dedicated service options.',
};

const points: { icon: IconName; title: string; body: string }[] = [
  { icon: 'updown', title: 'Symmetrical fiber', body: 'Upload as fast as download for cloud backups, video calls, point-of-sale and everything in between.' },
  { icon: 'server', title: 'Static IPs', body: 'Run cameras, VPNs, servers and remote access with static IP options.' },
  { icon: 'bolt', title: 'Dedicated service', body: 'Need guaranteed bandwidth? Ask about dedicated fiber built around your business.' },
  { icon: 'pin', title: 'Support down the street', body: 'When something’s wrong, you call a Franklin-based team that knows your business by name.' },
];

export default function Business() {
  return (
    <>
      <PageHero eyebrow="Business internet" title={<>Fiber that keeps <span className="grad">Franklin working.</span></>}>
        Fast, reliable fiber for local businesses, with options for static IPs and dedicated service. Honest pricing,
        and real people to call when you need help.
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

      <section className="wrap section section--tight">
        <div className="note">
          <div>
            <strong>Get a quote for your business</strong>
            <p className="muted">
              Tell us where you are and what you need. We’ll put together options that fit, with no long sales pitch.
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
