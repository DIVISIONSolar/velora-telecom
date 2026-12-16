import type { Metadata } from 'next';
import Link from 'next/link';
import PageHero from '../components/PageHero';
import Icon from '../components/Icon';
import { site } from '../lib/site';

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Call or email Velora Telecommunications in Franklin, PA.',
};

export default function Contact() {
  return (
    <>
      <PageHero eyebrow="Contact" title={<>Talk to a <span className="grad">neighbor.</span></>}>
        Questions about plans, your building, your business, or when fiber reaches your street? Reach out. You’ll hear
        back from our team in Franklin.
      </PageHero>

      <section className="wrap section section--flush">
        <div className="contact">
          <a href={site.phoneHref} className="contact__card">
            <div className="feature__icon"><Icon name="phone" /></div>
            <span className="contact__label">Call</span>
            <strong>{site.phone}</strong>
          </a>
          <a href={`mailto:${site.email}`} className="contact__card">
            <div className="feature__icon"><Icon name="mail" /></div>
            <span className="contact__label">Email</span>
            <strong className="contact__email">{site.email}</strong>
          </a>
          <div className="contact__card">
            <div className="feature__icon"><Icon name="pin" /></div>
            <span className="contact__label">Based in</span>
            <strong>{site.area}</strong>
          </div>
        </div>

        <div className="note note--spaced">
          <div>
            <strong>Want Velora at your place?</strong>
            <p className="muted">Reserving a spot is the fastest way to bring fiber to your street. It’s free, with no commitment.</p>
          </div>
          <Link href="/reserve" className="btn btn--primary">
            Reserve your spot <Icon name="arrow" size={16} />
          </Link>
        </div>
      </section>
    </>
  );
}
