import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { HiArrowRight } from "react-icons/hi";

/**
 * Category showcase card with image and hover animation
 */
export default function CategoryCard({ category, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
    >
      <Link
        to={`/shop?category=${category.id}`}
        className="group block relative rounded-2xl overflow-hidden aspect-[4/3]"
      >
        <img
          src={category.image}
          alt={category.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
        />
        <div className={`absolute inset-0 bg-gradient-to-t ${category.color} via-black/40 to-black/70`} />
        <div className="absolute inset-0 p-6 flex flex-col justify-end">
          <span className="text-xs text-zinc-300 mb-1">{category.count} Products</span>
          <h3 className="font-display text-2xl font-bold text-white mb-1">
            {category.name}
          </h3>
          <p className="text-sm text-zinc-300 mb-3">{category.description}</p>
          <motion.span
            className="inline-flex items-center gap-1 text-sm font-medium text-purple-400 group-hover:gap-2 transition-all"
          >
            Explore <HiArrowRight className="w-4 h-4" />
          </motion.span>
        </div>
      </Link>
    </motion.div>
  );
}
