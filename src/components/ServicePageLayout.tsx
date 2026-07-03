import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import CursorTrail from './CursorTrail';
import ParticleSystem from './ParticleSystem';
import Footer from './Footer';

interface ServicePageLayoutProps {
  children: React.ReactNode;
}

const ServicePageLayout: React.FC<ServicePageLayoutProps> = ({ children }) => {
  // Scroll to top when component mounts
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <motion.div
      className="relative bg-black overflow-x-hidden min-h-screen"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <CursorTrail />
      <ParticleSystem />

      {/* Header */}
      <motion.header
        className="fixed top-0 left-0 right-0 z-[9999] bg-black/90 backdrop-blur-md border-b border-gray-800"
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link
              to="/"
              className="block cursor-pointer"
            >
              <motion.div
                className="flex items-center justify-center overflow-hidden w-32 md:w-36 h-10 md:h-12"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <motion.img
                  src="/trendz logo svg.svg"
                  alt="TrendZ Marketers Logo"
                  className="h-28 md:h-32 w-28 md:w-32 object-contain flex-shrink-0"
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
              </motion.div>
            </Link>

            <Link
              to="/"
              className="flex items-center gap-2 px-4 py-2 text-[#A3FF00] hover:text-white transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Home
            </Link>
          </div>
        </div>
      </motion.header>

      {/* Main Content */}
      <motion.main
        className="relative z-10 pt-20"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        {children}
      </motion.main>

      <Footer />
    </motion.div>
  );
};

export default ServicePageLayout;