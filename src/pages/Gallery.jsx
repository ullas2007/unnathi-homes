import { Link } from "react-router-dom";
import { useSiteContent, parseList } from "../siteContent";

const DEFAULT_GALLERY = [
  { url: "/home-night.jpg", caption: "Modern home at twilight" },
  { url: "/construction2.webp", caption: "House under construction" },
  { url: "/construction1.jpg", caption: "Two houses under construction" },
  { url: "/hero.jpg", caption: "Completed home" },
  { url: "/interior1.jpg", caption: "Living room with glass staircase" },
  { url: "/interior2.jpg", caption: "Luxury living room" },
];

function Gallery() {
  const content = useSiteContent();
  const photos = parseList(content?.gallery_photos, DEFAULT_GALLERY);
  const hasRealPhotos = Boolean(content?.gallery_photos);

  return (
    <div>
      <h1>Gallery</h1>
      <p>
        {hasRealPhotos
          ? "Photos of Unnathi Homes' work."
          : "Sample photos for now — real photos of Unnathi Homes' work coming soon."}
      </p>

      <div className="gallery-grid">
        {photos.map((photo, i) => (
          <figure key={photo.url + i}>
            <a href={photo.url} target="_blank" rel="noreferrer">
              <img src={photo.url} alt={photo.caption} loading="lazy" />
            </a>
            <figcaption>{photo.caption}</figcaption>
          </figure>
        ))}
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
