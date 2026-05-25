import { motion } from "framer-motion";
import { HiLightningBolt, HiGlobe, HiShieldCheck, HiCube } from "react-icons/hi";
import Statistics from "../components/sections/Statistics";

const values = [
  {
    icon: HiCube,
    title: "3D Innovation",
    desc: "Every product comes alive with interactive 3D previews powered by WebGL technology.",
  },
  {
    icon: HiLightningBolt,
    title: "Lightning Fast",
    desc: "Optimized performance ensures smooth shopping even on mobile devices.",
  },
  {
    icon: HiGlobe,
    title: "Global Reach",
    desc: "Serving customers in 50+ countries with localized experiences and fast shipping.",
  },
  {
    icon: HiShieldCheck,
    title: "Trusted Quality",
    desc: "99% customer satisfaction with premium brands and authentic products guaranteed.",
  },
];

/**
 * About Us page
 */
export default function About() {
  return (
    <div>
      {/* Hero */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16 text-center">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="font-display text-3xl sm:text-4xl md:text-6xl font-bold text-white mb-6">
            Redefining <span className="gradient-text">E-Commerce</span>
          </h1>
          <p className="text-zinc-400 text-lg max-w-2xl mx-auto leading-relaxed">
            LUXORA was founded with a simple mission: make online shopping as immersive
            as walking into a flagship store. We combine cutting-edge 3D technology with
            AI-powered personalization to deliver an unmatched shopping experience.
          </p>
        </motion.div>
      </section>

      <Statistics />

      {/* Values */}
      <section className="max-w-7xl mx-auto px-4 py-20">
        <h2 className="font-display text-3xl font-bold text-white text-center mb-12">
          Our <span className="gradient-text">Values</span>
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass rounded-2xl p-6 text-center hover:border-purple-500/20 transition-all"
            >
              <item.icon className="w-10 h-10 text-purple-400 mx-auto mb-4" />
              <h3 className="font-semibold text-white mb-2">{item.title}</h3>
              <p className="text-sm text-zinc-500">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Team placeholder */}
      <section className="max-w-7xl mx-auto px-4 py-20 text-center">
        <h2 className="font-display text-3xl font-bold text-white mb-4">
          Built with <span className="gradient-text">Passion</span>
        </h2>
        <p className="text-zinc-500 max-w-lg mx-auto">
          This project showcases modern web development skills including React, Three.js,
          Framer Motion, and premium UI/UX design — perfect for portfolio and professional showcases.
        </p>
      </section>
    </div>
  );
}
