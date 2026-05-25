import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { HiArrowRight, HiPlay } from "react-icons/hi";
import LazyProductModel3D from "../three/LazyProductModel3D";
import { products } from "../../data/products";

const floatingCards = products.filter((p) => p.featured).slice(0, 3);

/**
 * Full-screen hero with 3D model, particles, and floating product cards
 */
export default function Hero() {
  return (
    <section className="relative min-h-[calc(100dvh-5.5rem)] sm:min-h-screen flex items-center overflow-hidden">
      {/* Background gradients */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 -left-32 w-96 h-96 bg-purple-500/20 rounded-full blur-[128px]" />
        <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-pink-500/20 rounded-full blur-[128px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-amber-500/5 rounded-full blur-[128px]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16 lg:py-20 grid lg:grid-cols-2 gap-8 lg:gap-12 items-center w-full">
        {/* Text content */}
        <div className="z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-2 glass rounded-full mb-6"
          >
            <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
            <span className="text-xs font-medium text-zinc-300">
              New Collection 2026 — Shop Now
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.1] mb-6"
          >
            <span className="text-white">Shop the</span>
            <br />
            <span className="gradient-text">Future</span>
            <br />
            <span className="text-white">in 3D</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="text-zinc-400 text-base sm:text-lg max-w-md mb-8 leading-relaxed"
          >
            Experience products like never before. Rotate, explore, and shop
            with immersive 3D previews powered by cutting-edge technology.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4"
          >
            <Link
              to="/shop"
              className="group w-full sm:w-auto justify-center px-6 sm:px-8 py-3.5 sm:py-4 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl font-semibold text-white flex items-center gap-2 hover:shadow-xl hover:shadow-purple-500/25 transition-all"
            >
              Explore Collection
              <HiArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <button className="w-full sm:w-auto justify-center px-6 sm:px-8 py-3.5 sm:py-4 glass rounded-2xl font-semibold text-white flex items-center gap-2 hover:bg-white/10 transition-all">
              <HiPlay className="w-5 h-5" />
              Watch Demo
            </button>
          </motion.div>

          {/* Stats mini */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="flex flex-wrap gap-6 sm:gap-8 mt-10 sm:mt-12"
          >
            {[
              { value: "50K+", label: "Customers" },
              { value: "10K+", label: "Products" },
              { value: "99%", label: "Satisfaction" },
            ].map((stat) => (
              <div key={stat.label} className="min-w-[4.5rem]">
                <p className="text-xl sm:text-2xl font-bold gradient-text">{stat.value}</p>
                <p className="text-xs text-zinc-500">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </div>

        {/* 3D Model */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="relative h-[280px] sm:h-[360px] md:h-[500px] lg:h-[600px]"
        >
          <div className="absolute inset-0 rounded-3xl overflow-hidden">
            <LazyProductModel3D
              type="shoe"
              color="#ef4444"
              showParticles
              className="h-full"
            />
          </div>

          {/* Floating product cards */}
          {floatingCards.map((card, i) => (
            <motion.div
              key={card.id}
              initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
              animate={{ opacity: 1, x: 0, y: [0, -8, 0] }}
              transition={{
                opacity: { delay: 1 + i * 0.2 },
                x: { delay: 1 + i * 0.2 },
                y: { duration: 3 + i, repeat: Infinity, ease: "easeInOut" },
              }}
              className={`absolute glass-strong rounded-xl p-3 flex items-center gap-3 w-40 sm:w-48 hidden md:flex ${
                i === 0
                  ? "top-8 -left-4 lg:-left-12"
                  : i === 1
                  ? "bottom-24 -right-4 lg:-right-8"
                  : "bottom-8 left-8"
              }`}
            >
              <img
                src={card.image}
                alt={card.name}
                className="w-12 h-12 rounded-lg object-cover"
              />
              <div>
                <p className="text-xs font-medium text-white line-clamp-1">
                  {card.name}
                </p>
                <p className="text-xs text-purple-400 font-bold">
                  ${card.price}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
