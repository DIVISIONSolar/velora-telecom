import type { Metadata } from 'next';
import Link from 'next/link';
import PageHero from '../components/PageHero';
import Icon from '../components/Icon';
import { site } from '../lib/site';
import EmailFirst from '../components/EmailFirst';

export const metadata: Metadata = {
  title: 'Reserve your spot',
  description: 'Reserve your spot for Velora fiber. Free, no commitment. The more sign-ups in your area, the sooner we build there.',
};

const steps = [
  ['Reserve your spot', 'Email or call us with your name and address. It takes a minute.'],
  ['Your area moves up', 'Every sign-up counts toward bringing fiber to your street or building.'],
  ['We let you know', 'When Velora is ready at your address, we’ll reach out to schedule your install.'],
];

export default function Reserve() {
  return (
    <>
      <PageHero eyebrow="Reserve your spot" title={<>Bring Velora to <span className="grad">your building.</span></>}>
        It’s free, and there’s no commitment. The more sign-ups in your area, the sooner we build there.
      </PageHero>

      <section className="wrap section section--flush">
        <div className="reserve">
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

          <div className="reserve__card">
            <h2>Reserve by email or phone</h2>
            <ul className="includes includes--stack">
              <li><Icon name="check" size={16} /> No payment</li>
              <li><Icon name="check" size={16} /> No commitment or contract</li>
              <li><Icon name="check" size={16} /> Updates when service reaches you</li>
              <li><Icon name="check" size={16} /> Your info is never sold</li>
            </ul>
            <a
              href={`mailto:${site.email}?subject=Reserve%20my%20spot&body=Name%3A%0AAddress%20or%20building%3A%0APlan%20I'm%20interested%20in%3A%0A`}
              className="btn btn--primary btn--lg btn--block"
            >
              <Icon name="mail" size={18} /> Email to reserve
            </a>
            <a href={site.phoneHref} className="btn btn--ghost btn--lg btn--block reserve__call">
              <Icon name="phone" size={18} /> Call {site.phone}
            </a>
            <EmailFirst className="emailfirst--compact" />
            <p className="fine">
              Tell us your name, your address or building, and the plan you’re interested in. We use your
              information only to plan where we build and to keep you updated. It is never sold or shared.
            </p>
          </div>
        </div>
      </section>

      <section className="wrap section section--tight">
        <div className="note">
          <div>
            <strong>Property owner or business?</strong>
            <p className="muted">Reach out directly and we’ll talk through what your building needs.</p>
          </div>
          <div className="actions">
            <Link href="/apartments" className="btn btn--ghost">Apartments</Link>
            <Link href="/business" className="btn btn--ghost">Business</Link>
          </div>
        </div>
      </section>
    </>
  );
}
