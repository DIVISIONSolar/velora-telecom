import type { Metadata } from 'next';
import LegalPage from '../components/LegalPage';
import { site } from '../lib/site';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'How Velora Telecommunications collects, uses and protects your information.',
};

export default function Privacy() {
  return (
    <LegalPage eyebrow="Privacy" title="Privacy Policy" draft="Draft. To be reviewed by an attorney before service launches.">
      <p>Velora Telecommunications LLC respects your privacy. This policy explains what information we collect and how we use it.</p>

      <h2>Information we collect</h2>
      <ul>
        <li>Account information: name, service address, phone number, email and billing details.</li>
        <li>Service information: equipment identifiers, IP address assignments, and network performance data needed to deliver and support your service.</li>
        <li>Support records: notes from calls, emails and service visits.</li>
      </ul>

      <h2>What we do not do</h2>
      <ul>
        <li>We do not sell your personal information.</li>
        <li>We do not sell or share your browsing history or the content of your internet traffic for advertising.</li>
      </ul>

      <h2>How we use information</h2>
      <ul>
        <li>To provide, bill for, maintain and support your service.</li>
        <li>To protect our network and customers from security threats and abuse.</li>
        <li>To comply with legal obligations, such as valid court orders or lawful law-enforcement requests.</li>
      </ul>

      <h2>Sharing</h2>
      <p>We share information only with vendors who help us run our business (such as billing or support providers) under confidentiality obligations, or when required by law.</p>

      <h2>Data security and retention</h2>
      <p>We use reasonable safeguards to protect your information and keep it only as long as needed for business or legal purposes.</p>

      <h2>Your choices</h2>
      <p>You can contact us to review or update your account information.</p>

      <p><strong>Contact:</strong> <a href={`mailto:${site.email}`}>{site.email}</a>, <a href={site.phoneHref}>{site.phone}</a></p>
    </LegalPage>
  );
}
