export const metadata = { title: "Experience" };

export default function About() {
  return (
    <section className="wrap section">
      <p className="eyebrow">Anthony Jones Jr.</p>
      <h1 className="page-title">Experience</h1>
      <p className="intro">My background spans warehouse finance, client implementation, and export operations.</p>
      <div className="prose">
        <section id="medline">
          <p className="eyebrow">Mar 2026 – Present · Northfield, IL</p>
          <h2>Analyst, Business Operations</h2>
          <p className="employer">Medline</p>
          <p>On Medline’s Supply Chain Operations team, I analyze service financials, prepare monthly warehouse billing for Finance, and verify billing in SAP. I develop Tableau dashboards for distribution profitability and partner with warehouse directors on financial audits.</p>
        </section>
        <section id="osg">
          <p className="eyebrow">Jan 2025 – Jan 2026 · Carol Stream, IL</p>
          <h2>Client Implementation Analyst</h2>
          <p className="employer">OSG</p>
          <p>I led document automation and print-enablement projects for banking clients, coordinated feature updates through Azure DevOps, and oversaw statement testing and quality control.</p>
        </section>
        <section id="bosch">
          <p className="eyebrow">Jan 2017 – Dec 2024 · Mount Prospect, IL</p>
          <h2>Export Sales Analyst</h2>
          <p className="employer">Robert Bosch Power Tools</p>
          <p>I managed export transactions in SAP, analyzed data with SQL and Excel, and built allocation models for demand at key customer locations.</p>
        </section>
        <section>
          <h2>Education</h2>
          <p>Bachelor of Science, Information and Decision Sciences<br />University of Illinois at Chicago</p>
        </section>
      </div>
    </section>
  );
}
