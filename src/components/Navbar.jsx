import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const timer = useRef(null);
  const { pathname } = useLocation();

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 60);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (scrolled) {
      // Let the links fade out fully first (0.3s), then take them out of
      // the layout so the bar shrinks. No visible text is ever clipped.
      timer.current = setTimeout(() => setHidden(true), 300);
    } else {
      clearTimeout(timer.current);
      setHidden(false);
    }
    return () => clearTimeout(timer.current);
  }, [scrolled]);

  // Close the mobile menu whenever the page changes.
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  // On mobile the links live in a dropdown: keep them on screen while the
  // menu is open, even when the bar is in its scrolled (slim) state.
  const hideStyle = hidden && !menuOpen ? { display: "none" } : undefined;

  return (
    <nav className={"navbar" + (scrolled ? " scrolled" : "")}>
      <Link to="/" className="logo">
        <span>UNNATH<span className="logo-accent">i</span></span>
        <span>HOM<span className="logo-accent">E</span>S</span>
      </Link>
      <button
        type="button"
        className={"nav-toggle" + (menuOpen ? " open" : "")}
        aria-label="Menu"
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen((open) => !open)}
      >
        <span />
        <span />
        <span />
      </button>
      <div
        className={"nav-links" + (menuOpen ? " open" : "")}
        style={hideStyle}
        onClick={() => setMenuOpen(false)}
      >
        <NavLink to="/" end className={({ isActive }) => (isActive ? "active" : "")}>Home</NavLink>
        <NavLink to="/about" className={({ isActive }) => (isActive ? "active" : "")}>About Us</NavLink>
        <NavLink to="/services" className={({ isActive }) => (isActive ? "active" : "")}>Services</NavLink>
        <NavLink to="/packages" className={({ isActive }) => (isActive ? "active" : "")}>Packages</NavLink>
        <NavLink to="/projects" className={({ isActive }) => (isActive ? "active" : "")}>Projects</NavLink>
        <NavLink to="/gallery" className={({ isActive }) => (isActive ? "active" : "")}>Gallery</NavLink>
        <NavLink to="/testimonials" className={({ isActive }) => (isActive ? "active" : "")}>Testimonials</NavLink>
        <NavLink to="/contact" className={({ isActive }) => (isActive ? "active" : "")}>Contact Us</NavLink>
        <a href="tel:+918197050233" className="nav-call">Call: +91 81970 50233</a>
      </div>
    </nav>
  );
}

export default Navbar;
