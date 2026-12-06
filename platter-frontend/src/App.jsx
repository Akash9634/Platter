import { BrowserRouter, Routes, Route } from "react-router-dom";
import HomeMain from "./pages/HomeMain";
import HomeAlt from "./pages/HomeAlt";
import CaseStudy from "./pages/CaseStudy";
export default function App() {
  return <BrowserRouter><Routes><Route path="/" element={<HomeMain />} /><Route path="/ui1" element={<HomeMain />} /><Route path="/ui2" element={<HomeAlt />} /><Route path="/projects/:slug" element={<CaseStudy />} /><Route path="*" element={<CaseStudy />} /></Routes></BrowserRouter>;
}
