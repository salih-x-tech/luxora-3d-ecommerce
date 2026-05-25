import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  HiStar,
  HiOutlineHeart,
  HiHeart,
  HiOutlineShoppingBag,
  HiCheck,
  HiArrowLeft,
} from "react-icons/hi";
import LazyProductModel3D from "../components/three/LazyProductModel3D";
import ProductCard from "../components/ui/ProductCard";
import { products } from "../data/products";
import { useStore } from "../store/useStore";

/**
 * Product details page with 3D viewer, color selection, add to cart
 */
export default function ProductDetails() {
  const { id } = useParams();
  const product = products.find((p) => p.id === Number(id));
  const [selectedColor, setSelectedColor] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const { addToCart, toggleWishlist, isInWishlist, setCartOpen } = useStore();

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-bold text-white mb-4">Product not found</h1>
        <Link to="/shop" className="text-purple-400 hover:text-purple-300">
          ← Back to Shop
        </Link>
      </div>
    );
  }

  const related = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);
  const inWishlist = isInWishlist(product.id);
  const discount = Math.round(
    ((product.originalPrice - product.price) / product.originalPrice) * 100
  );

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <Link
        to="/shop"
        className="inline-flex items-center gap-1 text-sm text-zinc-500 hover:text-white mb-8 transition-colors"
      >
        <HiArrowLeft className="w-4 h-4" /> Back to Shop
      </Link>

      <div className="grid lg:grid-cols-2 gap-12 mb-20">
        {/* 3D Viewer */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          className="glass rounded-3xl overflow-hidden h-[280px] sm:h-[360px] lg:h-[500px]"
        >
          <LazyProductModel3D
            type={product.model3d}
            color={product.colors[selectedColor]}
            autoRotate
          />
        </motion.div>

        {/* Product info */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
        >
          {product.badge && (
            <span className="inline-block px-3 py-1 text-xs font-bold uppercase bg-gradient-to-r from-purple-500 to-pink-500 rounded-full mb-4">
              {product.badge}
            </span>
          )}
          <p className="text-xs text-zinc-500 uppercase tracking-wider mb-2 capitalize">
            {product.category}
          </p>
          <h1 className="font-display text-3xl md:text-4xl font-bold text-white mb-4">
            {product.name}
          </h1>

          <div className="flex items-center gap-2 mb-4">
            <div className="flex">
              {Array.from({ length: 5 }).map((_, i) => (
                <HiStar
                  key={i}
                  className={`w-4 h-4 ${
                    i < Math.floor(product.rating)
                      ? "text-amber-400"
                      : "text-zinc-700"
                  }`}
                />
              ))}
            </div>
            <span className="text-sm text-zinc-400">
              {product.rating} ({product.reviews.toLocaleString()} reviews)
            </span>
          </div>

          <div className="flex items-center gap-3 mb-6">
            <span className="text-3xl font-bold gradient-text">
              ${product.price.toFixed(2)}
            </span>
            {product.originalPrice > product.price && (
              <>
                <span className="text-lg text-zinc-600 line-through">
                  ${product.originalPrice.toFixed(2)}
                </span>
                <span className="px-2 py-0.5 bg-amber-500/20 text-amber-400 text-xs font-bold rounded">
                  -{discount}%
                </span>
              </>
            )}
          </div>

          <p className="text-zinc-400 leading-relaxed mb-8">
            {product.description}
          </p>

          {/* Color selection */}
          <div className="mb-6">
            <p className="text-sm text-zinc-400 mb-3">Color</p>
            <div className="flex gap-3">
              {product.colors.map((color, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedColor(i)}
                  className={`w-10 h-10 rounded-full border-2 transition-all ${
                    selectedColor === i
                      ? "border-purple-500 scale-110"
                      : "border-transparent"
                  }`}
                  style={{ backgroundColor: color }}
                />
              ))}
            </div>
          </div>

          {/* Quantity */}
          <div className="flex flex-wrap items-center gap-4 mb-8">
            <p className="text-sm text-zinc-400 w-full sm:w-auto">Quantity</p>
            <div className="flex items-center glass rounded-xl">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="px-4 py-2 hover:bg-white/5 transition-colors"
              >
                −
              </button>
              <span className="px-4 py-2 text-white font-medium">{quantity}</span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="px-4 py-2 hover:bg-white/5 transition-colors"
              >
                +
              </button>
            </div>
            {product.inStock ? (
              <span className="flex items-center gap-1 text-green-400 text-sm">
                <HiCheck className="w-4 h-4" /> In Stock
              </span>
            ) : (
              <span className="text-red-400 text-sm">Out of Stock</span>
            )}
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-4">
            <button
              onClick={() => {
                addToCart(product, quantity);
                setCartOpen(true);
              }}
              disabled={!product.inStock}
              className="flex-1 py-4 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl font-semibold text-white flex items-center justify-center gap-2 hover:shadow-xl hover:shadow-purple-500/25 transition-all disabled:opacity-50 min-h-[3.25rem]"
            >
              <HiOutlineShoppingBag className="w-5 h-5" />
              Add to Cart
            </button>
            <button
              onClick={() => toggleWishlist(product)}
              className="w-full sm:w-14 h-14 glass rounded-2xl flex items-center justify-center hover:bg-white/10 transition-colors shrink-0"
              aria-label={inWishlist ? "Remove from wishlist" : "Add to wishlist"}
            >
              {inWishlist ? (
                <HiHeart className="w-6 h-6 text-pink-500" />
              ) : (
                <HiOutlineHeart className="w-6 h-6 text-white" />
              )}
            </button>
          </div>
        </motion.div>
      </div>

      {/* Related products */}
      {related.length > 0 && (
        <section>
          <h2 className="font-display text-2xl font-bold text-white mb-8">
            You May Also <span className="gradient-text">Like</span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {related.map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
