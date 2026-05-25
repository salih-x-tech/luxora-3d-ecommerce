import { useState } from "react";
import { motion } from "framer-motion";
import { HiMail, HiCheck } from "react-icons/hi";

/**
 * Newsletter subscription section
 */
export default function Newsletter({ compact = false }) {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) setSubscribed(true);
  };

  if (compact) {
    return (
      <div className="glass rounded-2xl p-6 flex flex-col sm:flex-row items-center gap-4">
        <div className="flex-1">
          <h4 className="font-semibold text-white mb-1">Stay in the loop</h4>
          <p className="text-sm text-zinc-500">
            Get exclusive deals and early access to new collections.
          </p>
        </div>
        {subscribed ? (
          <div className="flex items-center gap-2 text-green-400 text-sm">
            <HiCheck className="w-5 h-5" /> Subscribed!
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex gap-2 w-full sm:w-auto">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your@email.com"
              required
              className="flex-1 sm:w-56 px-4 py-2.5 glass rounded-xl text-sm text-white placeholder-zinc-500 outline-none focus:border-purple-500/50"
            />
            <button
              type="submit"
              className="px-5 py-2.5 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl text-sm font-semibold text-white whitespace-nowrap"
            >
              Subscribe
            </button>
          </form>
        )}
      </div>
    );
  }

  return (
    <section className="max-w-7xl mx-auto px-4 py-20">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="relative rounded-3xl overflow-hidden p-8 md:p-16 text-center"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-purple-600/20 to-pink-600/20" />
        <div className="absolute inset-0 glass" />
        <div className="relative">
          <HiMail className="w-10 h-10 text-purple-400 mx-auto mb-4" />
          <h2 className="font-display text-3xl font-bold text-white mb-2">
            Join the <span className="gradient-text">LUXORA</span> Club
          </h2>
          <p className="text-zinc-400 mb-8 max-w-md mx-auto">
            Subscribe for exclusive offers, 3D product launches, and member-only discounts.
          </p>
          {subscribed ? (
            <motion.div
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              className="flex items-center justify-center gap-2 text-green-400"
            >
              <HiCheck className="w-6 h-6" />
              <span className="font-medium">Welcome to the club!</span>
            </motion.div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
            >
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                required
                className="flex-1 px-5 py-3.5 glass rounded-xl text-white placeholder-zinc-500 outline-none"
              />
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                type="submit"
                className="px-8 py-3.5 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl font-semibold text-white"
              >
                Subscribe
              </motion.button>
            </form>
          )}
        </div>
      </motion.div>
    </section>
  );
}
