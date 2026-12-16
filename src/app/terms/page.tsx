import type { Metadata } from 'next';
import Link from 'next/link';
import LegalPage from '../components/LegalPage';
import { site } from '../lib/site';

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: 'Summary of the Velora Telecommunications terms of service.',
};

export default function Terms() {
  return (
    <LegalPage
      eyebrow="Terms of Service"
      title="Terms of Service (Summary)"
      draft="Draft. Full terms will be reviewed by an attorney and posted before service launches."
    >
      <ul>
        <li><strong>Service:</strong> Velora provides fiber internet service to the service address on your account.</li>
        <li><strong>Billing:</strong> Service is billed monthly in advance. Prices are listed on each plan’s <Link href="/broadband-labels">Broadband Facts label</Link>.</li>
        <li><strong>No contract (home plans):</strong> You may cancel at any time with no early termination fee.</li>
        <li><strong>Equipment:</strong> Velora-provided equipment remains Velora’s property. If it is not returned within 30 days of cancellation, a non-return fee may apply.</li>
        <li><strong>Acceptable use:</strong> You may not use the service for illegal activity, to attack or disrupt other networks, or to send spam.</li>
        <li><strong>Copyright:</strong> Velora complies with the Digital Millennium Copyright Act (DMCA) and may suspend or terminate accounts of repeat infringers.</li>
        <li><strong>Network management:</strong> See <Link href="/network-management">Network Management &amp; Performance</Link>.</li>
        <li><strong>Changes:</strong> Velora may update these terms with notice to customers.</li>
        <li><strong>Contact:</strong> <a href={`mailto:${site.email}`}>{site.email}</a>, <a href={site.phoneHref}>{site.phone}</a></li>
      </ul>
    </LegalPage>
  );
}
