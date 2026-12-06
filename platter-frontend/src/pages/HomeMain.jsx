import { useState } from "react";
import { Link } from "react-router-dom";
import { FiArrowDown, FiArrowUpRight } from "react-icons/fi";
import Navbar from "../components/Navbar";
import Clients from "../components/Clients";
import Gallery from "../components/Gallery";
import ContactForm from "../components/ContactForm";
import Footer from "../components/Footer";
import { projects } from "../data/projects";
import usePageEffects from "../hooks/usePageEffects";
import hero from "../assets/hero/start.jpg";
import craft from "../assets/optimized/founder-craft.webp";
import founder from "../assets/optimized/founder.webp";
import "./HomeMain.css";

const services = [
  { id: "hospitality-consultancy", number: "01", title: "Hospitality\nconsultancy.", description: "From a first idea to a remarkable opening. A clear strategy for your concept, space, menu and operations.", tags: "CONCEPT · FEASIBILITY · LAUNCH", className: "service-primary" },
  { id: "restaurant-turnaround", number: "02", title: "A fresh start.\nA stronger business.", description: "Find what’s holding your restaurant back. Rebuild margins, refine the guest experience and give your team a better way to work.", tags: "AUDIT · MENU ENGINEERING · OPERATIONS", className: "service-turnaround" },
  { id: "franchise-development", number: "03", title: "Built to grow.\nMade to repeat.", description: "Turn a successful concept into a consistent, scalable brand with franchise planning, operating systems and team training.", tags: "FRANCHISE STRATEGY · SOPs · EXPANSION", className: "service-franchise" },
];

export default function HomeMain() {
  const [filter, setFilter] = useState("All");
  usePageEffects("The Platter — Hospitality, Thought Through", "Hospitality consultancy, restaurant turnaround and franchise development. The Platter brings culinary craft and business strategy together, from concept to growth.");
  const visible = projects.filter(project => filter === "All" || project.category === filter);
  return <div className="platter-site">
    <a className="skip-link" href="#main">Skip to content</a><Navbar />
    <main id="main">
      <section id="home" className="cinematic-hero">
        <img className="hero-backdrop" src={hero} alt="An intimate restaurant interior with warm lighting and thoughtfully set tables" fetchPriority="high" width="1536" height="1024" />
        <div className="hero-overlay" />
        <div className="hero-content section-container"><p className="eyebrow"><span className="status-dot" /> INDEPENDENT HOSPITALITY CONSULTANCY</p><h1>Good taste.<br />Great business<span className="gold">.</span></h1><div className="hero-lower"><p>We turn hospitality ambition into places<br className="desktop-break" /> people love. And businesses that last.</p><a className="button button-gold" href="#contact">Let’s build something <FiArrowUpRight /></a></div></div>
        <div className="hero-baseline section-container"><a href="#approach"><FiArrowDown /> SCROLL TO EXPLORE</a><span>STRATEGY. CRAFT. COMMERCIAL SENSE.</span><span>INDIA · THINKING GLOBALLY</span></div>
      </section>
      <Clients />
      <section id="approach" className="intro section-container" data-reveal><div className="section-kicker"><span className="eyebrow">01 / THE PLATTER PERSPECTIVE</span><span className="eyebrow">EVERYTHING ON ONE PLATE.</span></div><div className="intro-grid"><h2>More than a place.<br />A reason to<br /><span className="muted">come back.</span></h2><div className="intro-copy"><p>Great hospitality is felt in every detail. The first impression. The food. The flow of a busy service.</p><p>We connect those details with the business behind them. Bringing culinary experience and commercial thinking together, we help ambitious founders create, transform and scale their hospitality brands.</p><a className="text-link" href="#services">Explore our expertise <FiArrowUpRight /></a></div></div><div className="discipline-strip"><span>RESTAURANTS</span><span>CAFÉS & BAKERIES</span><span>CLOUD KITCHENS</span><span>HOSPITALITY BRANDS</span></div></section>
      <section id="services" className="services-section dark-section"><div className="section-container"><div className="section-heading" data-reveal><div><p className="eyebrow">02 / OUR EXPERTISE</p><h2>Your ambition.<br />Our starting point.</h2></div><p>A new beginning, a necessary reset or the next big step. We meet your business where it is.</p></div><div className="service-bento">{services.map(service => <article id={service.id} key={service.id} className={`service-card ${service.className}`} data-reveal><div className="service-card-top"><span className="eyebrow">{service.number} / {service.id.replaceAll("-", " ").toUpperCase()}</span><a href="#contact" className="circle-link" aria-label={`Enquire about ${service.id.replaceAll("-", " ")}`}><FiArrowUpRight /></a></div><h3>{service.title.split("\n").map((line, index) => <span key={line}>{index > 0 && <br />}{line}</span>)}</h3><p>{service.description}</p><span className="service-tags">{service.tags}</span></article>)}<div className="service-image" data-reveal><img src={craft} alt="Hands-on culinary craft in a professional kitchen" loading="lazy" width="800" height="1000" /><span>CRAFT AT THE HEART.<br />STRATEGY IN EVERY DETAIL.</span></div></div></div></section>
      <section id="projects" className="projects-section section-container"><div className="section-heading" data-reveal><div><p className="eyebrow">03 / THE THINKING, IN PRACTICE</p><h2>Different visions.<br />One considered approach.</h2></div><p>Explore our approach through illustrative concept studies, from the first blueprint to the next chapter.</p></div><div className="project-toolbar"><div role="group" aria-label="Filter concept studies">{["All", "Concept & launch", "Turnaround", "Expansion"].map(category => <button key={category} className={filter === category ? "active" : ""} aria-pressed={filter === category} onClick={() => setFilter(category)}>{category}{category === "All" && <sup>03</sup>}</button>)}</div><span className="eyebrow" role="status">{String(visible.length).padStart(2, "0")} CONCEPT STUDIES</span></div><div className="project-grid">{visible.map(project => <Link to={`/projects/${project.slug}`} className="project-card" key={project.slug}><div className="project-image"><img src={project.image} alt={project.alt} loading="lazy" width="1000" height="800" /><span className="project-tag">{project.category}</span><span className="project-open"><FiArrowUpRight /></span></div><div className="project-caption"><div><span className="eyebrow">{project.label}</span><h3>{project.title}</h3></div><span className="project-index">{project.number}</span></div></Link>)}</div><p className="study-disclosure">Concept studies illustrate our methodology. They are not completed client engagements or verified performance results.</p></section>
      <section id="about" className="founder-section dark-section"><div className="section-container founder-grid"><div className="founder-photo" data-reveal><img src={founder} alt="Keshav Arora, founder of The Platter" loading="lazy" width="800" height="1000" /><span className="eyebrow">CULINARY ROOTS. A GLOBAL PERSPECTIVE.</span></div><div className="founder-copy" data-reveal><p className="eyebrow">04 / THE PERSON BEHIND THE PLATTER</p><h2>A chef’s instinct.<br />A founder’s<br /><span className="gold">perspective.</span></h2><p>“A successful restaurant is more than great food. It’s the way every detail works together.”</p><p>After more than eight years training and working in professional pastry kitchens in Australia, Keshav Arora returned to India with a clear purpose: to give hospitality entrepreneurs the structure to succeed.</p><div className="founder-signature"><strong>Keshav Arora</strong><span>FOUNDER, THE PLATTER</span></div><a href="#contact" className="text-link">Meet your next collaborator <FiArrowUpRight /></a></div></div></section>
      <Gallery />
      <section className="process-section section-container" data-reveal><div className="section-heading"><div><p className="eyebrow">05 / HOW WE WORK</p><h2>Clarity first.<br />Then, momentum.</h2></div><a className="text-link" href="#contact">Talk through your project <FiArrowUpRight /></a></div><div className="process-grid">{[["01", "Understand.", "We listen, question and get to the heart of your ambition, your market and your challenges."], ["02", "Shape.", "We build the strategy, financial thinking and operational blueprint around your vision."], ["03", "Make it happen.", "We work alongside you to put the plan into practice, from your team to your opening and beyond."]].map(([number, title, description]) => <div key={number}><span className="eyebrow gold">{number}</span><h3>{title}</h3><p>{description}</p></div>)}</div></section>
      <div className="consultation-banner dark-section"><div className="section-container" data-reveal><p className="eyebrow">GOOD THINGS START WITH A CONVERSATION.</p><a href="#contact">What’s your<br />next chapter?<FiArrowUpRight /></a></div></div><ContactForm />
    </main><Footer />
  </div>;
}


