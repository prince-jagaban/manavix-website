import { useState } from "react"
import { motion } from "framer-motion"
import { Menu, X } from "lucide-react"
import logo from "../assets/logo.png"

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  const toggleMenu = () => setIsOpen(!isOpen)

  return (
    <motion.nav
      className="fixed top-0 left-0 w-full bg-white shadow z-50"
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <div className="max-w-[1440px] mx-auto px-6 flex justify-between items-center h-16">
        
        {/* Logo*/}
        <a href="" className="flex items-center gap-2">
          <img src={logo} alt="Manavix Logo" className="h-10 w-auto" />
        </a>

        {/* Desktop Nav Links */}
        <ul className="hidden md:flex space-x-6 text-gray-700 font-medium">
          <li><a href="#about" className="hover:text-manavix-500">About</a></li>
          <li><a href="#services" className="hover:text-manavix-500">Services</a></li>
          <li><a href="#team" className="hover:text-manavix-500">Team</a></li>
          <li><a href="#contact" className="hover:text-manavix-500">Contact</a></li>
        </ul>

        {/* Mobile Menu Button */}
        <button
          onClick={toggleMenu}
          className="md:hidden text-gray-700 hover:text-manavix-500 focus:outline-none"
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Nav Links */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="md:hidden bg-white shadow-inner px-6 py-4 space-y-3"
        >
          <a href="#about" className="block text-gray-700 hover:text-manavix-500">About</a>
          <a href="#services" className="block text-gray-700 hover:text-manavix-500">Services</a>
          <a href="#team" className="block text-gray-700 hover:text-manavix-500">Team</a>
          <a href="#contact" className="block text-gray-700 hover:text-manavix-500">Contact</a>
        </motion.div>
      )}
    </motion.nav>
  )
}
