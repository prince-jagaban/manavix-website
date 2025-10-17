import { motion } from "framer-motion"

// Import team images from src/assets/team
import directorOpsImg from "../assets/team/director-ops.jpg"
import directorTechImg from "../assets/team/director-tech.jpg"
import gmTechImg from "../assets/team/general-manager.jpg"

const team = [
  { name: "OLUMIDE OLUWOLE", role: "Director Operations", image: directorOpsImg },
  { name: "OGUNDARE IYADUNNI", role: "Director Technical", image: directorTechImg },
  { name: "NGENE CYPRAIN", role: "General Manager Technical", image: gmTechImg },
]

export default function Team() {
  return (
    <section id="team" className="w-full bg-white py-20 scroll-mt-16">
      <div className="max-w-[1200px] mx-auto px-6 text-center">
        
        {/* Section Heading */}
        <motion.h2
          className="text-4xl font-bold text-manavix-500"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Our Leadership Team
        </motion.h2>
        <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
          Meet the core leadership team driving Manavix Multiventure Nigeria Limited forward.
        </p>

        {/* Team Grid */}
        <div className="mt-12 grid gap-8 sm:grid-cols-2 md:grid-cols-3">
          {team.map((member, i) => (
            <motion.div
              key={i}
              className="bg-gray-50 rounded-xl shadow hover:shadow-lg p-6 flex flex-col items-center"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.2 }}
            >
              {/* Image */}
              <div className="w-28 h-28 rounded-full bg-gray-200 overflow-hidden mb-4">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-lg font-semibold text-gray-800">{member.name}</h3>
              <p className="text-sm text-manavix-500 font-medium">{member.role}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
