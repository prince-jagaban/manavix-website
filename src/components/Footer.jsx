import { Facebook, Instagram, Linkedin, Twitter, Mail, Phone, MapPin } from "lucide-react"
import logo from "../assets/logo.png"

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-[1200px] mx-auto px-6 py-12 grid md:grid-cols-4 gap-10">
        
        {/* Logo + About */}
        <div>
          <div className="flex items-center gap-2">
            <img src={logo} alt="Manavix Logo" className="h-10 w-auto" />
          
          </div>
          <p className="mt-4 text-sm text-gray-400">
            Delivering innovative, sustainable, and reliable solutions across construction,
            consultancy, energy, agriculture, logistics, and more.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold text-white">Quick Links</h3>
          <ul className="mt-4 space-y-2">
            <li><a href="#about" className="hover:text-manavix-500 transition">About</a></li>
            <li><a href="#services" className="hover:text-manavix-500 transition">Services</a></li>
            <li><a href="#team" className="hover:text-manavix-500 transition">Team</a></li>
            <li><a href="#contact" className="hover:text-manavix-500 transition">Contact</a></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-lg font-semibold text-white">Contact</h3>
          <ul className="mt-4 space-y-3">
            <li className="flex items-center gap-3">
              <MapPin size={18} className="text-manavix-500" />
              <span>12, Linda Chalker Crescent, Asokoro, Abuja</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone size={18} className="text-manavix-500" />
              <span>+234 703 010 5373</span>
            </li>
            <li className="flex items-center gap-3">
              <Mail size={18} className="text-manavix-500" />
              <span>admin@manavix.com</span>
            </li>
          </ul>
        </div>

        {/* Socials */}
        <div>
          <h3 className="text-lg font-semibold text-white">Follow Us</h3>
          <div className="mt-4 flex gap-4">
            <a href="#" className="hover:text-manavix-500 transition"><Facebook /></a>
            <a href="#" className="hover:text-manavix-500 transition"><Instagram /></a>
            <a href="#" className="hover:text-manavix-500 transition"><Linkedin /></a>
            <a href="#" className="hover:text-manavix-500 transition"><Twitter /></a>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-700 text-center py-4 text-sm text-gray-400">
        © {new Date().getFullYear()} Manavix Multiventure Nigeria Limited. All Rights Reserved. <br />
        Developed by{" "}
        <a
        href="https://github.com/prince-jagaban"
        target="_blank"
        rel="noopoener noreferrer"
        className="text-orange-500 hover-[#017a50] font-medium transition-colors" 
        >
          Usman Habib
        </a>

      </div>
    </footer>
  )
}
