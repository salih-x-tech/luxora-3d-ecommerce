import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { HiX, HiOutlineShoppingBag, HiStar } from "react-icons/hi";
import { useStore } from "../../store/useStore";

/**
 * Quick view modal for product preview without leaving page
 */
export default function QuickViewModal() {
  const { quickViewProduct, setQuickViewProduct, addToCart, setCartOpen } =
    useStore();
  const product = quickViewProduct;

  return (
    <AnimatePresence>
      {product && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm z-[80]"
            onClick={() => setQuickViewProduct(null)}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="fixed inset-4 md:inset-auto md:left-1/2 md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2 md:w-full md:max-w-2xl glass-strong rounded-2xl z-[90] overflow-hidden"
          >
            <button
              onClick={() => setQuickViewProduct(null)}
              className="absolute top-4 right-4 z-10 p-2 rounded-xl glass hover:bg-white/10"
            >
              <HiX className="w-5 h-5" />
            </button>

            <div className="grid md:grid-cols-2">
              <div className="aspect-square bg-zinc-900">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6 flex flex-col justify-center">
                <p className="text-xs text-zinc-500 uppercase tracking-wider mb-1 capitalize">
                  {product.category}
                </p>
                <h3 className="font-display text-xl font-bold text-white mb-2">
                  {product.name}
                </h3>
                <div className="flex items-center gap-1 mb-3">
                  <HiStar className="w-4 h-4 text-amber-400" />
                  <span className="text-sm text-zinc-400">
                    {product.rating} ({product.reviews.toLocaleString()} reviews)
                  </span>
                </div>
                <p className="text-sm text-zinc-400 mb-4 line-clamp-3">
                  {product.description}
                </p>
                <div className="flex items-center gap-2 mb-6">
                  <span className="text-2xl font-bold gradient-text">
                    ${product.price.toFixed(2)}
                  </span>
                  {product.originalPrice > product.price && (
                    <span className="text-sm text-zinc-600 line-through">
                      ${product.originalPrice.toFixed(2)}
                    </span>
                  )}
                </div>
                <div className="flex gap-3">
                  <button
                    onClick={() => {
                      addToCart(product);
                      setCartOpen(true);
                      setQuickViewProduct(null);
                    }}
                    className="flex-1 py-3 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl font-semibold text-white flex items-center justify-center gap-2"
                  >
                    <HiOutlineShoppingBag className="w-5 h-5" />
                    Add to Cart
                  </button>
                  <Link
                    to={`/product/${product.id}`}
                    onClick={() => setQuickViewProduct(null)}
                    className="px-6 py-3 glass rounded-xl font-semibold text-white hover:bg-white/10 transition-colors text-center"
                  >
                    Details
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
