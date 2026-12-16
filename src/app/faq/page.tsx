import type { Metadata } from 'next';
import Link from 'next/link';
import PageHero from '../components/PageHero';
import CtaBand from '../components/CtaBand';
import { site } from '../lib/site';

export const metadata: Metadata = {
  title: 'FAQ',
  description: 'Answers about Velora fiber internet: availability, pricing, speeds, data caps, IPv6 and more.',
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
    a: <>Home plans are $20/month for 100 Mbps Essentials (income-qualified), $35 for 300 Mbps, $50 for 1 Gig and $70 for 2.5 Gig. Business plans start at $80/month. See <Link href="/plans">home plans</Link> and <Link href="/business">business plans</Link>.</>,
  },
  {
    q: 'Will my price go up after the first year?',
    a: 'No. Every plan has a price lock: your price doesn’t jump after a promo period, and there are no surprise hikes.',
  },
  {
    q: 'What does “symmetrical” mean?',
    a: 'Your upload speed is the same as your download speed. A 1 Gig plan is 1 Gig down and 1 Gig up. That matters for video calls, working from home, cloud backups, gaming and posting videos.',
  },
  {
    q: 'Is there a contract or installation fee?',
    a: <>No. Home plans are month-to-month with no contract, no early termination fee, no installation fee and no deposit. The fiber terminal is included at no monthly charge. Every plan’s costs are listed on its <Link href="/broadband-labels">Broadband Facts label</Link>.</>,
  },
  {
    q: 'Are there data caps?',
    a: 'No. Every plan has unlimited data, with no caps and no overage fees.',
  },
  {
    q: 'Do I need a deposit or a credit check?',
    a: 'No. There are no deposits and no credit checks to get connected.',
  },
  {
    q: 'Will you offer faster than 2.5 Gig?',
    a: '5 Gig and 10 Gig home plans are coming later. For businesses, 10 Gig+ is coming later by custom quote.',
  },
  {
    q: 'Who qualifies for the $20 Essentials plan?',
    a: <>Households that participate in a qualifying program, such as SNAP, Medicaid, SSI, WIC, federal housing assistance, or free or reduced-price school lunch. Proof of eligibility is required and is re-verified each year. See <Link href="/discounts">Discounts</Link>.</>,
  },
  {
    q: 'What is the Hometown Heroes discount?',
    a: <>$10 off per month for police, firefighters (including volunteers), EMS and healthcare workers. It’s one per household, verified with a work ID, badge or pay stub, and can’t be combined with the Essentials plan. See <Link href="/discounts">Discounts</Link>.</>,
  },
  {
    q: 'Will I get a public IPv4 address?',
    a: <>Home plans other than 2.5 Gig use shared IPv4 (CGNAT) along with full native IPv6. Most people never notice it. If you need a public IPv4 for hosting, gaming servers or remote access, add a static IP for $10/mo. The 2.5 Gig plan includes one, and every business plan includes 1 static IP.</>,
  },
  {
    q: 'Is IPv6 supported?',
    a: 'Yes. Every plan has full native IPv6.',
  },
  {
    q: 'Do you provide WiFi?',
    a: 'Yes. Managed WiFi is $10/mo for homes: we set it up and look after it for you. Businesses get custom pricing.',
  },
  {
    q: 'Are you protected against DDoS attacks?',
    a: <>Yes. Every plan includes in-house Layer 4 and Layer 7 filtering on our network, backed by upstream protection from our carrier. Read more about <Link href="/network">our network</Link>.</>,
  },
  {
    q: 'What happens if the power goes out?',
    a: 'We’re planning battery backup and generators so our network sites stay powered during outages. Your home equipment needs power too: a small UPS keeps your fiber box and router online during a power outage.',
  },
  {
    q: 'I own or manage an apartment building. How does that work?',
    a: <>We bring bulk fiber to every unit at no build cost to the property owner. Contact us for pricing, or see <Link href="/apartments">Apartments &amp; property owners</Link>.</>,
  },
  {
    q: 'Do you offer business internet?',
    a: <>Yes. Business plans are $80/mo for 500 Mbps, $120 for 1 Gig and $180 for 2.5 Gig, each with 1 static IP. Dedicated internet with guaranteed bandwidth and an SLA is by custom quote. See <Link href="/business">Business internet</Link>.</>,
  },
  {
    q: 'Who do I call if I need help?',
    a: <>Us. We’re locally owned and operated, with local technicians and real people on support, not bots. Velora is being planned by a small group of people, so phone calls may not be answered quickly. For the best and fastest response, email <a href={`mailto:${site.email}`}>{site.email}</a>. You can also call <a href={site.phoneHref}>{site.phone}</a>.</>,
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
