import { Label, upi } from '../lib/labels';
import { site } from '../lib/site';

const host = 'veloratelecom.com';
const L = ({ path }: { path: string }) => <a href={path}>{host}{path}</a>;
const money = (n: number) => `$${n.toFixed(2)}`;

export default function BroadbandLabel({ p }: { p: Label }) {
  return (
    <article className="bbl" id={upi(p.id)} aria-label={`Broadband Facts label for Velora ${p.name}`}>
      <h2>Broadband Facts</h2>
      <div className="b">Velora Telecommunications LLC</div>
      <div className="big">{p.name}</div>
      <div>Fixed Broadband Consumer Disclosure</div>
      <hr className="thick" />
      <div className="row big"><span>Monthly Price</span><span>{money(p.price)}</span></div>
      <div className="sm">
        This Monthly Price <b>is not</b> an introductory rate.<br />
        This Monthly Price <b>does not</b> require a contract.
      </div>
      <hr className="med" />
      <div className="b">Additional Charges &amp; Terms</div>
      <hr className="thin" />
      <div className="b">Provider Monthly Fees</div>
      <div className="row ind"><span>Equipment (fiber terminal)</span><span>$0.00</span></div>
      <div className="row ind"><span>Optional managed WiFi</span><span>$10.00</span></div>
      <div className="row ind"><span>Optional static IP</span><span>$10.00</span></div>
      <hr className="thin" />
      <div className="b">One-time Fees at the Time of Purchase</div>
      <div className="row ind"><span>Installation</span><span>$0.00</span></div>
      <div className="row ind"><span>Deposit</span><span>$0.00</span></div>
      <hr className="thin" />
      <div className="row"><span className="b">Early Termination Fee</span><span>$0.00</span></div>
      <hr className="thin" />
      <div className="row"><span className="b">Government Taxes</span><span>Varies by location</span></div>
      <hr className="med" />
      <div className="b">Discounts &amp; Bundles</div>
      <div className="sm">Available discounts, including Hometown Heroes: <L path="/discounts" /></div>
      <hr className="med" />
      <div className="b">Speeds Provided with Plan</div>
      <div className="row ind"><span>Typical Download Speed</span><span>{p.down} Mbps</span></div>
      <div className="row ind"><span>Typical Upload Speed</span><span>{p.up} Mbps</span></div>
      <div className="row ind"><span>Typical Latency</span><span>{p.lat} ms</span></div>
      <hr className="med" />
      <div className="sm">No data caps. Terms of service: <L path="/terms" /></div>
      <hr className="thick" />
      <div className="b">Customer Support</div>
      <div className="sm">
        Phone: <a href={site.phoneHref}>{site.phone}</a><br />
        Website: <L path="/support" />
      </div>
      <hr className="thin" />
      <div className="sm">
        Network Management Practices: <L path="/network-management" /><br />
        Privacy Policy: <L path="/privacy" />
      </div>
      <hr className="thin" />
      <div className="sm">
        Visit <a href="https://www.fcc.gov/broadbandlabels">fcc.gov/broadbandlabels</a> to learn more about the terms
        used on this label or to file a complaint.
      </div>
      <hr className="thick" />
      <div className="sm b">Unique Plan Identifier: {upi(p.id)}</div>
      <div className="sm it">Pre-launch: service not yet available. Details may change before service is offered.</div>
    </article>
  );
}
