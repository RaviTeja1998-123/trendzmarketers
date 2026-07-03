import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Zap, TrendingUp, Star, ArrowRight } from 'lucide-react';

const Hero: React.FC = () => {
  const [mousePosition, setMousePosition] = useState({ x: 50, y: 50 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth) * 100,
        y: (e.clientY / window.innerHeight) * 100
      });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section className="relative min-h-screen bg-black overflow-hidden flex items-center justify-center">
      {/* Animated Mesh Gradient Background */}
      <motion.div
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(circle at ${mousePosition.x}% ${mousePosition.y}%, rgba(163, 255, 0, 0.15) 0%, transparent 50%),
            radial-gradient(circle at ${100 - mousePosition.x}% ${100 - mousePosition.y}%, rgba(124, 58, 237, 0.1) 0%, transparent 50%),
            linear-gradient(135deg, #000000 0%, #0a0a0a 100%)
          `,
        }}
        transition={{ type: "spring", stiffness: 50, damping: 30 }}
      />

      {/* Dot Grid Pattern */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: 'radial-gradient(circle, rgba(163, 255, 0, 0.3) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      />

      {/* Floating Orbs */}
      <motion.div
        className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#A3FF00] rounded-full blur-[120px] opacity-20"
        animate={{
          scale: [1, 1.2, 1],
          x: [0, 50, 0],
          y: [0, -30, 0],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
          repeatType: "reverse"
        }}
      />
      <motion.div
        className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-600 rounded-full blur-[120px] opacity-15"
        animate={{
          scale: [1, 1.3, 1],
          x: [0, -50, 0],
          y: [0, 30, 0],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
          repeatType: "reverse"
        }}
      />

      {/* Sparkle Particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(25)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute"
            initial={{
              x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1920),
              y: Math.random() * (typeof window !== 'undefined' ? window.innerHeight : 1080),
            }}
            animate={{
              y: [null, -100, Math.random() * (typeof window !== 'undefined' ? window.innerHeight : 1080)],
              opacity: [0, 1, 0],
              scale: [0, 1, 0],
            }}
            transition={{
              duration: Math.random() * 4 + 4,
              repeat: Infinity,
              delay: Math.random() * 5,
              ease: "easeInOut"
            }}
          >
            <Star className="w-2 h-2 text-[#A3FF00]" fill="#A3FF00" />
          </motion.div>
        ))}
      </div>

      {/* Main Content */}
      <div className="relative z-10 container mx-auto px-4 py-20">
        <div className="max-w-6xl mx-auto">
          {/* Badge */}
          <motion.div
            className="flex justify-center mb-8"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-[#A3FF00]/10 to-purple-600/10 border border-[#A3FF00]/30 rounded-full backdrop-blur-sm">
              <Sparkles className="w-4 h-4 text-[#A3FF00]" />
              <span className="text-sm font-semibold text-white">#1 Digital Marketing Agency</span>
              <motion.div
                className="w-2 h-2 bg-[#A3FF00] rounded-full"
                animate={{ scale: [1, 1.5, 1], opacity: [1, 0.5, 1] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              />
            </div>
          </motion.div>

          {/* Main Headline */}
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
          >
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-black mb-6 leading-tight">
              <span className="text-white">Your Brand's</span>
              <br />
              <span className="relative inline-block">
                <motion.span
                  className="bg-gradient-to-r from-[#A3FF00] via-[#7ACC00] to-[#A3FF00] bg-clip-text text-transparent"
                  style={{ backgroundSize: '200% auto' }}
                  animate={{
                    backgroundPosition: ['0% center', '200% center'],
                  }}
                  transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                >
                  Glow-Up
                </motion.span>
                <motion.div
                  className="absolute -inset-2 bg-[#A3FF00] blur-3xl opacity-30 -z-10"
                  animate={{
                    opacity: [0.2, 0.5, 0.2],
                    scale: [1, 1.1, 1],
                  }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                />
              </span>
            </h1>

            <motion.p
              className="text-xl md:text-2xl text-gray-400 max-w-3xl mx-auto"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.8, ease: "easeOut" }}
            >
              We Build <span className="text-[#A3FF00] font-bold">Buzz</span>. Not Just Brands.
            </motion.p>
          </motion.div>

          {/* Feature Cards */}
          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.7, ease: "easeOut" }}
          >
            {[
              { icon: TrendingUp, title: '500+', subtitle: 'Brands Transformed', color: 'from-[#A3FF00] to-green-400' },
              { icon: Zap, title: '95%', subtitle: 'Success Rate', color: 'from-purple-500 to-pink-500' },
              { icon: Sparkles, title: 'Global', subtitle: 'Reach & Impact', color: 'from-blue-500 to-cyan-400' },
            ].map((item, index) => (
              <motion.div
                key={index}
                className="group relative"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9 + index * 0.15, duration: 0.8, ease: "easeOut" }}
                whileHover={{ y: -8, transition: { duration: 0.3, ease: "easeOut" } }}
              >
                <div className="relative bg-gradient-to-br from-gray-900/50 to-gray-800/30 backdrop-blur-xl rounded-2xl p-8 border border-gray-700/50 overflow-hidden group-hover:border-[#A3FF00]/50 transition-all duration-500 ease-out">
                  {/* Glow Effect */}
                  <div className="absolute inset-0 bg-gradient-to-br from-[#A3FF00]/0 via-[#A3FF00]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-out" />

                  {/* Shine Effect */}
                  <motion.div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100"
                    initial={{ x: '-100%', y: '-100%' }}
                    whileHover={{ x: '100%', y: '100%' }}
                    transition={{ duration: 0.8, ease: "easeInOut" }}
                    style={{
                      background: 'linear-gradient(45deg, transparent, rgba(163, 255, 0, 0.1), transparent)',
                    }}
                  />

                  <div className="relative z-10">
                    <div className={`inline-flex p-4 rounded-2xl bg-gradient-to-br ${item.color} bg-opacity-10 mb-4`}>
                      <item.icon className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-4xl font-black text-white mb-2">{item.title}</h3>
                    <p className="text-gray-400">{item.subtitle}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.3, duration: 0.8, ease: "easeOut" }}
          >
            <motion.a
              href="#portfolio"
              className="group relative px-8 py-4 bg-gradient-to-r from-[#A3FF00] to-[#7ACC00] rounded-full font-bold text-black overflow-hidden"
              whileHover={{ scale: 1.05, transition: { duration: 0.2, ease: "easeOut" } }}
              whileTap={{ scale: 0.95, transition: { duration: 0.1 } }}
            >
              <motion.div
                className="absolute inset-0 bg-white"
                initial={{ x: '-100%', opacity: 0.3 }}
                whileHover={{ x: '100%' }}
                transition={{ duration: 0.6, ease: "easeInOut" }}
              />
              <span className="relative z-10 flex items-center gap-2">
                See Our Work
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300 ease-out" />
              </span>
            </motion.a>

            <motion.a
              href="#contact"
              className="px-8 py-4 bg-transparent border-2 border-white/20 rounded-full font-bold text-white backdrop-blur-sm hover:bg-white/10 hover:border-[#A3FF00] transition-all duration-300 ease-out"
              whileHover={{ scale: 1.05, transition: { duration: 0.2, ease: "easeOut" } }}
              whileTap={{ scale: 0.95, transition: { duration: 0.1 } }}
            >
              Start Your Glow-Up
            </motion.a>
          </motion.div>

          {/* Scroll Indicator */}
          <motion.div
            className="flex justify-center mt-16"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5, duration: 0.8, ease: "easeOut" }}
          >
            <motion.div
              className="flex flex-col items-center gap-2 cursor-pointer"
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              onClick={() => {
                document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              <span className="text-sm text-gray-500">Scroll to explore</span>
              <div className="w-6 h-10 border-2 border-[#A3FF00]/50 rounded-full flex justify-center p-2">
                <motion.div
                  className="w-1.5 h-3 bg-[#A3FF00] rounded-full"
                  animate={{ y: [0, 12, 0] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                />
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;