import { useState } from "react";
import { Link } from "react-router-dom";

const PACKAGES = [
  {
    id: "low",
    name: "Low Quality Materials",
    price: "₹1,650",
    img: "/construction1.jpg",
    alt: "House under construction",
    bestFor: "a simple, budget home.",
    features: [
      "Standard steel reinforcement and RCC frame",
      "Red-brick masonry",
      "Ceramic tile flooring",
      "Flush doors",
      "CPVC plumbing with standard fittings",
      "Standard wiring and switches",
      "Emulsion paint inside, weather-proof paint outside",
      "Compound wall and MS gate",
    ],
  },
  {
    id: "medium",
    name: "Medium Quality Materials",
    price: "₹2,050",
    img: "/hero.jpg",
    alt: "Completed home",
    badge: "Most Popular",
    bestFor: "most families — good materials at a fair price.",
    features: [
      "TATA Steel 550 grade reinforcement",
      "Wirecut red-brick masonry",
      "Vitrified tile flooring",
      "Teak wood doors",
      "CPVC plumbing, Jaguar / Cera / Parryware fittings",
      "Havells / V-Guard wiring",
      "Asian Paints Royal emulsion inside, Apex Ultima outside",
      "Granite staircase with glass railing",
      "8,000-litre sump tank",
      "Compound wall, MS gate and anti-termite treatment",
    ],
  },
  {
    id: "high",
    name: "High End Materials",
    price: "₹2,550",
    img: "/interior2.jpg",
    alt: "Premium home interior",
    bestFor: "a premium finish that stands out.",
    features: [
      "Premium-grade steel reinforcement and RCC frame",
      "Premium bricks and blocks",
      "Premium vitrified or marble flooring",
      "Premium teak or engineered-wood doors",
      "Premium CPVC plumbing and designer fittings",
      "Premium wiring with designer switches",
      "Premium paints inside and outside",
      "False ceiling and premium finishes",
      "Granite staircase with glass railing",
      "8,000-litre sump tank, compound wall and MS gate",
    ],
  },
];

function Packages() {
  const [selected, setSelected] = useState(null);
  const chosen = PACKAGES.find((p) => p.id === selected) || null;
  const quoteMessage = (p) =>
    `I want the ${p.name} package (${p.price} per sq ft). Please send me a quote.`;

  return (
    <div>
      <h1>Packages</h1>
      <p>
        Choose the package that fits your budget. The price per square foot
        changes with the materials used — low, medium or high end. The rates
        below are indicative; the final quote depends on your plot, plan and
        the materials you pick. Talk to us and we will give you the exact quote.
        Tap a package to select it — nothing is selected by default.
      </p>

      <section>
        <p className="eyebrow">Construction Packages</p>
        <h2>Pick your package.</h2>
        <div className="service-grid" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))" }}>
          {PACKAGES.map((p) => (
            <article
              key={p.id}
              className={`service-card package-card${selected === p.id ? " package-selected" : ""}`}
              onClick={() => setSelected(selected === p.id ? null : p.id)}
            >
              <img src={p.img} alt={p.alt} loading="lazy" />
              {(p.badge || selected === p.id) && (
                <p>
                  {p.badge && <span className="package-badge">{p.badge}</span>}{" "}
                  {selected === p.id && <span className="package-selected-badge">✓ Selected</span>}
                </p>
              )}
              <h3>{p.name}</h3>
              <p className="package-price">{p.price} <span>per sq ft</span></p>
              <p><strong>Best for:</strong> {p.bestFor}</p>
              <ul className="package-list">
                {p.features.map((f) => (
                  <li key={f}>✓ {f}</li>
                ))}
              </ul>
              <Link to="/contact" state={{ message: quoteMessage(p) }} className="btn">Get a Free Quote</Link>
            </article>
          ))}
        </div>
        <p className="note">Rates are indicative. The exact materials and brands for the low and high end packages are finalised with you before we start — ask us for the full list.</p>
      </section>

      <section>
        <h2>Not sure which package fits your budget?</h2>
        <p>
          {chosen
            ? `You selected: ${chosen.name} (${chosen.price} per sq ft). Tap Get a Free Quote and your package goes straight into the enquiry.`
            : "Tap a package above to select it, or try the cost estimator on the Services page."}
        </p>
        <Link to="/services" className="btn">Try the Cost Estimator</Link>
        <a href="tel:+918197050233" className="btn">Call: +91 81970 50233</a>
        <Link to="/contact" state={chosen ? { message: quoteMessage(chosen) } : undefined} className="btn">Get a Free Quote</Link>
      </section>
    </div>
  );
}

export default Packages;
