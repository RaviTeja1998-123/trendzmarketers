import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar } from 'lucide-react';
import { useLocation } from 'react-router-dom';

const StickyCTA: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      // Show button after scrolling 400px down
      if (window.scrollY > 400) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleClick = () => {
    // If on homepage, scroll to contact form smoothly
    if (location.pathname === '/') {
      const contactSection = document.getElementById('contact');
      if (contactSection) {
        contactSection.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      // Redirect to homepage contact form
      window.location.href = '/#contact';
    }
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.button
          onClick={handleClick}
          className="fixed bottom-6 left-6 z-50 px-5 py-3.5 bg-[#A3FF00] text-black font-bold rounded-full shadow-lg shadow-[#A3FF00]/25 hover:bg-[#7ACC00] transition-colors flex items-center gap-2 border border-[#A3FF00]/30 select-none cursor-pointer"
          initial={{ scale: 0, x: -50 }}
          animate={{ scale: 1, x: 0 }}
          exit={{ scale: 0, x: -50 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          type="button"
          aria-label="Book a digital strategy consultation call"
        >
          <Calendar className="w-4 h-4 text-black" />
          <span className="text-xs md:text-sm font-black tracking-wider uppercase">Book Call</span>
          
          {/* Pulsing ring indicator */}
          <motion.div
            className="absolute -inset-0.5 rounded-full border-2 border-[#A3FF00]/50"
            animate={{ scale: [1, 1.15, 1], opacity: [0.6, 0, 0.6] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          />
        </motion.button>
      )}
    </AnimatePresence>
  );
};

export default StickyCTA;
