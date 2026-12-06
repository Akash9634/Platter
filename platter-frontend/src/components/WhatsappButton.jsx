import { FaWhatsapp } from "react-icons/fa";
export default function WhatsappButton() {
  return <a href="https://wa.me/918988557555" target="_blank" rel="noopener noreferrer" aria-label="Chat with The Platter on WhatsApp" className="fixed bottom-8 right-8 bg-green-700 p-4 rounded-full shadow-lg hover:scale-110 transition z-50"><FaWhatsapp size={26} color="white" /></a>;
}
