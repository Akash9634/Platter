import { useEffect, useRef, useState } from "react";
import { FiArrowLeft, FiArrowRight, FiArrowUpRight, FiX } from "react-icons/fi";
import cafe from "../assets/experience/Cafe_interior.jpg";
import dish1 from "../assets/experience/Dish1.jpg";
import dish2 from "../assets/experience/Dish2.jpg";
import restaurant from "../assets/optimized/restaurant.webp";
import chef from "../assets/optimized/founder-work.webp";
import craft from "../assets/optimized/founder-craft.webp";

const photos = [
  { src: cafe, title: "Spaces with a story", category: "Spaces", alt: "Café interior with carefully considered furnishings and lighting" },
  { src: dish1, title: "Every detail, considered", category: "Culinary", alt: "A carefully prepared signature dish" },
  { src: restaurant, title: "Made for memorable moments", category: "Spaces", alt: "Restaurant dining space and ambience" },
  { src: dish2, title: "Flavour meets imagination", category: "Culinary", alt: "Creative plating and culinary presentation" },
  { src: chef, title: "People behind the passion", category: "Behind the scenes", alt: "The Platter founder Keshav Arora at work" },
  { src: craft, title: "Craft in the making", category: "Behind the scenes", alt: "Keshav Arora’s culinary journey" },
];

export default function Gallery() {
  const [filter, setFilter] = useState("All");
  const [active, setActive] = useState(null);
  const dialog = useRef(null);
  const visible = photos.filter(photo => filter === "All" || photo.category === filter);
  const photo = active === null ? null : visible[active];
  const isOpen = active !== null;
  const move = direction => setActive(index => (index + direction + visible.length) % visible.length);

  useEffect(() => {
    if (!isOpen) return;
    const modal = dialog.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    modal.showModal();
    return () => { modal.close(); document.body.style.overflow = previousOverflow; };
  }, [isOpen]);

  return <section id="gallery" className="gallery-section section-container" aria-labelledby="gallery-heading">
    <div className="section-heading"><div><p className="eyebrow">THROUGH THE PLATTER LENS</p><h2 id="gallery-heading">A taste of<br /><em>what we do.</em></h2></div><p>Spaces that invite. Food that inspires.<br />A closer look at the details that bring hospitality to life.</p></div>
    <div className="gallery-toolbar"><div role="group" aria-label="Filter gallery">{["All", "Spaces", "Culinary", "Behind the scenes"].map(category => <button key={category} aria-pressed={filter === category} className={filter === category ? "active" : ""} onClick={() => setFilter(category)}>{category}</button>)}</div><span>{String(visible.length).padStart(2, "0")} PHOTOGRAPHS</span></div>
    <div className="gallery-grid">{visible.map((item, index) => <button className="gallery-card" key={item.src} onClick={() => setActive(index)} aria-label={`View ${item.title}`}><div className="gallery-photo"><img src={item.src} alt={item.alt} loading="lazy" /><span className="gallery-open"><FiArrowUpRight /></span></div><div className="gallery-caption"><h3>{item.title}</h3><span>{item.category}</span></div></button>)}</div>
    <dialog ref={dialog} className="gallery-dialog" aria-label="Photo gallery viewer" onCancel={() => setActive(null)} onClick={event => { if (event.target === dialog.current) setActive(null); }} onKeyDown={event => { if (event.key === "ArrowRight") move(1); if (event.key === "ArrowLeft") move(-1); }}>
      {photo && <div className="lightbox-content"><button className="lightbox-close" onClick={() => setActive(null)} aria-label="Close photo viewer" autoFocus><FiX /></button><img src={photo.src} alt={photo.alt} /><div className="lightbox-footer"><div><p>{photo.title}</p><span>{active + 1} / {visible.length} · {photo.category}</span></div><div><button onClick={() => move(-1)} aria-label="Previous photo"><FiArrowLeft /></button><button onClick={() => move(1)} aria-label="Next photo"><FiArrowRight /></button></div></div></div>}
    </dialog>
  </section>;
}
