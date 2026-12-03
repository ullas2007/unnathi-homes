import { useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Packages from "./pages/Packages";
import Projects from "./pages/Projects";
import Gallery from "./pages/Gallery";
import Testimonials from "./pages/Testimonials";
import Contact from "./pages/Contact";
import Admin from "./pages/Admin";
import "./App.css";
import "./pages.css";

const TITLES = {
  "/": "Unnathi Homes — We Build Your Dreams",
  "/about": "About Us — Unnathi Homes",
  "/services": "Services — Unnathi Homes",
  "/packages": "Packages — Unnathi Homes",
  "/projects": "Projects — Unnathi Homes",
  "/gallery": "Gallery — Unnathi Homes",
  "/testimonials": "Testimonials — Unnathi Homes",
  "/contact": "Contact Us — Unnathi Homes",
  "/admin": "Admin — Unnathi Homes",
};

function PageTitle() {
  const { pathname } = useLocation();
  useEffect(() => {
    document.title = TITLES[pathname] || "Unnathi Homes — We Build Your Dreams";
  }, [pathname]);
  return null;
}

function RevealOnScroll() {
  const { pathname } = useLocation();
  useEffect(() => {
    const els = document.querySelectorAll(
      ".service-card, .build-card, .review-card, .gallery-grid figure, .process-steps li"
    );
    els.forEach((el) => el.classList.add("reveal"));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);
  return null;
}

// The admin page stands alone: no public navbar and no public footer,
// so the builder sees only the admin page. Every other page keeps them.
function AppShell() {
  const { pathname } = useLocation();
  const isAdmin = pathname === "/admin";
  return (
    <>
      {!isAdmin && <Navbar />}
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/packages" element={<Packages />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/testimonials" element={<Testimonials />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/admin" element={<Admin />} />
        </Routes>
      </main>
      {!isAdmin && (
        <footer>
          <div className="footer-logo">
            <span>UNNATH<span className="logo-accent">i</span></span>
            <span>HOM<span className="logo-accent">E</span>S</span>
          </div>
          <p>Unnathi Homes, K R Extension, 4th Main Road, Near Shankar Mutt, Tiptur 572201</p>
          <p>Phone: +91 81970 50233</p>
          <p className="footer-bottom">© 2026 Unnathi Homes. All Rights Reserved.</p>
        </footer>
      )}
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <PageTitle />
      <RevealOnScroll />
      <AppShell />
    </BrowserRouter>
  );
}

export default App;
