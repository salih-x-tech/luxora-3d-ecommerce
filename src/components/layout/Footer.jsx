import { Link } from "react-router-dom";
import { FaTwitter, FaInstagram, FaLinkedin, FaGithub } from "react-icons/fa";
import Newsletter from "../sections/Newsletter";

const footerLinks = {
  Shop: [
    { to: "/shop", label: "All Products" },
    { to: "/categories", label: "Categories" },
    { to: "/shop?filter=sale", label: "Flash Sale" },
    { to: "/wishlist", label: "Wishlist" },
  ],
  Company: [
    { to: "/about", label: "About Us" },
    { to: "/contact", label: "Contact" },
    { to: "#", label: "Careers" },
    { to: "#", label: "Press" },
  ],
  Support: [
    { to: "#", label: "Help Center" },
    { to: "#", label: "Shipping" },
    { to: "#", label: "Returns" },
    { to: "#", label: "Size Guide" },
  ],
};

/**
 * Site footer with links, social icons, and newsletter
 */
export default function Footer() {
  return (
    <footer className="border-t border-white/5 mt-12 sm:mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16 safe-x">
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-5 gap-8 sm:gap-12 mb-12 sm:mb-16">
          {/* Brand */}
          <div className="col-span-2 lg:col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center font-display font-bold text-white text-xl">
                L
              </div>
              <span className="font-display text-2xl font-bold gradient-text">LUXORA</span>
            </Link>
            <p className="text-zinc-500 text-sm leading-relaxed max-w-sm mb-6">
              Experience the future of e-commerce with immersive 3D product showcases,
              AI-powered recommendations, and premium shopping experiences.
            </p>
            <div className="flex gap-3">
              {[FaTwitter, FaInstagram, FaLinkedin, FaGithub].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-10 h-10 rounded-xl glass flex items-center justify-center text-zinc-400 hover:text-white hover:bg-white/10 transition-all"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="font-semibold text-white mb-4">{title}</h4>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      className="text-zinc-500 text-sm hover:text-purple-400 transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <Newsletter compact />

        <div className="mt-12 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-center sm:text-left">
            <p className="text-zinc-600 text-sm">
              © 2026 LUXORA. All rights reserved.
            </p>
            <p className="text-zinc-500 text-sm mt-1">
              Developed by{" "}
              <span className="font-medium gradient-text">Salih Hayat</span>
            </p>
          </div>
          <div className="flex gap-6 text-zinc-600 text-sm">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-white transition-colors">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
