import { useState } from "react";
import { motion } from "framer-motion";
import { HiMail, HiPhone, HiLocationMarker, HiCheck } from "react-icons/hi";

/**
 * Contact page with form and info
 */
export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-16"
      >
        <h1 className="font-display text-4xl md:text-5xl font-bold text-white mb-3">
          Get in <span className="gradient-text">Touch</span>
        </h1>
        <p className="text-zinc-500">We&apos;d love to hear from you</p>
      </motion.div>

      <div className="grid lg:grid-cols-2 gap-12">
        {/* Contact info */}
        <div className="space-y-6">
          {[
            { icon: HiMail, label: "Email", value: "hello@luxora.com" },
            { icon: HiPhone, label: "Phone", value: "+1 (555) 123-4567" },
            { icon: HiLocationMarker, label: "Address", value: "123 Innovation Drive, San Francisco, CA" },
          ].map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              className="glass rounded-2xl p-6 flex items-center gap-4"
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500/20 to-pink-500/20 flex items-center justify-center">
                <item.icon className="w-5 h-5 text-purple-400" />
              </div>
              <div>
                <p className="text-xs text-zinc-500 uppercase tracking-wider">{item.label}</p>
                <p className="text-white font-medium">{item.value}</p>
              </div>
            </motion.div>
          ))}

          {/* Map placeholder */}
          <div className="glass rounded-2xl h-48 flex items-center justify-center">
            <p className="text-zinc-600 text-sm">Interactive Map</p>
          </div>
        </div>

        {/* Form */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="glass rounded-2xl p-8"
        >
          {submitted ? (
            <div className="text-center py-12">
              <HiCheck className="w-16 h-16 text-green-400 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-white mb-2">Message Sent!</h3>
              <p className="text-zinc-500">We&apos;ll get back to you within 24 hours.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="text-sm text-zinc-400 mb-1.5 block">Name</label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full px-4 py-3 glass rounded-xl text-white outline-none focus:border-purple-500/30"
                  />
                </div>
                <div>
                  <label className="text-sm text-zinc-400 mb-1.5 block">Email</label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full px-4 py-3 glass rounded-xl text-white outline-none focus:border-purple-500/30"
                  />
                </div>
              </div>
              <div>
                <label className="text-sm text-zinc-400 mb-1.5 block">Subject</label>
                <input
                  type="text"
                  required
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  className="w-full px-4 py-3 glass rounded-xl text-white outline-none focus:border-purple-500/30"
                />
              </div>
              <div>
                <label className="text-sm text-zinc-400 mb-1.5 block">Message</label>
                <textarea
                  required
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full px-4 py-3 glass rounded-xl text-white outline-none resize-none focus:border-purple-500/30"
                />
              </div>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="w-full py-4 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl font-semibold text-white"
              >
                Send Message
              </motion.button>
            </form>
          )}
        </motion.div>
      </div>
    </div>
  );
}
