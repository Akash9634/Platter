import { FiArrowDown, FiArrowUpRight } from "react-icons/fi";
import startImage from "../assets/hero/start.jpg";

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero-copy">
        <p className="eyebrow"><span className="status-dot" /> HOSPITALITY, THOUGHT THROUGH.</p>
        <h1>Great ideas.<br />Extraordinary<br /><em>hospitality.</em></h1>
        <p className="hero-description">We engineer hospitality brands that endure. From the first spark to opening night, we bring your vision to life with strategy, soul, and everything in between.</p>
        <a href="#contact" className="button button-gold">Build your next chapter <FiArrowUpRight /></a>
        <a href="#framework" className="hero-discover"><span><FiArrowDown /></span> Discover the Platter approach</a>
      </div>
      <div className="hero-visual">
        <img src={startImage} alt="Warm, thoughtfully designed restaurant interior" fetchPriority="high" />
        <div className="hero-image-shade" />
        <div className="hero-image-label"><span>GOOD FOOD. GREAT EXPERIENCES.</span><p>Everything on one plate.</p></div>
        <span className="image-index">01 / THE PLATTER PERSPECTIVE</span>
      </div>
      <div className="hero-bottom"><span>STRATEGY &nbsp; / &nbsp; CONCEPT &nbsp; / &nbsp; EXPERIENCE &nbsp; / &nbsp; LAUNCH</span><span>BUILT WITH PURPOSE. MADE TO LAST.</span></div>
    </section>
  );
}
