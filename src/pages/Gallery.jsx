import { Link } from "react-router-dom";

function Gallery() {
  return (
    <div>
      <h1>Gallery</h1>
      <p>
        Sample photos for now — real photos of Unnathi Homes' work coming
        soon.
      </p>

      <div className="gallery-grid">
        <figure>
          <a href="/home-night.jpg" target="_blank" rel="noreferrer">
            <img src="/home-night.jpg" alt="Modern home at twilight" loading="lazy" />
          </a>
          <figcaption>Modern home at twilight</figcaption>
        </figure>
        <figure>
          <a href="/construction2.webp" target="_blank" rel="noreferrer">
            <img src="/construction2.webp" alt="House under construction at dusk" loading="lazy" />
          </a>
          <figcaption>House under construction</figcaption>
        </figure>
        <figure>
          <a href="/construction1.jpg" target="_blank" rel="noreferrer">
            <img src="/construction1.jpg" alt="Two houses under construction" loading="lazy" />
          </a>
          <figcaption>Two houses under construction</figcaption>
        </figure>
        <figure>
          <a href="/hero.jpg" target="_blank" rel="noreferrer">
            <img src="/hero.jpg" alt="Completed home" loading="lazy" />
          </a>
          <figcaption>Completed home</figcaption>
        </figure>
        <figure>
          <a href="/interior1.jpg" target="_blank" rel="noreferrer">
            <img src="/interior1.jpg" alt="Living room with glass staircase" loading="lazy" />
          </a>
          <figcaption>Living room with glass staircase</figcaption>
        </figure>
        <figure>
          <a href="/interior2.jpg" target="_blank" rel="noreferrer">
            <img src="/interior2.jpg" alt="Luxury living room" loading="lazy" />
          </a>
          <figcaption>Luxury living room</figcaption>
        </figure>
      </div>

      <section>
        <h2>Like what you see?</h2>
        <p>Call us and tell us about your plot — we will take it from there.</p>
        <a href="tel:+918197050233" className="btn">Call: +91 81970 50233</a>
        <Link to="/contact" className="btn">Get a Free Quote</Link>
      </section>
    </div>
  );
}

export default Gallery;
