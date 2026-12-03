import { useEffect, useRef, useState } from "react";
import { supabase } from "../supabaseClient";
import { loadSiteContent, saveSiteContent, parseList } from "../siteContent";

// Edit options for the builder: homepage text, reviews (add, edit or
// remove), gallery photos (add, edit captions or remove) and projects
// (add, edit or remove). Every section has a live preview that updates
// as you type, before anything is saved, so the builder can see
// exactly how the change will look.
// Everything is stored in Supabase (table "site_content" for text,
// bucket "site-images" for photos), so the website updates as soon as
// it is saved here. Until the table and bucket are set up in Supabase,
// the website keeps showing its built-in content and saving here shows
// the setup note.

const DEFAULT_GALLERY = [
  { url: "/home-night.jpg", caption: "Modern home at twilight" },
  { url: "/construction2.webp", caption: "House under construction" },
  { url: "/construction1.jpg", caption: "Two houses under construction" },
  { url: "/hero.jpg", caption: "Completed home" },
  { url: "/interior1.jpg", caption: "Living room with glass staircase" },
  { url: "/interior2.jpg", caption: "Luxury living room" },
];

const DEFAULT_REVIEWS = [
  {
    name: "Prakash",
    place: "Hassan",
    text: "Unnathi Homes built our G+1 house from foundation to finishing. The work was clean, the team was polite, and they finished on time.",
  },
  {
    name: "Saraswathi",
    place: "Bengaluru",
    text: "They explained every stage clearly and used good quality materials. We are happy with our new home.",
  },
  {
    name: "Mahantesh",
    place: "Tiptur",
    text: "From plan to handover, everything was transparent. No hidden costs, and the finishing is very good.",
  },
];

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

const BLANK_PROJECT = {
  title: "",
  description: "",
  photo: "/construction1.jpg",
  locality: "",
  type: "",
  status: "",
  plot: "",
  slab: "",
};

const BLANK_REVIEW = {
  name: "",
  place: "",
  text: "",
};

const MAX_PHOTO_MB = 5;

async function uploadPhoto(file, folder) {
  const clean = file.name
    .toLowerCase()
    .replace(/[^a-z0-9.]+/g, "-")
    .replace(/-+/g, "-");
  const path = folder + "/" + Date.now() + "-" + clean;
  const { error } = await supabase.storage.from("site-images").upload(path, file);
  if (error) return { url: null, error };
  const { data } = supabase.storage.from("site-images").getPublicUrl(path);
  return { url: data.publicUrl, error: null };
}

function SiteEditor() {
  const [loadError, setLoadError] = useState("");
  const [heroHeading, setHeroHeading] = useState("We build your dreams...");
  const [heroSubtext, setHeroSubtext] = useState(
    "Homes, villas, renovation, interiors and commercial buildings — in Tiptur, Tumkur district, Bengaluru and Hassan."
  );
  const [reviews, setReviews] = useState(DEFAULT_REVIEWS);
  const [gallery, setGallery] = useState(DEFAULT_GALLERY);
  const [projects, setProjects] = useState(DEFAULT_PROJECTS);
  const [notice, setNotice] = useState("");
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const galleryInputRef = useRef(null);

  useEffect(() => {
    loadSiteContent().then(({ content, error }) => {
      if (error) {
        setLoadError("Could not load website content: " + error.message);
        return;
      }
      if (content.home_hero_heading) setHeroHeading(content.home_hero_heading);
      if (content.home_hero_subtext) setHeroSubtext(content.home_hero_subtext);
      setReviews(parseList(content.reviews, DEFAULT_REVIEWS));
      setGallery(parseList(content.gallery_photos, DEFAULT_GALLERY));
      setProjects(parseList(content.projects, DEFAULT_PROJECTS));
    });
  }, []);

  function updateReview(i, field, value) {
    setReviews((list) => list.map((r, j) => (j === i ? { ...r, [field]: value } : r)));
  }

  function updateCaption(i, value) {
    setGallery((list) => list.map((p, j) => (j === i ? { ...p, caption: value } : p)));
  }

  function updateProject(i, field, value) {
    setProjects((list) => list.map((p, j) => (j === i ? { ...p, [field]: value } : p)));
  }

  async function saveText() {
    setSaving(true);
    setNotice("");
    const cleanReviews = reviews.filter(
      (r) => (r.name || "").trim() !== "" || (r.text || "").trim() !== ""
    );
    const reviewList = cleanReviews.length > 0 ? cleanReviews : DEFAULT_REVIEWS;
    const e1 = await saveSiteContent("home_hero_heading", heroHeading.trim());
    const e2 = await saveSiteContent("home_hero_subtext", heroSubtext.trim());
    const e3 = await saveSiteContent("reviews", JSON.stringify(reviewList));
    setSaving(false);
    if (e1 || e2 || e3) {
      setNotice("Could not save: " + (e1 || e2 || e3).message);
      return;
    }
    setReviews(reviewList);
    setNotice("Saved. The website now shows the new text.");
  }

  async function savePhotos() {
    setSaving(true);
    setNotice("");
    const e1 = await saveSiteContent("gallery_photos", JSON.stringify(gallery));
    setSaving(false);
    if (e1) {
      setNotice("Could not save photos: " + e1.message);
      return;
    }
    setNotice("Saved. The website now shows the new photos.");
  }

  async function saveProjects() {
    setSaving(true);
    setNotice("");
    const clean = projects.filter((p) => (p.title || "").trim() !== "");
    const list = clean.length > 0 ? clean : DEFAULT_PROJECTS;
    const e1 = await saveSiteContent("projects", JSON.stringify(list));
    setSaving(false);
    if (e1) {
      setNotice("Could not save projects: " + e1.message);
      return;
    }
    setProjects(list);
    setNotice("Saved. The website now shows the new projects.");
  }

  async function handleGalleryUpload(e) {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    if (file.size > MAX_PHOTO_MB * 1024 * 1024) {
      setNotice("That photo is over 5 MB. Please use a smaller photo.");
      e.target.value = "";
      return;
    }
    setUploading(true);
    setNotice("");
    const { url, error } = await uploadPhoto(file, "gallery");
    setUploading(false);
    e.target.value = "";
    if (error) {
      setNotice("Upload failed: " + error.message + " The site-images bucket may not be set up yet.");
      return;
    }
    setGallery((list) => [...list, { url, caption: file.name.replace(/\.[^.]+$/, "") }]);
    setNotice("Photo uploaded. Tap Save photos to publish it on the website.");
  }

  async function handleProjectPhotoUpload(e, i) {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    if (file.size > MAX_PHOTO_MB * 1024 * 1024) {
      setNotice("That photo is over 5 MB. Please use a smaller photo.");
      e.target.value = "";
      return;
    }
    setUploading(true);
    setNotice("");
    const { url, error } = await uploadPhoto(file, "projects");
    setUploading(false);
    e.target.value = "";
    if (error) {
      setNotice("Upload failed: " + error.message + " The site-images bucket may not be set up yet.");
      return;
    }
    updateProject(i, "photo", url);
    setNotice("Photo uploaded. Tap Save projects to publish it on the website.");
  }

  return (
    <section className="site-editor">
      <h2>Edit website</h2>
      <p>Change the website text and photos here. The preview under each section shows how it will look — it updates as you type, before you save. The website updates as soon as you save.</p>
      {loadError && (
        <p className="admin-notice">
          Setup needed before editing works: create the site_content table and the site-images bucket in Supabase.
          Until then the website keeps showing its current content. ({loadError})
        </p>
      )}

      <div className="editor-block">
        <h3>Homepage text</h3>
        <label>
          Main heading
          <input type="text" value={heroHeading} onChange={(e) => setHeroHeading(e.target.value)} />
        </label>
        <label>
          Subtext under the heading
          <textarea value={heroSubtext} onChange={(e) => setHeroSubtext(e.target.value)} />
        </label>
        <p className="editor-preview-label">Preview</p>
        <div className="editor-preview-hero">
          <h3>{heroHeading.trim() || "We build your dreams..."}</h3>
          <p>{heroSubtext.trim() || "Homes, villas, renovation, interiors and commercial buildings — in Tiptur, Tumkur district, Bengaluru and Hassan."}</p>
        </div>
        <button type="button" onClick={saveText} disabled={saving}>
          {saving ? "Saving..." : "Save text"}
        </button>
      </div>

      <div className="editor-block">
        <h3>Reviews</h3>
        {reviews.map((review, i) => (
          <div key={i} className="editor-review">
            <label>
              Name
              <input type="text" value={review.name} onChange={(e) => updateReview(i, "name", e.target.value)} />
            </label>
            <label>
              Place
              <input type="text" value={review.place} onChange={(e) => updateReview(i, "place", e.target.value)} />
            </label>
            <label>
              Their words
              <textarea value={review.text} onChange={(e) => updateReview(i, "text", e.target.value)} />
            </label>
            <button
              type="button"
              onClick={() => setReviews((list) => list.filter((_, j) => j !== i))}
            >
              Remove this review
            </button>
          </div>
        ))}
        <p className="editor-preview-label">Preview</p>
        <div className="editor-preview">
          <div className="reviews">
            {reviews.map((review, i) => (
              <article className="review-card" key={i}>
                <p className="review-quote">“</p>
                <p>“{review.text}”</p>
                <div className="review-head">
                  <span className="review-avatar">{(review.name || "?").charAt(0).toUpperCase()}</span>
                  <p className="reviewer">{review.name}{review.place ? `, ${review.place}` : ""}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
        <div>
          <button type="button" onClick={() => setReviews((list) => [...list, { ...BLANK_REVIEW }])}>
            Add review
          </button>{" "}
          <button type="button" onClick={saveText} disabled={saving}>
            {saving ? "Saving..." : "Save text"}
          </button>
        </div>
      </div>

      <div className="editor-block">
        <h3>Gallery photos</h3>
        {gallery.map((photo, i) => (
          <div className="editor-photo-row" key={photo.url + i}>
            <img src={photo.url} alt="" className="editor-thumb" />
            <input
              type="text"
              value={photo.caption}
              onChange={(e) => updateCaption(i, e.target.value)}
              placeholder="Caption"
            />
            <button
              type="button"
              onClick={() => setGallery((list) => list.filter((_, j) => j !== i))}
            >
              Remove
            </button>
          </div>
        ))}
        <button
          type="button"
          onClick={() => galleryInputRef.current && galleryInputRef.current.click()}
          disabled={uploading}
        >
          {uploading ? "Uploading..." : "Add photo"}
        </button>
        <input
          ref={galleryInputRef}
          type="file"
          accept="image/*"
          onChange={handleGalleryUpload}
          disabled={uploading}
          style={{ display: "none" }}
        />
        <p className="editor-preview-label">Preview</p>
        <div className="editor-preview">
          <div className="gallery-grid">
            {gallery.map((photo, i) => (
              <figure key={photo.url + i}>
                <img src={photo.url} alt={photo.caption} loading="lazy" />
                <figcaption>{photo.caption}</figcaption>
              </figure>
            ))}
          </div>
        </div>
        <button type="button" onClick={savePhotos} disabled={saving}>
          {saving ? "Saving..." : "Save photos"}
        </button>
      </div>

      <div className="editor-block">
        <h3>Projects</h3>
        {projects.map((project, i) => (
          <div key={i} className="editor-review">
            <label>
              Project title
              <input type="text" value={project.title} onChange={(e) => updateProject(i, "title", e.target.value)} />
            </label>
            <label>
              Description
              <textarea value={project.description} onChange={(e) => updateProject(i, "description", e.target.value)} />
            </label>
            <img src={project.photo || "/construction1.jpg"} alt="" className="editor-photo-large" />
            <label>
              Upload a photo (under 5 MB)
              <input type="file" accept="image/*" onChange={(e) => handleProjectPhotoUpload(e, i)} disabled={uploading} />
            </label>
            <label>
              Locality
              <input type="text" value={project.locality} onChange={(e) => updateProject(i, "locality", e.target.value)} />
            </label>
            <label>
              Type
              <input type="text" value={project.type} onChange={(e) => updateProject(i, "type", e.target.value)} />
            </label>
            <label>
              Status
              <input type="text" value={project.status} onChange={(e) => updateProject(i, "status", e.target.value)} />
            </label>
            <label>
              Plot size
              <input type="text" value={project.plot} onChange={(e) => updateProject(i, "plot", e.target.value)} />
            </label>
            <label>
              Slab area
              <input type="text" value={project.slab} onChange={(e) => updateProject(i, "slab", e.target.value)} />
            </label>
            <p className="editor-preview-label">Preview</p>
            <div className="editor-preview">
              <img src={project.photo || "/construction1.jpg"} alt="" className="page-photo" />
              <h2>{project.title.trim() || "Project title"}</h2>
              {project.description ? <p>{project.description}</p> : null}
              <div className="build-grid">
                {[
                  ["Locality", project.locality],
                  ["Type", project.type],
                  ["Status", project.status],
                  ["Plot size", project.plot],
                  ["Slab area", project.slab],
                ]
                  .filter(([, v]) => (v || "").trim() !== "")
                  .map(([label, v]) => (
                    <article className="build-card" key={label}>
                      <h3>{label}</h3>
                      <p>{v}</p>
                    </article>
                  ))}
              </div>
            </div>
            <button
              type="button"
              onClick={() => setProjects((list) => list.filter((_, j) => j !== i))}
            >
              Remove this project
            </button>
          </div>
        ))}
        <div>
          <button type="button" onClick={() => setProjects((list) => [...list, { ...BLANK_PROJECT }])}>
            Add project
          </button>{" "}
          <button type="button" onClick={saveProjects} disabled={saving}>
            {saving ? "Saving..." : "Save projects"}
          </button>
        </div>
      </div>

      {uploading && <p>Uploading...</p>}
      {notice && <p className="admin-notice">{notice}</p>}
    </section>
  );
}

export default SiteEditor;
