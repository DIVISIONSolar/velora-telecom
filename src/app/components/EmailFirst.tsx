import { site } from '../lib/site';

export default function EmailFirst({ className = '' }: { className?: string }) {
  return (
    <aside className={`emailfirst ${className}`} role="note">
      <strong>Email is the fastest way to reach us.</strong> Velora is being planned by a small group of people, so
      phone calls may not be answered quickly. For the best and fastest response, please email{' '}
      <a href={`mailto:${site.email}`}>{site.email}</a>.
    </aside>
  );
}
