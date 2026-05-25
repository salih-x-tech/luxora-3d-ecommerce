import { motion } from "framer-motion";
import LazyProductModel3D from "../three/LazyProductModel3D";

const showcases = [
  {
    type: "shoe",
    color: "#ef4444",
    title: "Footwear",
    subtitle: "Rotate & explore every angle",
  },
  {
    type: "headphones",
    color: "#1e293b",
    title: "Audio",
    subtitle: "Premium sound, premium design",
  },
  {
    type: "phone",
    color: "#27272a",
    title: "Technology",
    subtitle: "Next-gen devices in 3D",
  },
];

/**
 * 3D product showcase gallery section
 */
export default function Showcase3D() {
  return (
    <section className="max-w-7xl mx-auto px-4 py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-12"
      >
        <h2 className="font-display text-3xl md:text-4xl font-bold text-white">
          Interactive <span className="gradient-text">3D Showcases</span>
        </h2>
        <p className="text-zinc-500 mt-2">
          Drag to rotate • Move mouse for perspective
        </p>
      </motion.div>

      <div className="grid md:grid-cols-3 gap-6">
        {showcases.map((item, i) => (
          <motion.div
            key={item.type}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.15 }}
            className="glass rounded-2xl overflow-hidden group hover:border-purple-500/30 transition-all"
          >
            <div className="h-64 md:h-72">
              <LazyProductModel3D
                type={item.type}
                color={item.color}
                autoRotate
              />
            </div>
            <div className="p-5 text-center border-t border-white/5">
              <h3 className="font-display text-lg font-bold text-white">
                {item.title}
              </h3>
              <p className="text-sm text-zinc-500">{item.subtitle}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
