import type { Metadata } from 'next';
import LegalPage from '../components/LegalPage';
import { site } from '../lib/site';
import EmailFirst from '../components/EmailFirst';

export const metadata: Metadata = {
  title: 'Customer Support',
  description: 'Contact Velora Telecommunications customer support by phone or email.',
};

export default function Support() {
  return (
    <LegalPage eyebrow="Customer Support" title="Customer Support">
      <EmailFirst className="emailfirst--spaced" />
      <ul>
        <li><strong>Phone:</strong> <a href={site.phoneHref}>{site.phone}</a></li>
        <li><strong>Email:</strong> <a href={`mailto:${site.email}`}>{site.email}</a></li>
        <li><strong>Hours:</strong> to be announced before launch</li>
      </ul>
      <p>For outages, call or email and include your service address. Velora monitors its network 24/7.</p>
      <p>To file a complaint with the FCC, visit <a href="https://www.fcc.gov/complaints">fcc.gov/complaints</a>.</p>
    </LegalPage>
  );
}
