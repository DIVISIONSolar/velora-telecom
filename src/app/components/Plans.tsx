import Link from 'next/link';
import Icon from './Icon';
import { plans as homePlans, planIncludes, Plan } from '../lib/site';
import { upi } from '../lib/labels';

export default function Plans({
  plans = homePlans,
  includes = planIncludes,
  later,
}: {
  plans?: Plan[];
  includes?: string[];
  later?: string;
}) {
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
              {p.unit && <span>{p.unit}</span>}
            </div>
            <div className="plan__sym">
              <Icon name={p.custom ? 'shield' : 'updown'} size={14} />{' '}
              {p.custom ? 'Dedicated fiber' : `${p.speed} ${p.unit} up & down`}
            </div>
            {/* speed meter, log-scaled so 100 Mbps still shows */}
            <div className="plan__meter" aria-hidden="true">
              <i style={{ width: p.mbps ? `${Math.round((Math.log10(p.mbps) / Math.log10(2500)) * 100)}%` : '100%' }} />
            </div>
            <p className="plan__note">{p.note}</p>
            {p.extra && (
              <div className="plan__extra">
                <Icon name="check" size={14} /> {p.extra}
              </div>
            )}
            <div className="plan__price">
              {p.custom ? (
                <strong className="plan__quote">Custom quote</strong>
              ) : (
                <>
                  <strong>${p.price}</strong>
                  <span>/month</span>
                </>
              )}
            </div>
            <Link
              href={p.custom ? '/contact' : '/reserve'}
              className={p.featured ? 'btn btn--primary btn--block' : 'btn btn--ghost btn--block'}
            >
              {p.custom ? 'Get a quote' : 'Reserve this plan'}
            </Link>
            {p.labelId ? (
              <Link href={`/broadband-labels#${upi(p.labelId)}`} className="plan__facts">
                Broadband Facts
              </Link>
            ) : (
              <span className="plan__facts plan__facts--none">Quoted per business</span>
            )}
          </article>
        ))}
      </div>
      {later && <p className="plans__later">{later}</p>}
      <ul className="includes">
        {includes.map((t) => (
          <li key={t}>
            <Icon name="check" size={16} /> {t}
          </li>
        ))}
      </ul>
    </>
  );
}
