import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, Rocket, Lightbulb, Target, Sparkles, Zap, TrendingUp } from 'lucide-react';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: '',
    vibe: ''
  });

  const vibes = [
    { id: 'launch', label: 'Ready to Launch', icon: Rocket, emoji: '🚀' },
    { id: 'ideas', label: 'Big Ideas', icon: Lightbulb, emoji: '💡' },
    { id: 'results', label: 'Need Results', icon: Target, emoji: '🎯' },
    { id: 'magic', label: 'Want Magic', icon: Sparkles, emoji: '✨' },
    { id: 'focus', label: 'Laser Focus', icon: Zap, emoji: '⚡' },
    { id: 'viral', label: 'Go Viral', icon: TrendingUp, emoji: '☀️' },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const whatsappMessage = `Hi! I'm ${formData.name} from ${formData.company}.\n\nBrand Vibe: ${formData.vibe}\n\n${formData.message}\n\nEmail: ${formData.email}`;
    const encodedMessage = encodeURIComponent(whatsappMessage);
    window.open(`https://wa.me/918008804248?text=${encodedMessage}`, '_blank');
  };

  return (
    <section className="relative py-20 px-4 bg-black overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-10">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: 'radial-gradient(circle, rgba(163, 255, 0, 0.3) 1px, transparent 1px)',
            backgroundSize: '40px 40px',
          }}
        />
      </div>

      <div className="container mx-auto max-w-7xl relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left Column - Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            {/* Section Title */}
            <div className="mb-8">
              <motion.div
                className="inline-flex items-center gap-2 px-4 py-2 bg-[#A3FF00]/10 border border-[#A3FF00]/30 rounded-full mb-4"
                initial={{ opacity: 0, y: -10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                viewport={{ once: true }}
              >
                <div className="w-2 h-2 bg-[#A3FF00] rounded-full animate-pulse" />
                <span className="text-sm font-semibold text-[#A3FF00]">Let's Connect</span>
              </motion.div>

              <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
                What's your brand vibe?
              </h2>
            </div>

            {/* Brand Vibe Selection */}
            <div className="mb-8">
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {vibes.map((vibe, index) => (
                  <motion.button
                    key={vibe.id}
                    type="button"
                    onClick={() => setFormData({ ...formData, vibe: vibe.label })}
                    className={`relative group p-4 rounded-2xl border-2 transition-all duration-300 ${formData.vibe === vibe.label
                        ? 'bg-[#A3FF00]/10 border-[#A3FF00]'
                        : 'bg-gray-900/50 border-gray-700 hover:border-[#A3FF00]/50'
                      }`}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 + index * 0.05 }}
                    viewport={{ once: true }}
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    aria-label={`Select brand vibe: ${vibe.label}`}
                  >
                    <div className="flex flex-col items-center gap-2">
                      <span className="text-2xl">{vibe.emoji}</span>
                      <span className={`text-sm font-medium ${formData.vibe === vibe.label ? 'text-[#A3FF00]' : 'text-gray-400'
                        }`}>
                        {vibe.label}
                      </span>
                    </div>

                    {/* Selection indicator */}
                    {formData.vibe === vibe.label && (
                      <motion.div
                        className="absolute top-2 right-2 w-2 h-2 bg-[#A3FF00] rounded-full"
                        layoutId="selected-vibe"
                      />
                    )}
                  </motion.button>
                ))}
              </div>
            </div>

            {/* Form Fields */}
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <motion.input
                  type="text"
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="px-6 py-4 bg-gray-900/50 border border-gray-700 rounded-2xl text-white placeholder-gray-500 focus:outline-none focus:border-[#A3FF00] transition-all duration-300"
                  required
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  viewport={{ once: true }}
                  aria-label="Your Name"
                  id="contact-name"
                />

                <motion.input
                  type="email"
                  placeholder="Your Email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="px-6 py-4 bg-gray-900/50 border border-gray-700 rounded-2xl text-white placeholder-gray-500 focus:outline-none focus:border-[#A3FF00] transition-all duration-300"
                  required
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.55 }}
                  viewport={{ once: true }}
                  aria-label="Your Email Address"
                  id="contact-email"
                />
              </div>

              <motion.input
                type="text"
                placeholder="Company Name"
                value={formData.company}
                onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                className="w-full px-6 py-4 bg-gray-900/50 border border-gray-700 rounded-2xl text-white placeholder-gray-500 focus:outline-none focus:border-[#A3FF00] transition-all duration-300"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                viewport={{ once: true }}
                aria-label="Company Name"
                id="contact-company"
              />

              <motion.textarea
                placeholder="Tell us about your project..."
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                rows={5}
                className="w-full px-6 py-4 bg-gray-900/50 border border-gray-700 rounded-2xl text-white placeholder-gray-500 focus:outline-none focus:border-[#A3FF00] transition-all duration-300 resize-none"
                required
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.65 }}
                viewport={{ once: true }}
                aria-label="Project details or message"
                id="contact-message"
              />

              <motion.button
                type="submit"
                className="group w-full px-8 py-5 bg-gradient-to-r from-[#A3FF00] to-[#7ACC00] rounded-2xl font-bold text-black text-lg flex items-center justify-center gap-3 overflow-hidden relative"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 }}
                viewport={{ once: true }}
                aria-label="Send message via WhatsApp"
              >
                <motion.div
                  className="absolute inset-0 bg-white"
                  initial={{ x: '-100%', opacity: 0.3 }}
                  whileHover={{ x: '100%' }}
                  transition={{ duration: 0.6 }}
                />
                <Send className="w-5 h-5 relative z-10 group-hover:translate-x-1 transition-transform" />
                <span className="relative z-10">Send via WhatsApp</span>
              </motion.button>
            </form>
          </motion.div>

          {/* Right Column - Contact Info */}
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            {/* Contact Cards */}
            <div className="space-y-4">
              <motion.div
                className="group relative bg-gradient-to-br from-gray-900/50 to-gray-800/30 backdrop-blur-xl rounded-2xl p-6 border border-gray-700/50 hover:border-[#A3FF00]/50 transition-all duration-500"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                viewport={{ once: true }}
                whileHover={{ y: -4 }}
              >
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-[#A3FF00]/10 rounded-xl flex items-center justify-center border border-[#A3FF00]/30">
                    <Mail className="w-6 h-6 text-[#A3FF00]" />
                  </div>
                  <div>
                    <h3 className="text-white font-bold mb-1">Email Us</h3>
                    <a href="mailto:info@trendzmarketers.com" className="text-gray-400 hover:text-[#A3FF00] transition-colors">
                      info@trendzmarketers.com
                    </a>
                  </div>
                </div>
              </motion.div>

              <motion.div
                className="group relative bg-gradient-to-br from-gray-900/50 to-gray-800/30 backdrop-blur-xl rounded-2xl p-6 border border-gray-700/50 hover:border-[#A3FF00]/50 transition-all duration-500"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                viewport={{ once: true }}
                whileHover={{ y: -4 }}
              >
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-[#A3FF00]/10 rounded-xl flex items-center justify-center border border-[#A3FF00]/30">
                    <Phone className="w-6 h-6 text-[#A3FF00]" />
                  </div>
                  <div>
                    <h3 className="text-white font-bold mb-1">Call Us</h3>
                    <a href="tel:+918008804248" className="text-gray-400 hover:text-[#A3FF00] transition-colors">
                      +91-8008804248
                    </a>
                  </div>
                </div>
              </motion.div>

              <motion.div
                className="group relative bg-gradient-to-br from-gray-900/50 to-gray-800/30 backdrop-blur-xl rounded-2xl p-6 border border-gray-700/50 hover:border-[#A3FF00]/50 transition-all duration-500"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                viewport={{ once: true }}
                whileHover={{ y: -4 }}
              >
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-[#A3FF00]/10 rounded-xl flex items-center justify-center border border-[#A3FF00]/30">
                    <MapPin className="w-6 h-6 text-[#A3FF00]" />
                  </div>
                  <div>
                    <h3 className="text-white font-bold mb-1">Global Presence</h3>
                    <p className="text-gray-400">India, UK, and Europe Operations</p>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* CTA Card */}
            <motion.div
              className="relative bg-gradient-to-br from-[#A3FF00]/10 to-transparent border-2 border-[#A3FF00]/30 rounded-3xl p-8 overflow-hidden"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              viewport={{ once: true }}
            >
              <div className="absolute top-4 right-4 w-16 h-16 bg-[#A3FF00]/20 rounded-full flex items-center justify-center">
                <Sparkles className="w-8 h-8 text-[#A3FF00]" />
              </div>

              <h3 className="text-2xl font-black text-white mb-2">
                Ready for Instant Results?
              </h3>
              <p className="text-gray-400 mb-6">
                Book a consultation with our team
              </p>

              <motion.a
                href="https://wa.me/918008804248"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block px-6 py-3 bg-[#A3FF00] text-black font-bold rounded-xl hover:bg-[#7ACC00] transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Book a Call
              </motion.a>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;