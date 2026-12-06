import { FiArrowUpRight } from "react-icons/fi";
import logoWhite from "../assets/logo/logo-white.png";
export default function Footer() {
  return <footer className="site-footer"><div className="section-container"><div className="footer-top"><div><img src={logoWhite} alt="ThePlatter.in" width="190" height="64" /><p>Everything on one plate.</p></div><a href="mailto:keshavarora@theplatter.in">Good things start<br />with a conversation. <FiArrowUpRight /></a></div><div className="footer-bottom"><span>© {new Date().getFullYear()} ThePlatter.in</span><div><a href="/#services">Expertise</a><a href="/#projects">Our thinking</a><a href="/#gallery">Gallery</a><a href="/#about">About</a><a href="#">Back to top ↑</a></div><span>KARNAL, INDIA · THINKING BEYOND BORDERS</span></div></div></footer>;
}

