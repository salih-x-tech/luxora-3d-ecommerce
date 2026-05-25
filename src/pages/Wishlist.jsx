import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { HiOutlineHeart, HiOutlineTrash } from "react-icons/hi";
import { useStore } from "../store/useStore";

/**
 * Wishlist page
 */
export default function Wishlist() {
  const { wishlist, removeFromWishlist, addToCart, setCartOpen } = useStore();

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="font-display text-4xl font-bold text-white mb-10"
      >
        My <span className="gradient-text">Wishlist</span>
      </motion.h1>

      {wishlist.length === 0 ? (
        <div className="text-center py-20 glass rounded-3xl">
          <HiOutlineHeart className="w-16 h-16 text-zinc-700 mx-auto mb-4" />
          <p className="text-zinc-500 text-lg mb-6">Your wishlist is empty</p>
          <Link
            to="/shop"
            className="text-purple-400 hover:text-purple-300 font-medium"
          >
            Discover Products →
          </Link>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence>
            {wishlist.map((item, i) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ delay: i * 0.05 }}
                className="glass rounded-2xl overflow-hidden group"
              >
                <Link to={`/product/${item.id}`}>
                  <div className="aspect-square overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                </Link>
                <div className="p-4">
                  <Link to={`/product/${item.id}`}>
                    <h3 className="font-medium text-white hover:text-purple-400 transition-colors">
                      {item.name}
                    </h3>
                  </Link>
                  <p className="text-purple-400 font-bold mt-1">
                    ${item.price.toFixed(2)}
                  </p>
                  <div className="flex gap-2 mt-4">
                    <button
                      onClick={() => {
                        addToCart(item);
                        setCartOpen(true);
                      }}
                      className="flex-1 py-2.5 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl text-sm font-semibold text-white"
                    >
                      Add to Cart
                    </button>
                    <button
                      onClick={() => removeFromWishlist(item.id)}
                      className="p-2.5 glass rounded-xl text-zinc-500 hover:text-red-400 transition-colors"
                    >
                      <HiOutlineTrash className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}
