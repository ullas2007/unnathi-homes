import { Link } from "react-router-dom";

function Packages() {
  return (
    <div>
      <h1>Packages</h1>
      <p>
        Choose the package that fits your budget. The price per square foot
        changes with the materials used — low, medium or high end. The rates
        below are indicative; the final quote depends on your plot, plan and
        the materials you pick. Talk to us and we will give you the exact quote.
      </p>

      <section>
        <p className="eyebrow">Construction Packages</p>
        <h2>Pick your package.</h2>
        <div className="service-grid" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))" }}>
          <article className="service-card">
            <img src="/construction1.jpg" alt="House under construction" loading="lazy" />
            <h3>Low Quality Materials</h3>
            <p style={{ fontSize: "1.6rem", fontWeight: "700", color: "#1B2A8C", margin: "0.5rem 0 0" }}>₹1,650 <span style={{ fontSize: "1rem", fontWeight: "400" }}>per sq ft</span></p>
            <p><strong>Best for:</strong> a simple, budget home.</p>
            <ul>
              <li>✓ Standard steel reinforcement and RCC frame</li>
              <li>✓ Red-brick masonry</li>
              <li>✓ Ceramic tile flooring</li>
              <li>✓ Flush doors</li>
              <li>✓ CPVC plumbing with standard fittings</li>
              <li>✓ Standard wiring and switches</li>
              <li>✓ Emulsion paint inside, weather-proof paint outside</li>
              <li>✓ Compound wall and MS gate</li>
            </ul>
            <Link to="/contact" className="btn">Get a Free Quote</Link>
          </article>
          <article className="service-card" style={{ border: "2px solid #1B2A8C", background: "#f2f5ff" }}>
            <img src="/hero.jpg" alt="Completed home" loading="lazy" />
            <p><span style={{ background: "#1B2A8C", color: "#fff", padding: "0.25rem 0.75rem", borderRadius: "999px", fontSize: "0.85rem" }}>Most Popular</span></p>
            <h3>Medium Quality Materials</h3>
            <p style={{ fontSize: "1.6rem", fontWeight: "700", color: "#1B2A8C", margin: "0.5rem 0 0" }}>₹2,050 <span style={{ fontSize: "1rem", fontWeight: "400" }}>per sq ft</span></p>
            <p><strong>Best for:</strong> most families — good materials at a fair price.</p>
            <ul>
              <li>✓ TATA Steel 550 grade reinforcement</li>
              <li>✓ Wirecut red-brick masonry</li>
              <li>✓ Vitrified tile flooring</li>
              <li>✓ Teak wood doors</li>
              <li>✓ CPVC plumbing, Jaguar / Cera / Parryware fittings</li>
              <li>✓ Havells / V-Guard wiring</li>
              <li>✓ Asian Paints Royal emulsion inside, Apex Ultima outside</li>
              <li>✓ Granite staircase with glass railing</li>
              <li>✓ 8,000-litre sump tank</li>
              <li>✓ Compound wall, MS gate and anti-termite treatment</li>
            </ul>
            <Link to="/contact" className="btn">Get a Free Quote</Link>
          </article>
          <article className="service-card">
            <img src="/interior2.jpg" alt="Premium home interior" loading="lazy" />
            <h3>High End Materials</h3>
            <p style={{ fontSize: "1.6rem", fontWeight: "700", color: "#1B2A8C", margin: "0.5rem 0 0" }}>₹2,550 <span style={{ fontSize: "1rem", fontWeight: "400" }}>per sq ft</span></p>
            <p><strong>Best for:</strong> a premium finish that stands out.</p>
            <ul>
              <li>✓ Premium-grade steel reinforcement and RCC frame</li>
              <li>✓ Premium bricks and blocks</li>
              <li>✓ Premium vitrified or marble flooring</li>
              <li>✓ Premium teak or engineered-wood doors</li>
              <li>✓ Premium CPVC plumbing and designer fittings</li>
              <li>✓ Premium wiring with designer switches</li>
              <li>✓ Premium paints inside and outside</li>
              <li>✓ False ceiling and premium finishes</li>
              <li>✓ Granite staircase with glass railing</li>
              <li>✓ 8,000-litre sump tank, compound wall and MS gate</li>
            </ul>
            <Link to="/contact" className="btn">Get a Free Quote</Link>
          </article>
        </div>
        <p className="note">Rates are indicative. The exact materials and brands for the low and high end packages are finalised with you before we start — ask us for the full list.</p>
      </section>

      <section>
        <h2>Not sure which package fits your budget?</h2>
        <p>Try the cost estimator on the Services page, or call us and tell us about your plot.</p>
        <Link to="/services" className="btn">Try the Cost Estimator</Link>
        <a href="tel:+918197050233" className="btn">Call: +91 81970 50233</a>
        <Link to="/contact" className="btn">Get a Free Quote</Link>
      </section>
    </div>
  );
}

export default Packages;
