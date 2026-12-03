import { Link } from "react-router-dom";
import { useSiteContent, parseList } from "../siteContent";

const DEFAULT_PROJECTS = [
  {
    title: "Two G+1 Homes at Margondanahalli",
    description: "Two G+1 homes on a 21 ft × 42 ft plot, with a total slab area of 1,850 sq ft.",
    photo: "/construction1.jpg",
    locality: "Margondanahalli, Tiptur",
    type: "G+1 RCC residential homes",
    status: "Ongoing",
    plot: "21 ft × 42 ft",
    slab: "1,850 sq ft",
  },
];

const FACTS = [
  ["Locality", "locality"],
  ["Type", "type"],
  ["Status", "status"],
  ["Plot size", "plot"],
  ["Slab area", "slab"],
];

function Projects() {
  const content = useSiteContent();
  const saved = parseList(content?.projects, DEFAULT_PROJECTS).filter(
    (p) => (p.title || "").trim() !== ""
  );
  const projects = saved.length > 0 ? saved : DEFAULT_PROJECTS;
  const isDefault = !content?.projects;

  return (
    <div>
      <h1>Projects</h1>
      <p>Residential homes we are building now.</p>

      {projects.map((project, i) => (
        <section key={project.title + i}>
          <img
            src={project.photo || "/construction1.jpg"}
            alt={project.title}
            className="page-photo"
            loading="lazy"
          />
          {isDefault && i === 0 && (
            <p className="note">Sample photo — real Margondanahalli site photo coming soon.</p>
          )}
          <h2>{project.title}</h2>
          {project.description ? <p>{project.description}</p> : null}
          <div className="build-grid">
            {FACTS.filter(([, field]) => (project[field] || "").trim() !== "").map(
              ([label, field]) => (
                <article className="build-card" key={field}>
                  <h3>{label}</h3>
                  <p>{project[field]}</p>
                </article>
              )
            )}
          </div>
        </section>
      ))}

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
