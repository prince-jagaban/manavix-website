import { motion } from "framer-motion"

export default function Projects() {
  return (
    <section id="projects" className="w-full bg-white py-20">
      <div className="max-w-[1440px] mx-auto px-6">
        <h3 className="text-3xl font-bold text-manavix-500">Projects & Portfolio</h3>
        <p className="mt-2 text-gray-700">A selection of our completed and ongoing projects.</p>

        <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((num) => (
            <motion.div
              key={num}
              className="rounded-lg overflow-hidden shadow-lg bg-white"
              whileHover={{ y: -6 }}
            >
              <div className="w-full h-48 bg-gray-200 flex items-center justify-center">
                <p className="text-gray-500">Project {num} Image</p>
              </div>
              <div className="p-4">
                <h4 className="font-semibold text-lg">Project {num}</h4>
                <p className="text-sm text-gray-600 mt-2">Brief description here.</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
