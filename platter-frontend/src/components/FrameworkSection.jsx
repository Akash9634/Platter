import { FiArrowUpRight } from "react-icons/fi";
const services = [
  ["Strategic blueprint", "A great venture starts with a better plan.", "Market research, feasibility studies, financial modelling, and ROI forecasting before you invest."],
  ["Operational architecture", "Beautiful on the outside. Brilliant behind the scenes.", "Kitchen layouts, efficient workflows, and structured SOPs that make every service run smoothly."],
  ["Revenue engineering", "Menus with purpose. Margins that make sense.", "Menu psychology, food costing, and pricing strategies that balance guest experience with profitability."],
  ["Market launch", "An opening that’s only the beginning.", "Brand positioning, digital marketing, and a considered launch strategy to introduce you to the world."],
];
export default function FrameworkSection() {
  return <section id="framework" className="framework-section"><div className="section-container"><div className="section-heading"><div><p className="eyebrow">THE PLATTER FRAMEWORK</p><h2>From what if.<br />To <em>what’s next.</em></h2></div><p>One partner. Every moving part.<br />A considered approach to building your hospitality business, from the ground up.</p></div><div className="service-list">{services.map(([title, subtitle, description], i) => <a className="service-row" href="#contact" key={title}><span className="service-number">0{i + 1}</span><div><h3>{title}</h3><span>{subtitle}</span></div><p>{description}</p><FiArrowUpRight className="service-arrow" /></a>)}</div></div></section>;
}
