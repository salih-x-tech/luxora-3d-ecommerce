import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { HiOutlineTrash, HiMinus, HiPlus, HiArrowRight } from "react-icons/hi";
import { useStore } from "../store/useStore";

/**
 * Full cart page with checkout summary
 */
export default function Cart() {
  const { cart, removeFromCart, updateQuantity, cartTotal, clearCart } =
    useStore();

  const shipping = cart.length > 0 ? (cartTotal() > 100 ? 0 : 9.99) : 0;
  const total = cartTotal() + shipping;

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="font-display text-4xl font-bold text-white mb-10"
      >
        Shopping <span className="gradient-text">Cart</span>
      </motion.h1>

      {cart.length === 0 ? (
        <div className="text-center py-20 glass rounded-3xl">
          <p className="text-zinc-500 text-lg mb-6">Your cart is empty</p>
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl font-semibold text-white"
          >
            Start Shopping <HiArrowRight className="w-4 h-4" />
          </Link>
        </div>
      ) : (
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Cart items */}
          <div className="lg:col-span-2 space-y-4">
            <AnimatePresence>
              {cart.map((item) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="glass rounded-2xl p-4 flex gap-4"
                >
                  <Link to={`/product/${item.id}`}>
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-24 h-24 rounded-xl object-cover"
                    />
                  </Link>
                  <div className="flex-1">
                    <Link to={`/product/${item.id}`}>
                      <h3 className="font-medium text-white hover:text-purple-400 transition-colors">
                        {item.name}
                      </h3>
                    </Link>
                    <p className="text-purple-400 font-bold mt-1">
                      ${item.price.toFixed(2)}
                    </p>
                    <div className="flex items-center gap-3 mt-3">
                      <div className="flex items-center glass rounded-lg">
                        <button
                          onClick={() =>
                            updateQuantity(item.id, item.quantity - 1)
                          }
                          className="px-3 py-1.5 hover:bg-white/5"
                        >
                          <HiMinus className="w-3 h-3" />
                        </button>
                        <span className="px-3 text-sm">{item.quantity}</span>
                        <button
                          onClick={() =>
                            updateQuantity(item.id, item.quantity + 1)
                          }
                          className="px-3 py-1.5 hover:bg-white/5"
                        >
                          <HiPlus className="w-3 h-3" />
                        </button>
                      </div>
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="text-zinc-500 hover:text-red-400 transition-colors"
                      >
                        <HiOutlineTrash className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                  <p className="font-bold text-white">
                    ${(item.price * item.quantity).toFixed(2)}
                  </p>
                </motion.div>
              ))}
            </AnimatePresence>
            <button
              onClick={clearCart}
              className="text-sm text-zinc-500 hover:text-red-400 transition-colors"
            >
              Clear cart
            </button>
          </div>

          {/* Order summary */}
          <div className="glass rounded-2xl p-6 h-fit sticky top-28">
            <h2 className="font-display text-xl font-bold text-white mb-6">
              Order Summary
            </h2>
            <div className="space-y-3 text-sm mb-6">
              <div className="flex justify-between text-zinc-400">
                <span>Subtotal</span>
                <span className="text-white">${cartTotal().toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-zinc-400">
                <span>Shipping</span>
                <span className="text-white">
                  {shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}
                </span>
              </div>
              {shipping > 0 && (
                <p className="text-xs text-zinc-600">
                  Free shipping on orders over $100
                </p>
              )}
              <div className="border-t border-white/5 pt-3 flex justify-between font-bold text-white text-lg">
                <span>Total</span>
                <span className="gradient-text">${total.toFixed(2)}</span>
              </div>
            </div>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full py-4 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl font-semibold text-white flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-purple-500/25 transition-shadow"
            >
              Proceed to Checkout
              <HiArrowRight className="w-5 h-5" />
            </motion.button>
          </div>
        </div>
      )}
    </div>
  );
}
