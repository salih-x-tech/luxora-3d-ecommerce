import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { HiLightningBolt, HiArrowRight } from "react-icons/hi";

/**
 * Flash sale banner with countdown timer and animated badges
 */
export default function FlashSale() {
  const [time, setTime] = useState({ h: 5, m: 23, s: 47 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTime((prev) => {
        let { h, m, s } = prev;
        s--;
        if (s < 0) { s = 59; m--; }
        if (m < 0) { m = 59; h--; }
        if (h < 0) { h = 23; m = 59; s = 59; }
        return { h, m, s };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const pad = (n) => String(n).padStart(2, "0");

  return (
    <section className="max-w-7xl mx-auto px-4 py-12">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="relative rounded-3xl overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-red-600/30 via-purple-600/30 to-pink-600/30" />
        <div className="absolute inset-0 glass" />

        <div className="relative p-8 md:p-12 flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="flex-1">
            <motion.div
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="inline-flex items-center gap-2 px-4 py-1.5 bg-red-500/20 border border-red-500/30 rounded-full mb-4"
            >
              <HiLightningBolt className="w-4 h-4 text-red-400" />
              <span className="text-xs font-bold text-red-400 uppercase tracking-wider">
                Flash Sale — Limited Time
              </span>
            </motion.div>

            <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-3">
              Up to <span className="gradient-text">70% OFF</span>
              <br />
              Premium Collection
            </h2>
            <p className="text-zinc-400 max-w-md">
              Don&apos;t miss our biggest sale of the season. Premium footwear,
              audio, and tech at unbeatable prices.
            </p>
          </div>

          {/* Countdown */}
          <div className="flex flex-col items-center gap-4">
            <p className="text-xs text-zinc-500 uppercase tracking-wider">
              Ends in
            </p>
            <div className="flex gap-3">
              {[
                { val: pad(time.h), label: "Hours" },
                { val: pad(time.m), label: "Min" },
                { val: pad(time.s), label: "Sec" },
              ].map((unit) => (
                <div key={unit.label} className="text-center">
                  <motion.div
                    key={unit.val}
                    initial={{ y: -10, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    className="w-16 h-16 md:w-20 md:h-20 glass-strong rounded-2xl flex items-center justify-center"
                  >
                    <span className="text-2xl md:text-3xl font-bold text-white font-mono">
                      {unit.val}
                    </span>
                  </motion.div>
                  <span className="text-[10px] text-zinc-500 mt-1 block uppercase">
                    {unit.label}
                  </span>
                </div>
              ))}
            </div>
            <Link
              to="/shop?filter=sale"
              className="group mt-2 px-8 py-3 bg-gradient-to-r from-red-500 to-pink-500 rounded-xl font-semibold text-white flex items-center gap-2 hover:shadow-lg hover:shadow-red-500/25 transition-all"
            >
              Shop Flash Sale
              <HiArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          {/* Animated discount badge */}
          <motion.div
            animate={{ rotate: [0, 5, -5, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
            className="hidden lg:flex w-28 h-28 rounded-full bg-gradient-to-br from-amber-400 to-red-500 items-center justify-center shadow-xl shadow-amber-500/30"
          >
            <div className="text-center">
              <span className="text-3xl font-black text-white">70%</span>
              <span className="text-[10px] font-bold text-white/80 block">OFF</span>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
