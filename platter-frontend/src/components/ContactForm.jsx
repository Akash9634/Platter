import { useState } from "react";
import { FiArrowUpRight } from "react-icons/fi";
const emptyForm = { name: "", phone: "", location: "", projectType: "", confirm: false };
export default function ContactForm() {
  const [formData, setFormData] = useState(emptyForm);
  const [status, setStatus] = useState("");
  const handleChange = ({ target }) => setFormData(previous => ({ ...previous, [target.name]: target.type === "checkbox" ? target.checked : target.value }));
  const handleSubmit = async event => {
    event.preventDefault();
    if (status === "loading") return;
    setStatus("loading");
    try {
      const response = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(formData) });
      if (!response.ok) throw new Error("Contact request failed");
      const result = await response.json();
      if (!result.success) throw new Error("Contact request failed");
      setStatus("success");
      setFormData(emptyForm);
    } catch {
      setStatus("error");
    }
  };
  return <section id="contact" className="contact-section section-container"><div className="contact-grid"><div className="contact-copy"><p className="eyebrow">YOUR NEXT CHAPTER STARTS HERE</p><h2>Something great<br />is <em>on the menu.</em></h2><p>Tell us what you have in mind. Let’s turn your hospitality idea into a place people love.</p><div className="office-details"><a href="tel:+918988557555">+91 8988557555</a><a href="mailto:keshavarora@theplatter.in">keshavarora@theplatter.in</a><address>1820, Sector 6, New Housing Board<br />Karnal, Haryana 132001</address></div></div><form onSubmit={handleSubmit} className="contact-form" aria-label="Project inquiry" aria-busy={status === "loading"}><label>Your name<input name="name" autoComplete="name" placeholder="Full name" value={formData.name} onChange={handleChange} required /></label><label>Phone number<input type="tel" name="phone" autoComplete="tel" placeholder="Your phone number" value={formData.phone} onChange={handleChange} required /></label><label>Location<input name="location" autoComplete="address-level2" placeholder="City / region" value={formData.location} onChange={handleChange} required /></label><label>How can we help?<select name="projectType" value={formData.projectType} onChange={handleChange} required><option value="" disabled>Select project type</option><option>Restaurant</option><option>Café or bakery</option><option>Cloud kitchen</option><option>Hospitality consultancy</option><option>Restaurant turnaround</option><option>Franchise development</option><option>Existing business</option><option>Something else</option></select></label><label className="confirm-label"><input type="checkbox" name="confirm" checked={formData.confirm} onChange={handleChange} required />I confirm the details provided are correct.</label><button type="submit" className="button" disabled={status === "loading"}>{status === "loading" ? "Sending your inquiry…" : "Request a consultation"}<FiArrowUpRight /></button><p role="status" aria-live="polite" className={`form-status ${status}`}>{status === "success" ? "Thank you! Your inquiry has been sent. We’ll be in touch." : status === "error" ? "We couldn’t send your inquiry. Please try again or contact us by phone or email." : ""}</p></form></div></section>;
}

