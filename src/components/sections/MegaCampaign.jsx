import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { HiSun, HiArrowRight } from "react-icons/hi";

const campaigns = [
  {
    title: "Summer Sale",
    discount: "70% OFF",
    subtitle: "Beat the heat with cool deals",
    gradient: "from-amber-500/30 to-orange-500/30",
    accent: "text-amber-400",
  },
  {
    title: "Tech Week",
    discount: "50% OFF",
    subtitle: "Latest gadgets at half price",
    gradient: "from-cyan-500/30 to-blue-500/30",
    accent: "text-cyan-400",
  },
  {
    title: "Audio Fest",
    discount: "40% OFF",
    subtitle: "Premium sound, premium savings",
    gradient: "from-purple-500/30 to-pink-500/30",
    accent: "text-purple-400",
  },
];

/**
 * Mega campaign section with interactive promotional cards
 */
export default function MegaCampaign() {
  return (
    <section className="max-w-7xl mx-auto px-4 py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-12"
      >
        <div className="inline-flex items-center gap-2 mb-4">
          <HiSun className="w-5 h-5 text-amber-400" />
          <span className="text-sm font-medium text-amber-400 uppercase tracking-wider">
            Mega Campaign
          </span>
        </div>
        <h2 className="font-display text-2xl sm:text-3xl md:text-5xl font-bold text-white px-2">
          Summer Sale <span className="gradient-text">70% OFF</span>
        </h2>
      </motion.div>

      <div className="grid md:grid-cols-3 gap-6">
        {campaigns.map((campaign, i) => (
          <motion.div
            key={campaign.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.15 }}
            whileHover={{ y: -8, scale: 1.02 }}
            className="group"
          >
            <Link
              to="/shop"
              className={`block relative rounded-2xl overflow-hidden p-8 bg-gradient-to-br ${campaign.gradient} glass border border-white/5 hover:border-purple-500/30 transition-all duration-500`}
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2 group-hover:scale-150 transition-transform duration-700" />
              <p className={`text-xs font-bold uppercase tracking-wider ${campaign.accent} mb-2`}>
                Limited Offer
              </p>
              <h3 className="font-display text-2xl font-bold text-white mb-1">
                {campaign.title}
              </h3>
              <p className={`text-3xl font-black ${campaign.accent} mb-2`}>
                {campaign.discount}
              </p>
              <p className="text-sm text-zinc-400 mb-6">{campaign.subtitle}</p>
              <span className="inline-flex items-center gap-1 text-sm font-medium text-white group-hover:gap-2 transition-all">
                Shop Now <HiArrowRight className="w-4 h-4" />
              </span>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
