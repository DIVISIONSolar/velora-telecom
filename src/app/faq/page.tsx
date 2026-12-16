import type { Metadata } from 'next';
import Link from 'next/link';
import PageHero from '../components/PageHero';
import CtaBand from '../components/CtaBand';
import { site } from '../lib/site';

export const metadata: Metadata = {
  title: 'FAQ',
  description: 'Answers about Velora fiber internet in Franklin, PA: availability, pricing, speeds, data caps, IPv6 and more.',
};

const faqs: { q: string; a: React.ReactNode }[] = [
  {
    q: 'Is Velora available at my address yet?',
    a: 'Not yet. We’re building our fiber network now, starting with Franklin’s apartments, downtown and the Heights. Reserve your spot and we’ll let you know as soon as service reaches you.',
  },
  {
    q: 'What does reserving a spot do?',
    a: 'It tells us where people want Velora. It’s free and there’s no commitment. The more sign-ups in your area, the sooner we build there.',
  },
  {
    q: 'How much does it cost?',
    a: 'Home plans are $20/month for 100 Mbps (income-qualified households), $35 for 300 Mbps, $50 for 1 Gig and $70 for 2.5 Gig.',
  },
  {
    q: 'Will my price go up after the first year?',
    a: 'No. We don’t do first-year promo pricing that jumps later, and we don’t do surprise hikes.',
  },
  {
    q: 'What does “symmetrical” mean?',
    a: 'Your upload speed is the same as your download speed. A 1 Gig plan is 1 Gig down and 1 Gig up. That matters for video calls, working from home, cloud backups, gaming and posting videos.',
  },
  {
    q: 'Do I need a deposit or a credit check?',
    a: 'No. There are no deposits and no credit checks to get connected.',
  },
  {
    q: 'Who qualifies for the $20 Essential plan?',
    a: <>The Essential plan is for income-qualified households. Get in touch at <a href={site.phoneHref}>{site.phone}</a> and we’ll walk you through it.</>,
  },
  {
    q: 'What is the Hometown Heroes discount?',
    a: 'Special pricing for police, firefighters (including volunteers), EMS, and hospital and healthcare workers. Let us know when you reserve your spot.',
  },
  {
    q: 'Are there data caps?',
    a: 'No. Every plan comes with unlimited data. Like any provider, we have a fair-use policy to prevent abuse or illegal activity that would hurt other customers.',
  },
  {
    q: 'I own or manage an apartment building. How does that work?',
    a: <>We bring fiber to apartment communities at no cost to the property owner, with bulk internet and resident plans. See <Link href="/apartments">Apartments &amp; property owners</Link> or give us a call.</>,
  },
  {
    q: 'Do you offer business internet?',
    a: <>Yes. Fast, reliable fiber for local businesses, with options for static IPs and dedicated service. See <Link href="/business">Business internet</Link>.</>,
  },
  {
    q: 'Will IPv6 be supported?',
    a: 'Yes. Velora supports IPv6 across the network.',
  },
  {
    q: 'Will I get a public IPv4 address?',
    a: 'Home service may use Carrier-Grade NAT (CGNAT) to conserve IPv4 addresses. Most people never notice it when streaming, gaming, browsing or on video calls. If you self-host, run a VPN or need inbound connections, a dedicated public IPv4 address is available as an add-on, and static IPs are available for businesses.',
  },
  {
    q: 'Who do I call if I need help?',
    a: <>Us. Our support team is based in Franklin. Call <a href={site.phoneHref}>{site.phone}</a> or email <a href={`mailto:${site.email}`}>{site.email}</a>.</>,
  },
];

export default function FAQ() {
  return (
    <>
      <PageHero eyebrow="Questions & answers" title="Frequently asked questions">
        Can’t find what you’re looking for? <Link href="/contact">Get in touch</Link>, we’re happy to help.
      </PageHero>

      <section className="wrap section section--flush">
        <div className="faq">
          {faqs.map((f, i) => (
            <details key={f.q} open={i === 0}>
              <summary>{f.q}</summary>
              <div className="faq__a">{f.a}</div>
            </details>
          ))}
        </div>
      </section>

      <CtaBand />
    </>
  );
}
