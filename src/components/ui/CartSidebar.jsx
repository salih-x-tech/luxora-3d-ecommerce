import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { HiX, HiOutlineTrash, HiMinus, HiPlus } from "react-icons/hi";
import { useStore } from "../../store/useStore";

/**
 * Slide-out cart sidebar panel
 */
export default function CartSidebar() {
  const {
    cart,
    cartOpen,
    setCartOpen,
    removeFromCart,
    updateQuantity,
    cartTotal,
  } = useStore();

  return (
    <AnimatePresence>
      {cartOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60]"
            onClick={() => setCartOpen(false)}
          />
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="fixed right-0 top-0 bottom-0 w-full max-w-md glass-strong z-[70] flex flex-col"
          >
            <div className="flex items-center justify-between p-6 border-b border-white/5">
              <h2 className="font-display text-xl font-bold">Your Cart</h2>
              <button
                onClick={() => setCartOpen(false)}
                className="p-2 rounded-xl hover:bg-white/5 transition-colors"
              >
                <HiX className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {cart.length === 0 ? (
                <div className="text-center py-16">
                  <p className="text-zinc-500 mb-4">Your cart is empty</p>
                  <Link
                    to="/shop"
                    onClick={() => setCartOpen(false)}
                    className="text-purple-400 hover:text-purple-300 text-sm font-medium"
                  >
                    Continue Shopping →
                  </Link>
                </div>
              ) : (
                cart.map((item) => (
                  <motion.div
                    key={item.id}
                    layout
                    className="flex gap-4 glass rounded-xl p-3"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-20 h-20 rounded-lg object-cover"
                    />
                    <div className="flex-1 min-w-0">
                      <h4 className="font-medium text-sm text-white truncate">
                        {item.name}
                      </h4>
                      <p className="text-purple-400 font-bold text-sm mt-1">
                        ${item.price.toFixed(2)}
                      </p>
                      <div className="flex items-center gap-2 mt-2">
                        <button
                          onClick={() =>
                            updateQuantity(item.id, item.quantity - 1)
                          }
                          className="w-7 h-7 rounded-lg bg-white/5 flex items-center justify-center hover:bg-white/10"
                        >
                          <HiMinus className="w-3 h-3" />
                        </button>
                        <span className="text-sm w-6 text-center">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() =>
                            updateQuantity(item.id, item.quantity + 1)
                          }
                          className="w-7 h-7 rounded-lg bg-white/5 flex items-center justify-center hover:bg-white/10"
                        >
                          <HiPlus className="w-3 h-3" />
                        </button>
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="ml-auto p-1.5 text-zinc-500 hover:text-red-400"
                        >
                          <HiOutlineTrash className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))
              )}
            </div>

            {cart.length > 0 && (
              <div className="p-6 border-t border-white/5 space-y-4">
                <div className="flex justify-between text-sm">
                  <span className="text-zinc-400">Subtotal</span>
                  <span className="font-bold text-white">
                    ${cartTotal().toFixed(2)}
                  </span>
                </div>
                <Link
                  to="/cart"
                  onClick={() => setCartOpen(false)}
                  className="block w-full py-3.5 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl text-center font-semibold text-white hover:shadow-lg hover:shadow-purple-500/25 transition-shadow"
                >
                  View Cart & Checkout
                </Link>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
