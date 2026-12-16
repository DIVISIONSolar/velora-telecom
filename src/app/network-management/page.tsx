import type { Metadata } from 'next';
import Link from 'next/link';
import LegalPage from '../components/LegalPage';
import { site } from '../lib/site';

export const metadata: Metadata = {
  title: 'Network Management & Performance',
  description: 'Velora Telecommunications network management practices, performance and commercial terms.',
};

export default function NetworkManagement() {
  return (
    <LegalPage eyebrow="Network Management & Performance" title="Network Management Practices, Performance and Commercial Terms">
      <p>
        Velora Telecommunications LLC (“Velora”) provides this information so customers can make informed choices
        about our broadband internet service.
      </p>

      <h2>Network management practices</h2>
      <p><strong>Blocking:</strong> Velora does not block lawful content, applications, services or non-harmful devices. We may block traffic that is part of a security threat, such as malware, botnets or denial-of-service attacks.</p>
      <p><strong>Throttling:</strong> Velora does not slow down lawful internet traffic based on its content, application, service or source. We do not slow customers down after they reach any amount of usage. There are no data caps.</p>
      <p><strong>Affiliated prioritization:</strong> Velora does not give priority to its own content or that of any affiliate.</p>
      <p><strong>Paid prioritization:</strong> Velora does not accept payment to prioritize any traffic over other traffic.</p>
      <p><strong>Congestion management:</strong> Our network is designed with enough capacity that congestion should be rare. If congestion occurs, available bandwidth is shared among active users, and no traffic is treated differently based on its content or source.</p>
      <p><strong>Application-specific behavior:</strong> Velora does not modify or treat particular applications differently. To protect the network and customers from spam and abuse, Velora may restrict outbound email on port 25 for residential customers. Customers who need it can contact support.</p>
      <p><strong>Device attachment:</strong> Customers may connect any lawful device to their service that does not harm the network. A Velora-provided fiber terminal (ONT) is required and is included at no monthly charge. Customers may use their own router or rent Velora’s optional managed WiFi.</p>
      <p><strong>IP addressing (CGNAT):</strong> Most home plans use carrier-grade NAT (CGNAT) for IPv4, which means several customers share a public IPv4 address. All plans include native IPv6. CGNAT can affect hosting servers, some online games, and remote access to home devices. The 2.5 Gig plan and all business plans include a public IPv4 address, and a static public IPv4 address is available on any plan for $10/month.</p>
      <p><strong>Security and DDoS protection:</strong> Velora uses in-house Layer 4 and Layer 7 filtering and upstream carrier protection to defend against denial-of-service (DDoS) attacks. If an attack is too large to filter, Velora may temporarily stop routing traffic to the targeted IP address (“blackholing”) to protect the rest of the network. Service to that address is restored as soon as the attack ends. Upstream scrubbing and a web application firewall (WAF) for business customers are planned.</p>

      <h2>Performance</h2>
      <p><strong>Technology:</strong> Fiber-to-the-premises (XGS-PON).</p>
      <p><strong>Speeds:</strong> All plans are symmetrical, with upload speeds equal to download speeds. Typical speeds and latency for each plan are listed on its <Link href="/broadband-labels">Broadband Facts label</Link>. Speeds on WiFi and older devices may be lower than wired speeds.</p>
      <p><strong>Latency:</strong> Fiber has low latency suitable for real-time applications such as video calls, online gaming and voice calls.</p>
      <p>Typical speeds and latency are estimates until service launches. They will be updated with measured results.</p>

      <h2>Commercial terms</h2>
      <p><strong>Pricing:</strong> See each plan’s <Link href="/broadband-labels">Broadband Facts label</Link>. Prices are not introductory rates.</p>
      <p><strong>Contracts and fees:</strong> Home plans are month-to-month with no contract, no early termination fee, no deposit and no credit check. A non-return fee may apply if Velora equipment is not returned after cancellation. Discounted term pricing may be available for business customers.</p>
      <p><strong>Privacy:</strong> See our <Link href="/privacy">Privacy Policy</Link>.</p>
      <p><strong>Questions or complaints:</strong> Contact Velora at <a href={site.phoneHref}>{site.phone}</a> or <a href={`mailto:${site.email}`}>{site.email}</a>. You may also file a complaint with the FCC at <a href="https://www.fcc.gov/complaints">fcc.gov/complaints</a>.</p>
    </LegalPage>
  );
}
