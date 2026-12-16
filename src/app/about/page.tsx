import type { Metadata } from 'next';
import Link from 'next/link';
import PageHero from '../components/PageHero';
import Icon, { IconName } from '../components/Icon';
import CtaBand from '../components/CtaBand';

export const metadata: Metadata = {
  title: 'About',
  description: 'Velora Telecommunications LLC is a locally owned fiber internet provider based in Franklin, Pennsylvania, building across Venango County.',
};

const values: { icon: IconName; title: string; body: string }[] = [
  { icon: 'tag', title: 'Honest prices', body: 'One clear monthly price. No teaser rate that doubles after a year, and no surprise fees.' },
  { icon: 'shield', title: 'No surprises', body: 'No deposits, no credit checks, and straight answers when you ask a question.' },
  { icon: 'pin', title: 'Local technicians', body: 'Our technicians are local, and real people answer support, not bots.' },
  { icon: 'heart', title: 'Every household', body: 'Fast internet shouldn’t be a luxury. Our income-qualified plan starts at $20 a month.' },
];

export default function About() {
  return (
    <>
      <PageHero eyebrow="About Velora" title={<>Local fiber, <span className="grad">built here.</span></>}>
        Velora Telecommunications LLC is a locally owned internet provider based in Franklin, Pennsylvania.
      </PageHero>

      <section className="wrap section section--flush">
        <div className="prose">
          <p>
            We’re building a fiber network to bring fast, reliable and affordable internet to the people and
            businesses of Venango County, starting with Franklin’s apartments, downtown and the Heights.
          </p>
          <p>
            Too many people have put up with slow uploads, outages and prices that creep up every year. We think
            communities deserve a provider that builds real fiber, charges honest prices and picks up the phone.
            Franklin is where we’re starting, and sign-ups decide where we build next.
          </p>
          <blockquote>
            We believe internet should be simple: honest prices, no surprises, and local technicians who live here.
          </blockquote>
        </div>
      </section>

      <section className="wrap section section--tight">
        <div className="section__head">
          <div className="eyebrow">What we stand for</div>
          <h2>The promises behind every plan.</h2>
        </div>
        <div className="features features--4">
          {values.map((v) => (
            <div key={v.title} className="feature">
              <div className="feature__icon"><Icon name={v.icon} /></div>
              <h3>{v.title}</h3>
              <p>{v.body}</p>
            </div>
          ))}
        </div>
        <div className="actions actions--center">
          <Link href="/plans" className="btn btn--ghost">See plans &amp; pricing</Link>
          <Link href="/faq" className="btn btn--ghost">Read the FAQ</Link>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
