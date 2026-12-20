import { ArrowRight } from "lucide-react";
import { heroImage } from "./constants";

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-copy">
        <p className="eyebrow">YOUR DAILY DOSE OF HAPPY</p>
        <h1>
          Freshness in
          <br />
          <em>Every Sip!</em>
        </h1>
        <p>
          Freshly blended juices, colorful cocktails, and delicious fruit
          combinations made with love.
        </p>
        <a className="primary" href="#menu">
          Explore our menu <ArrowRight size={17} />
        </a>
      </div>
      <div className="hero-art">
        <div className="blob" />
        <img src={heroImage} alt="Fresh colorful juice" />
        <span className="fruit fruit-one">🍊</span>
        <span className="fruit fruit-two">🍓</span>
        <div className="stamp">
          100%
          <br />
          <small>FRESH</small>
        </div>
      </div>
    </section>
  );
}
