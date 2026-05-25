import { motion } from "framer-motion";
import { HiStar } from "react-icons/hi";
import { testimonials } from "../../data/products";

/**
 * Customer testimonials with animated review cards
 */
export default function Testimonials() {
  return (
    <section className="max-w-7xl mx-auto px-4 py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-12"
      >
        <h2 className="font-display text-3xl md:text-4xl font-bold text-white">
          Loved by <span className="gradient-text">Thousands</span>
        </h2>
        <p className="text-zinc-500 mt-2">Real reviews from real customers</p>
      </motion.div>

      <div className="grid md:grid-cols-2 gap-6">
        {testimonials.map((item, i) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            whileHover={{ y: -4 }}
            className="glass rounded-2xl p-6 hover:border-purple-500/20 transition-all"
          >
            <div className="flex gap-1 mb-4">
              {Array.from({ length: item.rating }).map((_, j) => (
                <HiStar key={j} className="w-4 h-4 text-amber-400" />
              ))}
            </div>
            <p className="text-zinc-300 text-sm leading-relaxed mb-6">
              &ldquo;{item.text}&rdquo;
            </p>
            <div className="flex items-center gap-3">
              <img
                src={item.avatar}
                alt={item.name}
                className="w-10 h-10 rounded-full object-cover"
              />
              <div>
                <p className="font-medium text-white text-sm">{item.name}</p>
                <p className="text-xs text-zinc-500">{item.role}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
