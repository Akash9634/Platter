import { useState } from "react";
import { FiPause, FiPlay } from "react-icons/fi";

// Fictional placeholders: replace with approved client names when available.
const clients = ["THE GOLDEN OAK", "urban brew", "NORTH & GRAIN", "Saffron Social", "THE DAILY TABLE", "Juniper House"];

export default function Clients() {
  const [paused, setPaused] = useState(false);
  return (
    <section id="clients" className={`clients-section ${paused ? "is-paused" : ""}`} aria-labelledby="clients-heading">
      <div className="clients-top section-container"><div><p className="eyebrow">GOOD COMPANY. SHARED AMBITION.</p><h2 id="clients-heading">A place at <em>our table.</em></h2></div><div className="clients-note"><span>Sample client names for preview</span><button onClick={() => setPaused(!paused)} aria-label={paused ? "Play client animation" : "Pause client animation"}>{paused ? <FiPlay /> : <FiPause />}</button></div></div>
      <div className="client-marquee"><div className="client-track">{[0, 1].map(copy => <div className="client-group" key={copy} aria-hidden={copy === 1 ? true : undefined}>{clients.map((name, index) => <span className={`client-wordmark wordmark-${index}`} key={name}>{name}<i aria-hidden="true">✳</i></span>)}</div>)}</div></div>
    </section>
  );
}
