import { Outlet, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import Navbar from "./Navbar";
import Footer from "./Footer";
import CartSidebar from "../ui/CartSidebar";
import QuickViewModal from "../ui/QuickViewModal";
import ScrollProgress from "../ui/ScrollProgress";
import BackToTop from "../ui/BackToTop";
import AnimatedCursor from "../ui/AnimatedCursor";

/**
 * Main layout wrapper with page transitions
 */
export default function Layout() {
  const location = useLocation();

  return (
    <>
      <ScrollProgress />
      <AnimatedCursor />
      <Navbar />
      <CartSidebar />
      <QuickViewModal />

      <AnimatePresence mode="wait">
        <motion.main
          key={location.pathname}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.3 }}
          className="min-h-screen pt-[5.5rem] sm:pt-24 overflow-x-hidden"
        >
          <Outlet />
        </motion.main>
      </AnimatePresence>

      <Footer />
      <BackToTop />
    </>
  );
}
