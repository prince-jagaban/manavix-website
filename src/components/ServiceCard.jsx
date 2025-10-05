import { motion } from "framer-motion"


export default function ServiceCard({ title, desc, icon: Icon, image }) {
return (
<motion.div
whileHover={{ y: -6 }}
className="p-6 rounded-xl bg-white shadow hover:shadow-lg transition-shadow flex flex-col"
>
{/* Image */}
{image && (
<div className="w-full h-40 mb-4 overflow-hidden rounded-md">
<img src={image} alt={title} className="w-full h-full object-cover" />
</div>
)}


{/* Title + Icon */}
<div className="flex items-center gap-3">
{Icon && <Icon className="w-8 h-8 text-manavix-500" />}
<h4 className="font-semibold text-lg text-manavix-500">{title}</h4>
</div>


{/* Description */}
<p className="mt-3 text-sm text-gray-600 leading-relaxed whitespace-pre-line">{desc}</p>
</motion.div>
)
}