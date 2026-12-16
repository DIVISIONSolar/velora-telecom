import type { Metadata } from 'next';
import LegalPage from '../components/LegalPage';

export const metadata: Metadata = {
  title: 'Discounts',
  description: 'Velora Essentials income-qualified plan and Hometown Heroes discount.',
};

export default function Discounts() {
  return (
    <LegalPage eyebrow="Discounts" title="Discounts">
      <h2 id="essentials">Essentials plan (income-qualified)</h2>
      <p>100 Mbps symmetrical fiber for $20/month for households that participate in a qualifying program, such as SNAP, Medicaid, SSI, WIC, federal housing assistance, or free or reduced-price school lunch. Proof of eligibility is required and is re-verified each year.</p>

      <h2 id="heroes">Hometown Heroes</h2>
      <p>$10 off any plan each month for police officers, firefighters (including volunteer firefighters), EMS personnel, and hospital and healthcare workers. Verification with a work ID, badge, or pay stub (with pay amounts hidden) is required.</p>

      <h2>Rules</h2>
      <ul>
        <li>One discount per household.</li>
        <li>The Hometown Heroes discount cannot be combined with the Essentials plan.</li>
      </ul>

      <h2>Bundles</h2>
      <p>Velora does not currently offer bundled services.</p>
    </LegalPage>
  );
}
