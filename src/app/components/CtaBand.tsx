import Link from 'next/link';
import Icon from './Icon';

export default function CtaBand({
  title = 'Bring Velora to your building.',
  body = 'Sign up to reserve your spot. It’s free and there’s no commitment. The more sign-ups in your area, the sooner we build there.',
}: {
  title?: string;
  body?: string;
}) {
  return (
    <section className="wrap section">
      <div className="cta">
        <div className="cta__strands" aria-hidden="true" />
        <h2>{title}</h2>
        <p>{body}</p>
        <div className="cta__actions">
          <Link href="/reserve" className="btn btn--primary btn--lg">
            Reserve your spot <Icon name="arrow" size={18} />
          </Link>
          <Link href="/contact" className="btn btn--ghost btn--lg">
            Talk to us
          </Link>
        </div>
      </div>
    </section>
  );
}
