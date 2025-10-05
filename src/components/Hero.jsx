import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"

// Import service images
import constructionImg from "../assets/services/construction.jpg"
import consultancyImg from "../assets/services/consultancy.jpg"
import solarImg from "../assets/services/solar.jpg"
import officeImg from "../assets/services/office.jpg"
import agricultureImg from "../assets/services/agriculture.jpg"
import oilGasImg from "../assets/services/oilgas.jpg"
import logisticsImg from "../assets/services/logistics.jpg"
import hrImg from "../assets/services/hr.jpg"
import entertainmentImg from "../assets/services/entertainment.jpg"

const images = [
  constructionImg,
  consultancyImg,
  solarImg,
  officeImg,
  agricultureImg,
  oilGasImg,
  logisticsImg,
  hrImg,
  entertainmentImg,
]

export default function Hero() {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length)
    }, 5000) // change every 5s
    return () => clearInterval(interval)
  }, [])

  return (
    <section
      id="hero"
      className="relative w-full h-screen flex items-center justify-center text-white overflow-hidden"
    >
      {/* Background Slideshow */}
      <div className="absolute inset-0">
        <AnimatePresence>
          <motion.img
            key={index}
            src={images[index]}
            alt="Manavix Background"
            className="absolute inset-0 w-full h-full object-cover"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5 }}
          />
        </AnimatePresence>
        {/* Dark Overlay for readability */}
        <div className="absolute inset-0 bg-black/50" />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 max-w-4xl text-center px-6">
        <motion.h1
          className="text-5xl md:text-6xl font-extrabold tracking-tight"
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          MANAVIX MULTIVENTURE NIGERIA LIMITED
        </motion.h1>

        <motion.p
          className="mt-6 text-lg md:text-xl text-gray-100 leading-relaxed"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          Delivering innovative, sustainable, and reliable solutions across industries —
          Construction, Consultancy, Energy, Agriculture, Logistics, HR, and more.
        </motion.p>

        <motion.div
          className="mt-10 flex flex-col sm:flex-row gap-4 justify-center"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <a
            href="#services"
            className="px-6 py-3 bg-white text-orange-600 font-semibold rounded-lg shadow hover:bg-orange-100 transition"
          >
            Explore Services
          </a>
          <a
            href="#contact"
            className="px-6 py-3 bg-orange-600 text-white font-semibold rounded-lg shadow hover:bg-orange-700 transition"
          >
            Contact Us
          </a>
        </motion.div>
      </div>
    </section>
  )
}
