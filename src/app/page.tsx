import Link from 'next/link';
import Icon, { IconName } from './components/Icon';
import Plans from './components/Plans';
import CtaBand from './components/CtaBand';

const whys: { icon: IconName; title: string; body: string }[] = [
  { icon: 'bolt', title: 'Fiber, built for speed', body: 'Up to 2.5 Gig, with upload as fast as download. Real fiber, not cable or wireless.' },
  { icon: 'tag', title: 'Prices that don’t jump', body: 'No first-year promo tricks and no surprise hikes. The price you sign up at is the price you pay.' },
  { icon: 'shield', title: 'No deposits', body: 'No credit checks to get connected. Just pick a plan and we’ll get you online.' },
  { icon: 'pin', title: 'Locally owned', body: 'Local technicians who live here, and real people on support, not bots or a national call center.' },
  { icon: 'heart', title: 'Community first', body: 'A $20 plan for income-qualified homes, and $10 off for our Hometown Heroes.' },
];

const strip = [
  ['Up to 2.5 Gig', 'Symmetrical fiber'],
  ['$0', 'Deposits or credit checks'],
  ['Locked', 'No promo-price jumps'],
  ['Franklin', 'Based, built and supported'],
];

const areas = [
  { name: 'Apartments', body: 'Apartment communities across Franklin are first in line.' },
  { name: 'Downtown', body: 'Homes and storefronts in the heart of Franklin.' },
  { name: 'The Heights', body: 'Bringing fiber up the hill to the Heights neighborhoods.' },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="hero">
        <div className="hero__strands" aria-hidden="true">
          <svg viewBox="0 0 1200 600" preserveAspectRatio="none">
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <path
                key={i}
                className="strand"
                style={{ animationDelay: `${i * 0.7}s` }}
                d={`M-50 ${120 + i * 70} C 300 ${80 + i * 60}, 600 ${420 - i * 40}, 1250 ${200 + i * 45}`}
              />
            ))}
          </svg>
        </div>
        <div className="wrap hero__grid">
          <div>
            <div className="eyebrow">Locally owned · Franklin, PA</div>
            <h1 className="hero__title">
              Local fiber internet for <span className="grad">Franklin.</span>
            </h1>
            <p className="lede">
              Velora is building a fiber network to bring fast, reliable and affordable internet to the people and
              businesses of Venango County, starting with Franklin’s apartments, downtown and the Heights.
            </p>
            <div className="actions">
              <Link href="/reserve" className="btn btn--primary btn--lg">
                Reserve your spot <Icon name="arrow" size={18} />
              </Link>
              <Link href="/plans" className="btn btn--ghost btn--lg">
                See plans &amp; pricing
              </Link>
            </div>
            <p className="hero__fine">Free to sign up. No commitment.</p>
          </div>

          <div className="speedcard" aria-label="Velora 1 Gig plan, 50 dollars a month">
            <div className="speedcard__top">
              <span className="pill pill--solid">Coming soon</span>
              <span className="speedcard__plan">Fiber 1 Gig</span>
            </div>
            <div className="speedcard__dials">
              <div>
                <span className="speedcard__label">↓ Download</span>
                <span className="speedcard__num">1000</span>
                <span className="speedcard__unit">Mbps</span>
              </div>
              <div>
                <span className="speedcard__label">↑ Upload</span>
                <span className="speedcard__num">1000</span>
                <span className="speedcard__unit">Mbps</span>
              </div>
            </div>
            <div className="speedcard__bar"><i /></div>
            <div className="speedcard__foot">
              <div>
                <strong>$50</strong>/mo
              </div>
              <span>No deposit · No promo jump</span>
            </div>
          </div>
        </div>
      </section>

      {/* Strip */}
      <section className="strip">
        <div className="wrap strip__grid">
          {strip.map(([a, b]) => (
            <div key={a}>
              <strong>{a}</strong>
              <span>{b}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Belief */}
      <section className="wrap section belief">
        <p>
          We believe internet should be simple: <em>honest prices</em>, <em>no surprises</em>, and{' '}
          <em>local technicians who live here.</em>
        </p>
      </section>

      {/* Why */}
      <section className="wrap section section--tight">
        <div className="section__head">
          <div className="eyebrow">Why Velora</div>
          <h2>Internet the way it should have been all along.</h2>
        </div>
        <div className="features">
          {whys.map((w) => (
            <div key={w.title} className="feature">
              <div className="feature__icon"><Icon name={w.icon} /></div>
              <h3>{w.title}</h3>
              <p>{w.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Plans */}
      <section className="section section--alt" id="plans">
        <div className="wrap">
          <div className="section__head section__head--center">
            <div className="eyebrow">Home internet · Coming soon</div>
            <h2>Simple plans. Same speed up and down.</h2>
            <p>Every plan is symmetrical fiber with unlimited data. Pick the speed that fits, and the price stays put.</p>
          </div>
          <Plans later="5 Gig and 10 Gig plans are coming later." />
        </div>
      </section>

      {/* Heroes */}
      <section className="wrap section">
        <div className="heroes">
          <div className="heroes__badge"><Icon name="star" size={30} /></div>
          <div>
            <div className="eyebrow">Hometown Heroes discount</div>
            <h2>$10 off for the people who look out for Franklin.</h2>
            <p>
              For police, firefighters (including volunteers), EMS and healthcare workers. One per household.
            </p>
          </div>
          <Link href="/plans#heroes" className="btn btn--ghost">
            Learn more
          </Link>
        </div>
      </section>

      {/* Apartments + business */}
      <section className="wrap section section--tight">
        <div className="split">
          <Link href="/apartments" className="tile">
            <div className="feature__icon"><Icon name="building" /></div>
            <div className="eyebrow">Apartments &amp; property owners</div>
            <h3>Fiber to your building at no cost to you.</h3>
            <p>
              Bulk fiber for every unit at no build cost to the property owner. Contact us for pricing.
            </p>
            <span className="tile__more">For property owners <Icon name="arrow" size={16} /></span>
          </Link>
          <Link href="/business" className="tile">
            <div className="feature__icon"><Icon name="briefcase" /></div>
            <div className="eyebrow">Business internet</div>
            <h3>Business fiber from $80/month.</h3>
            <p>Every business plan includes 1 static IP. Dedicated internet with guaranteed bandwidth and an SLA by custom quote.</p>
            <span className="tile__more">For businesses <Icon name="arrow" size={16} /></span>
          </Link>
        </div>
      </section>

      {/* Where we're building */}
      <section className="wrap section">
        <div className="build">
          <div>
            <div className="eyebrow">Where we’re building</div>
            <h2>Starting in Franklin. Growing with you.</h2>
            <p className="muted">
              Our first fiber goes to Franklin’s apartments, downtown and the Heights. After that, sign-ups decide
              where we go next. The more neighbors who reserve a spot, the sooner we build on your street.
            </p>
            <Link href="/reserve" className="btn btn--primary">
              Reserve your spot <Icon name="arrow" size={16} />
            </Link>
          </div>
          <ol className="areas">
            {areas.map((a, i) => (
              <li key={a.name}>
                <span className="areas__n">0{i + 1}</span>
                <div>
                  <strong>{a.name}</strong>
                  <p>{a.body}</p>
                </div>
              </li>
            ))}
            <li className="areas__next">
              <span className="areas__n">→</span>
              <div>
                <strong>Rest of Venango County</strong>
                <p>Next areas are picked by sign-ups.</p>
              </div>
            </li>
          </ol>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
