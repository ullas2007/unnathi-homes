import { Link } from "react-router-dom";
import { useSiteContent } from "../siteContent";

const DEFAULT_PHOTO = "/construction1.jpg";

function Projects() {
  const content = useSiteContent();
  const photo = content?.project_photo || DEFAULT_PHOTO;

  return (
    <div>
      <h1>Projects</h1>
      <p>Residential homes we are building now.</p>

      <section>
        <img src={photo} alt="Two houses under construction" className="page-photo" loading="lazy" />
        {photo === DEFAULT_PHOTO && (
          <p className="note">Sample photo — real Margondanahalli site photo coming soon.</p>
        )}
        <h2>Two G+1 Homes at Margondanahalli</h2>
        <p>
          Two G+1 homes on a 21 ft × 42 ft plot, with a total slab area of
          1,850 sq ft.
        </p>
        <div className="build-grid">
          <article className="build-card">
            <h3>Locality</h3>
            <p>Margondanahalli, Tiptur</p>
          </article>
          <article className="build-card">
            <h3>Type</h3>
            <p>G+1 RCC residential homes</p>
          </article>
          <article className="build-card">
            <h3>Status</h3>
            <p>Ongoing</p>
          </article>
          <article className="build-card">
            <h3>Plot size</h3>
            <p>21 ft × 42 ft</p>
          </article>
          <article className="build-card">
            <h3>Slab area</h3>
            <p>1,850 sq ft</p>
          </article>
        </div>
      </section>

      <section>
        <h2>Planning to build your home?</h2>
        <p>Call us and tell us about your plot.</p>
        <a href="tel:+918197050233" className="btn">Call: +91 81970 50233</a>
        <Link to="/packages" className="btn">View Packages</Link>
        <Link to="/contact" className="btn">Enquire Now</Link>
      </section>
    </div>
  );
}

export default Projects;
