import Link from 'next/link';
import Icon from './Icon';
import { plans, planIncludes } from '../lib/site';

export default function Plans() {
  return (
    <>
      <div className="plans">
        {plans.map((p) => (
          <article key={p.name} className={`plan${p.featured ? ' plan--featured' : ''}`}>
            <div className="plan__head">
              <span className="plan__name">{p.name}</span>
              {p.tag && <span className={`pill${p.featured ? ' pill--solid' : ''}`}>{p.tag}</span>}
            </div>
            <div className="plan__speed">
              {p.speed}
              <span>{p.unit}</span>
            </div>
            <div className="plan__sym">
              <Icon name="updown" size={14} /> {p.speed} {p.unit} up &amp; down
            </div>
            {/* speed meter, log-scaled so 100 Mbps still shows */}
            <div className="plan__meter" aria-hidden="true">
              <i style={{ width: `${Math.round((Math.log10(p.mbps) / Math.log10(2500)) * 100)}%` }} />
            </div>
            <p className="plan__note">{p.note}</p>
            <div className="plan__price">
              <strong>${p.price}</strong>
              <span>/month</span>
            </div>
            <Link href="/reserve" className={p.featured ? 'btn btn--primary btn--block' : 'btn btn--ghost btn--block'}>
              Reserve this plan
            </Link>
          </article>
        ))}
      </div>
      <ul className="includes">
        {planIncludes.map((t) => (
          <li key={t}>
            <Icon name="check" size={16} /> {t}
          </li>
        ))}
      </ul>
    </>
  );
}
