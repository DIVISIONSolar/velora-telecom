import type { Metadata } from 'next';
import PrelaunchNotice from '../components/PrelaunchNotice';
import BroadbandLabel from '../components/BroadbandLabel';
import { labels } from '../lib/labels';

export const metadata: Metadata = {
  title: 'Broadband Facts',
  description: 'FCC Broadband Facts labels for every Velora Telecommunications fiber internet plan.',
};

export default function BroadbandLabels() {
  const home = labels.filter((l) => !l.business);
  const biz = labels.filter((l) => l.business);
  return (
    <>
      <PrelaunchNotice />
      <header className="page-hero page-hero--legal">
        <div className="wrap">
          <div className="eyebrow">Broadband Facts</div>
          <h1>Velora Telecommunications Broadband Facts</h1>
          <p className="lede">Consumer broadband disclosure labels for each Velora fiber internet plan.</p>
          <p className="bbl-links">
            <a href="/broadband-labels.csv" download>Download label data (CSV)</a>
            <span aria-hidden="true">·</span>
            <a href="https://www.fcc.gov/broadbandlabels">About these labels at fcc.gov/broadbandlabels</a>
          </p>
        </div>
      </header>

      <section className="wrap section section--flush">
        <h2 className="bbl-group">Home internet</h2>
        <div className="bbl-grid">{home.map((p) => <BroadbandLabel key={p.id} p={p} />)}</div>
        <h2 className="bbl-group">Business internet</h2>
        <div className="bbl-grid">{biz.map((p) => <BroadbandLabel key={p.id} p={p} />)}</div>
      </section>
    </>
  );
}
