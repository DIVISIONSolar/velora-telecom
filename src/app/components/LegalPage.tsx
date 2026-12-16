import PrelaunchNotice from './PrelaunchNotice';

export default function LegalPage({
  eyebrow,
  title,
  draft,
  children,
}: {
  eyebrow: string;
  title: string;
  draft?: string;
  children: React.ReactNode;
}) {
  return (
    <>
      <PrelaunchNotice />
      <header className="page-hero page-hero--legal">
        <div className="wrap">
          <div className="eyebrow">{eyebrow}</div>
          <h1>{title}</h1>
          {draft && <p className="draft">{draft}</p>}
        </div>
      </header>
      <section className="wrap section section--flush">
        <div className="prose legal">{children}</div>
      </section>
    </>
  );
}
