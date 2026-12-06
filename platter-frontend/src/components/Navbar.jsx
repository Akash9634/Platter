import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { FiArrowUpRight, FiMenu, FiX } from "react-icons/fi";
import logoBlack from "../assets/logo/logo-black.png";
export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => {
    if (!open) return;
    const close = event => { if (event.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [open]);
  const anchor = id => pathname === "/" || pathname === "/ui1" ? `#${id}` : `/#${id}`;
  return <header className="site-header"><Link className="brand" to="/" aria-label="The Platter home" onClick={() => setOpen(false)}><img src={logoBlack} alt="ThePlatter.in" width="169" height="57" /></Link><nav id="main-navigation" aria-label="Main navigation" className={`main-navigation ${open ? "is-open" : ""}`}>{[["Expertise", "services"], ["Our thinking", "projects"], ["Gallery", "gallery"], ["About", "about"]].map(([label, id]) => <a key={id} href={anchor(id)} onClick={() => setOpen(false)}>{label}</a>)}<a className="mobile-contact" href={anchor("contact")} onClick={() => setOpen(false)}>Start a conversation <FiArrowUpRight /></a></nav><a className="header-cta" href={anchor("contact")}>Let’s talk <FiArrowUpRight /></a><button className="menu-toggle" aria-label={open ? "Close navigation" : "Open navigation"} aria-expanded={open} aria-controls="main-navigation" onClick={() => setOpen(!open)}>{open ? <FiX /> : <FiMenu />}</button></header>;
}

