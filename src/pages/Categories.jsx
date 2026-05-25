import { motion } from "framer-motion";
import CategoryCard from "../components/ui/CategoryCard";
import ProductCard from "../components/ui/ProductCard";
import { categories, products } from "../data/products";

/**
 * Categories browsing page
 */
export default function Categories() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-16"
      >
        <h1 className="font-display text-4xl md:text-5xl font-bold text-white mb-3">
          Browse <span className="gradient-text">Categories</span>
        </h1>
        <p className="text-zinc-500 max-w-md mx-auto">
          Explore our curated collections across footwear, audio, technology, and fashion.
        </p>
      </motion.div>

      <div className="grid sm:grid-cols-2 gap-6 mb-20">
        {categories.map((cat, i) => (
          <CategoryCard key={cat.id} category={cat} index={i} />
        ))}
      </div>

      <h2 className="font-display text-2xl font-bold text-white mb-8">
        All <span className="gradient-text">Products</span>
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {products.map((product, i) => (
          <ProductCard key={product.id} product={product} index={i} />
        ))}
      </div>
    </div>
  );
}
