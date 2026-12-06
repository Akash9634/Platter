import { Link, useParams } from "react-router-dom";
import { FiArrowLeft, FiArrowUpRight } from "react-icons/fi";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { projects } from "../data/projects";
import usePageEffects from "../hooks/usePageEffects";
import "./HomeMain.css";
export default function CaseStudy() {
  const { slug } = useParams();
  const project = projects.find(item => item.slug === slug);
  usePageEffects(project ? `${project.title} — The Platter Concept Study` : "Page not found — The Platter", project?.intro || "Explore hospitality strategy with The Platter.");
  if (!project) return <div className="platter-site"><Navbar /><main className="section-container not-found"><p className="eyebrow">404 / PAGE NOT FOUND</p><h1>A different direction.</h1><Link className="text-link" to="/">Back to The Platter <FiArrowUpRight /></Link></main><Footer /></div>;
  const next = projects[(projects.indexOf(project) + 1) % projects.length];
  return <div className="platter-site"><a className="skip-link" href="#main">Skip to content</a><Navbar /><main id="main">
    <section className="case-heading section-container"><Link to="/#projects" className="back-link"><FiArrowLeft /> ALL CONCEPT STUDIES</Link><div className="section-kicker"><p className="eyebrow">{project.label}</p><span className="eyebrow">ILLUSTRATIVE CONCEPT STUDY / {project.number}</span></div><h1>{project.title}</h1><p>{project.intro}</p></section>
    <div className="case-image section-container"><img src={project.image} alt={project.alt} fetchPriority="high" width="1400" height="900" /></div>
    <section className="case-content section-container"><div className="case-sidebar"><p className="eyebrow">THE FOCUS</p><h2>{project.category}</h2><ul>{project.deliverables.map(item => <li key={item}>{item}</li>)}</ul><a className="text-link" href="/#contact">Discuss a similar project <FiArrowUpRight /></a></div><div className="case-narrative"><div data-reveal><p className="eyebrow">01 / THE CHALLENGE</p><h2>{project.challenge}</h2></div><div data-reveal><p className="eyebrow">02 / OUR APPROACH</p>{project.approach.map((item, index) => <p className="approach-step" key={item}><span>0{index + 1}</span>{item}</p>)}</div><div data-reveal><p className="eyebrow">03 / THE INTENDED OUTCOME</p><h2>{project.outcome}</h2><p className="study-disclosure">This study illustrates The Platter’s methodology. It is not a completed client engagement and does not present verified results. Photography is illustrative.</p></div></div></section>
    <section className="next-study dark-section"><div className="section-container"><p className="eyebrow">EXPLORE THE NEXT CONCEPT STUDY</p><Link to={`/projects/${next.slug}`}>{next.title}<FiArrowUpRight /></Link></div></section>
  </main><Footer /></div>;
}
