import { Link } from "react-router-dom";

function About() {
  return (
    <div>
      <section className="about-card">
        <h1>About Us</h1>
        <img src="/hero.jpg" alt="Completed home built by Unnathi Homes" className="page-photo" loading="lazy" />
        <p>
          Unnathi Homes is a construction company based in
          Tiptur, building across Tumkur district, Bengaluru and
          Hassan. The builder and architect is Ullas.
        </p>
        <p>
          We do residential construction, villas, renovation, interiors,
          commercial buildings and turnkey projects. Our main work is G+1
          RCC homes — built from foundation to finishing, as one
          complete work.
        </p>
        <p>We build your dreams….</p>
        <Link to="/services" className="btn">Our Services</Link>
        <Link to="/contact" className="btn">Contact Us</Link>
      </section>

      <section>
        <p className="eyebrow">Why Unnathi Homes</p>
        <h2>Why build with us.</h2>
        <div className="build-grid">
          <article className="build-card">
            <svg className="build-icon" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M8 24 L24 8 L40 24" />
              <path d="M12 22 V40 H36 V22" />
            </svg>
            <h3>One team, start to finish</h3>
            <p>Foundation to finishing, handled by one team — you deal with one builder, not many contractors.</p>
          </article>
          <article className="build-card">
            <svg className="build-icon" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="24" cy="18" r="10" />
              <path d="M20 32 H28 M22 38 H26" />
            </svg>
            <h3>Clear pricing</h3>
            <p>The price per square foot depends on the materials you pick — low, medium or high end, shown openly in our packages.</p>
          </article>
          <article className="build-card">
            <svg className="build-icon" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M24 6 L40 12 V24 C40 34 32 40 24 42 C16 40 8 34 8 24 V12 Z" />
            </svg>
            <h3>Where we build</h3>
            <p>Tiptur, Tumkur district, Bengaluru and Hassan — homes, villas, renovation, interiors and commercial buildings.</p>
          </article>
        </div>
      </section>
    </div>
  );
}

export default About;
