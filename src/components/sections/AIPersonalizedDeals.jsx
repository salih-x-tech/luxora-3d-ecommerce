import { motion } from "framer-motion";
import { HiSparkles } from "react-icons/hi";
import ProductCard from "../ui/ProductCard";
import { products } from "../../data/products";

const recommended = products.filter((p) => p.featured);

/**
 * AI-powered personalized product recommendations section
 */
export default function AIPersonalizedDeals() {
  return (
    <section className="max-w-7xl mx-auto px-4 py-20">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
        <div>
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3 py-1.5 glass rounded-full mb-4"
          >
            <HiSparkles className="w-4 h-4 text-purple-400" />
            <span className="text-xs font-medium text-purple-400">
              AI Personalized
            </span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display text-3xl md:text-4xl font-bold text-white"
          >
            Picked <span className="gradient-text">Just for You</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-zinc-500 mt-2 max-w-lg"
          >
            Our AI analyzes your browsing patterns to recommend products you&apos;ll love.
          </motion.p>
        </div>

        {/* Smart recommendation insight card */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="glass rounded-2xl p-4 max-w-xs"
        >
          <div className="flex items-center gap-3 mb-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
              <HiSparkles className="w-4 h-4 text-white" />
            </div>
            <div>
              <p className="text-xs font-medium text-white">Smart Match</p>
              <p className="text-[10px] text-zinc-500">98% accuracy rate</p>
            </div>
          </div>
          <div className="h-1.5 bg-zinc-800 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-full"
              initial={{ width: 0 }}
              whileInView={{ width: "98%" }}
              viewport={{ once: true }}
              transition={{ duration: 1.5, delay: 0.3 }}
            />
          </div>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {recommended.map((product, i) => (
          <ProductCard key={product.id} product={product} index={i} />
        ))}
      </div>
    </section>
  );
}
