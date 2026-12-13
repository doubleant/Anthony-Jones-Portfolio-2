const tools = ["Tableau", "SAP", "SQL", "Excel", "Python", "Winshuttle"];

export default function Hero() {
  return (
    <div className="profile-stack">
      <section className="panel profile" aria-labelledby="name">
        <div className="profile-heading">
          <span className="profile-mark" aria-hidden="true">AJ</span>
          <div>
            <h1 id="name">Anthony Jones Jr.</h1>
            <p className="eyebrow">Business intelligence analyst</p>
          </div>
        </div>
        <p>Financial reporting and analytics for warehouse and distribution operations.</p>
      </section>
      <section className="panel" aria-labelledby="expertise">
        <h2 id="expertise">Tools &amp; expertise</h2>
        <ul className="tags">{tools.map((tool) => <li key={tool}>{tool}</li>)}</ul>
      </section>
    </div>
  );
}
