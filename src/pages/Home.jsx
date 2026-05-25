import Hero from "../components/sections/Hero";
import FlashSale from "../components/sections/FlashSale";
import AIPersonalizedDeals from "../components/sections/AIPersonalizedDeals";
import MegaCampaign from "../components/sections/MegaCampaign";
import Showcase3D from "../components/sections/Showcase3D";
import PremiumMembership from "../components/sections/PremiumMembership";
import Statistics from "../components/sections/Statistics";
import Testimonials from "../components/sections/Testimonials";
import Newsletter from "../components/sections/Newsletter";
import CategoryCard from "../components/ui/CategoryCard";
import ProductCard from "../components/ui/ProductCard";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { HiArrowRight } from "react-icons/hi";
import { categories, products } from "../data/products";

/**
 * Home page — hero, ads, 3D showcases, featured products
 */
export default function Home() {
  const featured = products.slice(0, 4);

  return (
    <>
      <Hero />
      <FlashSale />
      <AIPersonalizedDeals />

      {/* Categories preview */}
      <section className="max-w-7xl mx-auto px-4 py-20">
        <div className="flex items-end justify-between mb-10">
          <div>
            <h2 className="font-display text-3xl font-bold text-white">
              Shop by <span className="gradient-text">Category</span>
            </h2>
            <p className="text-zinc-500 mt-1">Find exactly what you&apos;re looking for</p>
          </div>
          <Link
            to="/categories"
            className="hidden sm:flex items-center gap-1 text-sm text-purple-400 hover:gap-2 transition-all"
          >
            View All <HiArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((cat, i) => (
            <CategoryCard key={cat.id} category={cat} index={i} />
          ))}
        </div>
      </section>

      <Showcase3D />
      <MegaCampaign />

      {/* Trending products */}
      <section className="max-w-7xl mx-auto px-4 py-20">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-display text-3xl font-bold text-white mb-10 text-center"
        >
          Trending <span className="gradient-text">Now</span>
        </motion.h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featured.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>
      </section>

      <Statistics />
      <PremiumMembership />
      <Testimonials />
      <Newsletter />
    </>
  );
}
