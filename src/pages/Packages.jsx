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
        <div className="service-grid">
          <article className="service-card">
            <h3>Low Quality Materials</h3>
            <p><strong>₹1,650 per sq ft</strong></p>
            <p>For a simple, budget home — standard materials, solid work.</p>
            <ul>
              <li>Standard steel reinforcement and RCC frame</li>
              <li>Red-brick masonry</li>
              <li>Ceramic tile flooring</li>
              <li>Flush doors</li>
              <li>CPVC plumbing with standard fittings</li>
              <li>Standard wiring and switches</li>
              <li>Emulsion paint inside, weather-proof paint outside</li>
              <li>Compound wall and MS gate</li>
            </ul>
          </article>
          <article className="service-card">
            <p className="eyebrow">Most Popular</p>
            <h3>Medium Quality Materials</h3>
            <p><strong>₹2,050 per sq ft</strong></p>
            <p>The package most of our customers pick — good materials at a fair price.</p>
            <ul>
              <li>TATA Steel 550 grade reinforcement</li>
              <li>Wirecut red-brick masonry</li>
              <li>Vitrified tile flooring</li>
              <li>Teak wood doors</li>
              <li>CPVC plumbing, Jaguar / Cera / Parryware fittings</li>
              <li>Havells / V-Guard wiring</li>
              <li>Asian Paints Royal emulsion inside, Apex Ultima outside</li>
              <li>Granite staircase with glass railing</li>
              <li>8,000-litre sump tank</li>
              <li>Compound wall, MS gate and anti-termite treatment</li>
            </ul>
          </article>
          <article className="service-card">
            <h3>High End Materials</h3>
            <p><strong>₹2,550 per sq ft</strong></p>
            <p>Premium materials and finishes for a home that stands out.</p>
            <ul>
              <li>Premium-grade steel reinforcement and RCC frame</li>
              <li>Premium bricks and blocks</li>
              <li>Premium vitrified or marble flooring</li>
              <li>Premium teak or engineered-wood doors</li>
              <li>Premium CPVC plumbing and designer fittings</li>
              <li>Premium wiring with designer switches</li>
              <li>Premium paints inside and outside</li>
              <li>False ceiling and premium finishes</li>
              <li>Granite staircase with glass railing</li>
              <li>8,000-litre sump tank, compound wall and MS gate</li>
            </ul>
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
