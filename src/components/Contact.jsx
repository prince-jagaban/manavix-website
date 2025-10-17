import { useState } from "react"
import { motion } from "framer-motion"
import { Phone, Mail, MapPin, MessageCircle } from "lucide-react"

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" })

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const phoneNumber = "2347030105373" 
    const text = `Hello, my name is ${formData.name}. My email is ${formData.email}. Message: ${formData.message}`
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(text)}`
    window.open(whatsappUrl, "_blank")
  }

  return (
    <section id="contact" className="w-full bg-gray-50 py-20 scroll-mt-16">
      <div className="max-w-[1200px] mx-auto px-6">
        
        {/* Heading */}
        <motion.h2
          className="text-4xl font-bold text-center text-manavix-500"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Get in Touch
        </motion.h2>
        <p className="mt-4 text-center text-gray-600 max-w-2xl mx-auto">
          Reach us directly via WhatsApp or visit our office at Asokoro, Abuja.
        </p>

        {/* Content Grid */}
        <div className="mt-12 grid md:grid-cols-2 gap-10">
          
          {/* Contact Info + Map */}
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center gap-4">
              <Phone className="text-manavix-500" />
              <p className="text-gray-700">+234 800 123 4567</p>
            </div>
            <div className="flex items-center gap-4">
              <Mail className="text-manavix-500" />
              <p className="text-gray-700">imanavix@mail.com</p>
            </div>
            <div className="flex items-center gap-4">
              <MapPin className="text-manavix-500" />
              <p className="text-gray-700">12, Linda Chalker Crescent, Asokoro, Abuja</p>
            </div>

            {/* Google Maps Embed */}
            <div className="mt-6 w-full h-64 rounded-lg overflow-hidden shadow">
              <iframe
                title="Manavix Office Location"
                src="https://www.google.com/maps?q=12+Linda+Chalker+Crescent,+Asokoro,+Abuja&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>

            {/* WhatsApp Quick Button */}
            <a
              href="https://wa.me/2347030105373"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 mt-4 bg-orange-500 text-white px-4 py-2 rounded-lg shadow hover:bg-orange-600 transition"
            >
              <MessageCircle /> Chat on WhatsApp
            </a>
          </motion.div>

          {/* Contact Form */}
          <motion.form
            onSubmit={handleSubmit}
            className="bg-white shadow-lg rounded-xl p-6 space-y-4"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div>
              <label className="block text-sm font-medium text-gray-700">Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Your Name"
                className="mt-1 w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-manavix-500 focus:outline-none"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Email (optional)</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="you@example.com"
                className="mt-1 w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-manavix-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Message</label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows="4"
                placeholder="Your Message..."
                className="mt-1 w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-manavix-500 focus:outline-none"
                required
              />
            </div>
            <button
              type="submit"
              className="w-full bg-orange-500 text-white font-semibold py-2 rounded-lg hover:bg-orange-600 transition"
            >
              Send via WhatsApp
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  )
}
