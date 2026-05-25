import { motion } from "framer-motion";
import { HiCheck, HiStar } from "react-icons/hi";

const plans = [
  {
    name: "Free",
    price: "$0",
    features: ["Standard shipping", "Basic support", "Wishlist access"],
    highlight: false,
  },
  {
    name: "Premium",
    price: "$9.99/mo",
    features: [
      "Free express shipping",
      "Early access to sales",
      "AI recommendations",
      "Exclusive 3D previews",
      "Priority support",
    ],
    highlight: true,
  },
  {
    name: "Elite",
    price: "$19.99/mo",
    features: [
      "Everything in Premium",
      "Personal shopping assistant",
      "VIP event access",
      "Free returns always",
      "Birthday rewards",
    ],
    highlight: false,
  },
];

/**
 * Premium membership advertisement with benefits comparison
 */
export default function PremiumMembership() {
  return (
    <section className="max-w-7xl mx-auto px-4 py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-12"
      >
        <div className="inline-flex items-center gap-2 px-3 py-1.5 glass rounded-full mb-4">
          <HiStar className="w-4 h-4 text-amber-400" />
          <span className="text-xs font-medium text-amber-400">Exclusive Membership</span>
        </div>
        <h2 className="font-display text-3xl md:text-4xl font-bold text-white">
          Unlock <span className="gradient-text">Premium</span> Benefits
        </h2>
        <p className="text-zinc-500 mt-2 max-w-md mx-auto">
          Join thousands of members enjoying exclusive perks and VIP shopping experiences.
        </p>
      </motion.div>

      <div className="grid md:grid-cols-3 gap-6">
        {plans.map((plan, i) => (
          <motion.div
            key={plan.name}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className={`rounded-2xl p-6 ${
              plan.highlight
                ? "gradient-border glass-strong relative"
                : "glass"
            }`}
          >
            {plan.highlight && (
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full text-[10px] font-bold uppercase">
                Most Popular
              </span>
            )}
            <h3 className="font-display text-xl font-bold text-white mb-1">
              {plan.name}
            </h3>
            <p className="text-3xl font-bold gradient-text mb-6">{plan.price}</p>
            <ul className="space-y-3 mb-8">
              {plan.features.map((feature) => (
                <li key={feature} className="flex items-center gap-2 text-sm text-zinc-400">
                  <HiCheck className="w-4 h-4 text-green-400 shrink-0" />
                  {feature}
                </li>
              ))}
            </ul>
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className={`w-full py-3 rounded-xl font-semibold text-sm transition-all ${
                plan.highlight
                  ? "bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:shadow-lg hover:shadow-purple-500/25"
                  : "glass text-white hover:bg-white/10"
              }`}
            >
              {plan.highlight ? "Upgrade Now" : "Get Started"}
            </motion.button>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
