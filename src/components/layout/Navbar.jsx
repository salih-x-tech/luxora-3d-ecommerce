import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  HiOutlineShoppingBag,
  HiOutlineHeart,
  HiOutlineSearch,
  HiOutlineMenu,
  HiX,
  HiOutlineSun,
  HiOutlineMoon,
} from "react-icons/hi";
import { useStore } from "../../store/useStore";

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/shop", label: "Shop" },
  { to: "/categories", label: "Categories" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

/**
 * Responsive navbar with glassmorphism, cart, wishlist, theme toggle
 */
export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const { cartCount, wishlist, theme, toggleTheme, setCartOpen } = useStore();
  const count = cartCount();

  return (
    <header className="fixed top-[3px] left-0 right-0 z-50 safe-x">
      <nav className="glass-strong mx-2 sm:mx-4 mt-3 sm:mt-4 rounded-2xl px-3 sm:px-4 md:px-6 py-2.5 sm:py-3 flex items-center justify-between max-w-7xl lg:mx-auto gap-2">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center font-display font-bold text-white text-lg group-hover:scale-110 transition-transform">
            L
          </div>
          <span className="font-display text-xl font-bold gradient-text hidden sm:block">
            LUXORA
          </span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                  isActive
                    ? "text-white bg-white/10"
                    : "text-zinc-400 hover:text-white hover:bg-white/5"
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setSearchOpen(!searchOpen)}
            className="p-2.5 rounded-xl text-zinc-400 hover:text-white hover:bg-white/5 transition-all"
            aria-label="Search"
          >
            <HiOutlineSearch className="w-5 h-5" />
          </button>

          <button
            onClick={toggleTheme}
            className="p-2.5 rounded-xl text-zinc-400 hover:text-white hover:bg-white/5 transition-all"
            aria-label="Toggle theme"
          >
            {theme === "dark" ? (
              <HiOutlineSun className="w-5 h-5" />
            ) : (
              <HiOutlineMoon className="w-5 h-5" />
            )}
          </button>

          <Link
            to="/wishlist"
            className="relative p-2.5 rounded-xl text-zinc-400 hover:text-white hover:bg-white/5 transition-all"
          >
            <HiOutlineHeart className="w-5 h-5" />
            {wishlist.length > 0 && (
              <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-pink-500 rounded-full text-[10px] flex items-center justify-center font-bold">
                {wishlist.length}
              </span>
            )}
          </Link>

          <button
            onClick={() => setCartOpen(true)}
            className="relative p-2.5 rounded-xl text-zinc-400 hover:text-white hover:bg-white/5 transition-all"
          >
            <HiOutlineShoppingBag className="w-5 h-5" />
            {count > 0 && (
              <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-purple-500 rounded-full text-[10px] flex items-center justify-center font-bold">
                {count}
              </span>
            )}
          </button>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="lg:hidden p-2.5 rounded-xl text-zinc-400 hover:text-white hover:bg-white/5 transition-all"
            aria-label="Menu"
          >
            {menuOpen ? <HiX className="w-5 h-5" /> : <HiOutlineMenu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Search bar */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="glass-strong mx-2 sm:mx-4 mt-2 rounded-2xl px-4 py-3 max-w-7xl lg:mx-auto"
          >
            <input
              type="text"
              placeholder="Search products..."
              className="w-full bg-transparent text-white placeholder-zinc-500 outline-none text-sm min-w-0"
              autoFocus
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="glass-strong mx-2 sm:mx-4 mt-2 rounded-2xl overflow-hidden lg:hidden max-h-[70vh] overflow-y-auto"
          >
            {navLinks.map((link, i) => (
              <motion.div
                key={link.to}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                <NavLink
                  to={link.to}
                  onClick={() => setMenuOpen(false)}
                  className={({ isActive }) =>
                    `block px-6 py-3 text-sm font-medium border-b border-white/5 ${
                      isActive ? "text-purple-400" : "text-zinc-400"
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
