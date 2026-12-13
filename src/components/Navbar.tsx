import Link from "next/link";

export default function Navbar() {
  return (
    <header className="site-header">
      <nav className="wrap nav" aria-label="Main navigation">
        <Link className="brand" href="/"><span aria-hidden="true">AJ</span> Anthony Jones Jr.</Link>
        <div className="nav-links">
          <Link href="/projects">Work</Link>
          <Link href="/about">Experience</Link>
          <Link href="/contact">Contact</Link>
        </div>
      </nav>
    </header>
  );
}
