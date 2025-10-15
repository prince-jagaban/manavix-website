import { motion } from "framer-motion"

export default function About() {
  return (
    <section id="about" className="w-full bg-gray-50 py-20">
      <div className="max-w-[1000px] mx-auto px-6">
        
        {/* Heading */}
        <motion.h2
          className="text-4xl font-bold text-center text-manavix-500"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Company Overview
        </motion.h2>

        {/* Overview */}
        <motion.p
          className="mt-6 text-lg text-gray-700 leading-relaxed text-justify"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          MANAVIX MULTIVENTURE NIGERIA LIMITED is a leading provider of comprehensive contracting
          services in the fields of construction, cleaning and waste management, traffing and
          capacity building, electrical and solar installations, solar-powered boreholes, office
          equipment supply etc.
        </motion.p>

        <motion.p
          className="mt-4 text-lg text-gray-700 leading-relaxed text-justify"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          MANAVIX MULTIVENTURE NIGERIA LIMITED is a renowned provider of expert consultancy services,
          offering tailored solutions across various industries. Our consultancy services are designed
          to empower clients with the knowledge, strategies, and support they need to achieve their
          project goals efficiently and effectively. With a team of highly skilled professionals and a
          wealth of experience, we deliver innovative and sustainable solutions that drive success.
        </motion.p>

        {/* Vision */}
        <motion.div
          className="mt-10"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h3 className="text-2xl font-semibold text-manavix-500">Vision Statement</h3>
          <p className="mt-3 text-lg text-gray-700 leading-relaxed">
            To become the foremost provider of innovative and sustainable consultancy solutions,
            empowering organizations and individuals through excellence in training, capacity building,
            cleaning, waste management, construction, electrical and solar installations, and
            comprehensive office equipment supply.
          </p>
        </motion.div>

        {/* Mission */}
        <motion.div
          className="mt-10"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h3 className="text-2xl font-semibold text-manavix-500">Mission Statement</h3>
          <ul className="mt-4 list-disc ml-6 space-y-3 text-lg text-gray-700 leading-relaxed">
            <li>Empower Growth and Development: Deliver tailored training and capacity building programs that enhance the skills and knowledge of our clients.</li>
            <li>Promote Sustainable Practices: Provide expert consultancy in cleaning and waste management, promoting environmentally responsible and sustainable practices that minimize environmental impact.</li>
            <li>Drive Innovation in Construction: Lead in the provision of high-quality construction services, ensuring projects are completed with precision, safety, and adherence to industry standards.</li>
            <li>Renewable Energy Solutions: Offer comprehensive electrical and solar installation services, including solar-powered boreholes, to support the adoption of renewable energy and reduce carbon footprints.</li>
            <li>Enhance Workplace Productivity: Supply top-tier office equipment, including computers, laptops, and furniture, to create efficient and productive work environments for our clients.</li>
            <li>Provide Expert Consultancy: Deliver expert project management, cost estimation, and sustainable building consultancy services, helping clients achieve their goals with confidence and efficiency.</li>
            <li>Commit to Excellence and Integrity: Uphold the highest standards of professionalism, integrity, and customer satisfaction in all our services, building lasting relationships based on trust and reliability.</li>
          </ul>
        </motion.div>
        {/* Download Button */}
        <motion.div
          className="mt-12 flex justify-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <a
            href="/manavix-company-profile.pdf"
            download
            className="px-8 py-3 bg-orange-600 text-white font-semibold rounded-lg shadow hover:bg-orange-700 transition"
          >
            Download Company Profile
          </a>
        </motion.div>  
      </div>
    </section>
  )
}
