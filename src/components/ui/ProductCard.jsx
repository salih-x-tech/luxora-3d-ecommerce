import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { HiOutlineHeart, HiHeart, HiOutlineShoppingBag, HiEye, HiStar } from "react-icons/hi";
import { useStore } from "../../store/useStore";

/**
 * Reusable product card with hover effects, wishlist, and quick view
 */
export default function ProductCard({ product, index = 0 }) {
  const { addToCart, toggleWishlist, isInWishlist, setQuickViewProduct, setCartOpen } =
    useStore();
  const inWishlist = isInWishlist(product.id);
  const discount = Math.round(
    ((product.originalPrice - product.price) / product.originalPrice) * 100
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.05 }}
      className="group relative"
    >
      <div className="glass rounded-2xl overflow-hidden hover:border-purple-500/30 transition-all duration-500">
        {/* Image */}
        <div className="relative aspect-square overflow-hidden bg-zinc-900">
          <Link to={`/product/${product.id}`}>
            <motion.img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover"
              whileHover={{ scale: 1.08 }}
              transition={{ duration: 0.6 }}
            />
          </Link>

          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-1.5">
            {product.badge && (
              <span className="px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider bg-gradient-to-r from-purple-500 to-pink-500 rounded-full text-white">
                {product.badge}
              </span>
            )}
            {discount > 0 && (
              <span className="px-2.5 py-1 text-[10px] font-bold bg-amber-500/90 rounded-full text-black">
                -{discount}%
              </span>
            )}
          </div>

          {/* Quick actions */}
          <div className="absolute top-3 right-3 flex flex-col gap-2 opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => toggleWishlist(product)}
              className="w-9 h-9 rounded-full glass-strong flex items-center justify-center"
            >
              {inWishlist ? (
                <HiHeart className="w-4 h-4 text-pink-500" />
              ) : (
                <HiOutlineHeart className="w-4 h-4 text-white" />
              )}
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setQuickViewProduct(product)}
              className="w-9 h-9 rounded-full glass-strong flex items-center justify-center"
            >
              <HiEye className="w-4 h-4 text-white" />
            </motion.button>
          </div>

          {/* Add to cart overlay */}
          <motion.div
            className="absolute bottom-0 left-0 right-0 p-3 translate-y-0 md:translate-y-full md:group-hover:translate-y-0 transition-transform duration-300"
          >
            <button
              onClick={() => {
                addToCart(product);
                setCartOpen(true);
              }}
              disabled={!product.inStock}
              className="w-full py-2.5 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl text-sm font-semibold text-white flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-purple-500/25 transition-shadow disabled:opacity-50"
            >
              <HiOutlineShoppingBag className="w-4 h-4" />
              {product.inStock ? "Add to Cart" : "Out of Stock"}
            </button>
          </motion.div>
        </div>

        {/* Info */}
        <div className="p-4">
          <p className="text-xs text-zinc-500 uppercase tracking-wider mb-1 capitalize">
            {product.category}
          </p>
          <Link to={`/product/${product.id}`}>
            <h3 className="font-semibold text-white text-sm mb-2 hover:text-purple-400 transition-colors line-clamp-1">
              {product.name}
            </h3>
          </Link>
          <div className="flex items-center gap-1 mb-2">
            <HiStar className="w-3.5 h-3.5 text-amber-400" />
            <span className="text-xs text-zinc-400">
              {product.rating} ({product.reviews.toLocaleString()})
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="font-bold text-white">${product.price.toFixed(2)}</span>
            {product.originalPrice > product.price && (
              <span className="text-xs text-zinc-600 line-through">
                ${product.originalPrice.toFixed(2)}
              </span>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
