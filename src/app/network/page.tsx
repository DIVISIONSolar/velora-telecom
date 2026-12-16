import type { Metadata } from 'next';
import PageHero from '../components/PageHero';
import Included from '../components/Included';
import Icon, { IconName } from '../components/Icon';
import CtaBand from '../components/CtaBand';

export const metadata: Metadata = {
  title: 'Our network',
  description: 'How Velora keeps your fiber fast and reliable: DDoS protection, native IPv6, 24/7 monitoring, multiple upstreams, redundant fiber paths and backup power.',
};

type Item = { icon: IconName; title: string; body: string };

const reliability: Item[] = [
  { icon: 'updown', title: 'Multiple upstream providers', body: 'If one internet carrier has a problem, traffic automatically shifts to another.' },
  { icon: 'pin', title: 'Redundant fiber paths', body: 'Our main network site and neighborhood distribution points connect through more than one route, so a single cut fiber or broken pole doesn’t take you offline.' },
  { icon: 'bolt', title: 'Battery backup & generators', body: 'Our network sites stay powered during outages.' },
];

const protection: Item[] = [
  { icon: 'shield', title: 'Upstream DDoS scrubbing', body: 'For large attacks, traffic is cleaned before it reaches our network.' },
  { icon: 'server', title: 'Web Application Firewall (WAF)', body: 'For business customers hosting websites or apps.' },
  { icon: 'tag', title: 'Attack mitigation policy', body: 'If an attack is too large to filter, the targeted IP may be temporarily blackholed to protect the network. Service is restored as soon as the attack stops.' },
];

function Grid({ items }: { items: Item[] }) {
  return (
    <div className="features features--3">
      {items.map((i) => (
        <div key={i.title} className="feature">
          <div className="feature__top">
            <div className="feature__icon"><Icon name={i.icon} /></div>
            <span className="pill">Planned</span>
          </div>
          <h3>{i.title}</h3>
          <p>{i.body}</p>
        </div>
      ))}
    </div>
  );
}

export default function Network() {
  return (
    <>
      <PageHero eyebrow="Our network" title={<>Built to stay <span className="grad">online.</span></>}>
        Fiber is only as good as the network behind it. Here’s what every Velora customer gets, and what we’re
        building in to keep Franklin connected.
      </PageHero>

      <section className="wrap section section--flush">
        <div className="section__head">
          <div className="eyebrow">Included with every plan</div>
          <h2>Protection and support, standard.</h2>
        </div>
        <Included />
      </section>

      <section className="wrap section section--tight">
        <div className="section__head">
          <div className="eyebrow">Built for reliability</div>
          <h2>No single point of failure.</h2>
        </div>
        <Grid items={reliability} />
        <div className="tip">
          <Icon name="bolt" size={18} />
          <p>
            <strong>Tip:</strong> your home equipment needs power too. A small UPS keeps your fiber box and router
            online during a power outage.
          </p>
        </div>
      </section>

      <section className="wrap section section--tight">
        <div className="section__head">
          <div className="eyebrow">Advanced protection</div>
          <h2>Ready for the big stuff.</h2>
        </div>
        <Grid items={protection} />
      </section>

      <CtaBand />
    </>
  );
}
