import { motion } from "framer-motion"
import { Hammer, Briefcase, Zap, Printer, Sprout, Flame, Truck, Users, Music } from "lucide-react"
import ServiceCard from "./ServiceCard"


// Placeholder images
import constructionImg from "../assets/services/construction.jpg"
import consultancyImg from "../assets/services/consultancy.jpg"
import solarImg from "../assets/services/solar.jpg"
import officeImg from "../assets/services/office.jpg"
import agricultureImg from "../assets/services/agriculture.jpg"
import oilGasImg from "../assets/services/oilgas.jpg"
import logisticsImg from "../assets/services/logistics.jpg"
import hrImg from "../assets/services/hr.jpg"
import entertainmentImg from "../assets/services/entertainment.jpg"


const services = [
{
title: "Construction Services",
desc: `We provide end-to-end construction and civil engineering solutions covering residential, commercial, and industrial projects. Our services include building construction, renovation, infrastructure development, and project management. Manavix ensures safety, innovation, quality, and timely delivery in every project handled.`,
icon: Hammer,
image: constructionImg,
},
{
title: "Consultancy Services",
desc: `Manavix offers consultancy and advisory services that cut across industries. Our team delivers expert guidance on business strategy, operations, risk management, sustainability, and capacity building, enabling organizations to achieve measurable growth and efficiency.`,
icon: Briefcase,
image: consultancyImg,
},
{
title: "Electrical and Solar Installations",
desc: `We provide professional electrical engineering services including wiring, maintenance, and power audits. In renewable energy, we deploy solar systems, backup power solutions, and energy efficiency strategies for homes, offices, and industries.`,
icon: Zap,
image: solarImg,
},
{
title: "Office Equipment Supply",
desc: `Manavix supplies durable and high-quality office equipment and accessories. Our product range includes IT hardware, office furniture, printers, copiers, and consumables, ensuring clients have reliable tools to operate effectively.`,
icon: Printer,
image: officeImg,
},
{
title: "Agriculture and Agro-Allied Services",
desc: `We engage in modern farming practices, agro-processing, and supply chain management. Our agro-allied services promote food security, empower farmers, and strengthen agricultural value chains while ensuring sustainability.`,
icon: Sprout,
image: agricultureImg,
},
{
title: "Oil & Gas",
desc: `Manavix plays an active role in the oil and gas sector by providing support services including procurement, logistics, and manpower supply. We also focus on energy efficiency, safety compliance, and sustainable practices within the sector.`,
icon: Flame,
image: oilGasImg,
},
{
title: "Logistics & Transportation",
desc: `We provide seamless logistics and transportation services covering haulage, fleet management, and distribution. Our solutions are designed to ensure efficiency, reliability, and safety in the movement of goods and people.`,
icon: Truck,
image: logisticsImg,
},
{
title: "Human Capital Solutions and Recruitment",
desc: `Our HR solutions include recruitment, outsourcing, training, payroll management, and performance management. We work with organizations to identify, develop, and retain top talent, ensuring optimal workforce productivity.`,
icon: Users,
image: hrImg,
},
{
title: "Entertainment and Hospitality",
desc: `Manavix is actively engaged in entertainment and hospitality, covering event management, media production, tourism, and talent promotion. We create memorable experiences by blending creativity, professionalism, and customer satisfaction.`,
icon: Music,
image: entertainmentImg,
},
]


export default function Services() {
return (
<section id="services" className="w-full bg-gray-50 py-20">
<div className="max-w-[1440px] mx-auto px-6">
<h3 className="text-3xl font-bold text-manavix-500">Our Services</h3>
<p className="mt-2 text-gray-700">
Below are the core services we provide, as detailed in our company profile.
</p>


<motion.div
className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3"
initial="hidden"
whileInView="show"
viewport={{ once: true }}
>
{services.map((s, i) => (
<ServiceCard key={i} title={s.title} desc={s.desc} icon={s.icon} image={s.image} />
))}
</motion.div>
</div>
</section>
)
}