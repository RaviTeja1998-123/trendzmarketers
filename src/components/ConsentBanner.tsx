import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, X, Check } from 'lucide-react';

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

const ConsentBanner: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Check if consent has already been saved
    const consent = localStorage.getItem('trendz_consent');
    if (!consent) {
      // Show banner with a small delay for user experience
      const timer = setTimeout(() => {
        setIsVisible(true);
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAcceptAll = () => {
    localStorage.setItem('trendz_consent', 'granted');
    setIsVisible(false);

    // Update Google Consent Mode v2 settings
    if (window.gtag) {
      window.gtag('consent', 'update', {
        'ad_storage': 'granted',
        'ad_user_data': 'granted',
        'ad_personalization': 'granted',
        'analytics_storage': 'granted'
      });
    }
  };

  const handleDeclineAll = () => {
    localStorage.setItem('trendz_consent', 'denied');
    setIsVisible(false);

    // Keep settings denied
    if (window.gtag) {
      window.gtag('consent', 'update', {
        'ad_storage': 'denied',
        'ad_user_data': 'denied',
        'ad_personalization': 'denied',
        'analytics_storage': 'denied'
      });
    }
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          className="fixed bottom-6 left-6 right-6 md:left-auto md:right-6 md:w-[420px] bg-gray-950/95 backdrop-blur-xl border border-gray-800 rounded-2xl shadow-2xl p-6 z-[99999]"
          initial={{ opacity: 0, y: 50, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.95 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
        >
          <div className="flex items-start gap-4">
            <div className="flex-shrink-0 p-2 bg-[#A3FF00]/10 border border-[#A3FF00]/30 rounded-xl">
              <Shield className="w-6 h-6 text-[#A3FF00]" />
            </div>
            
            <div className="flex-1 space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-white font-bold text-base">Cookie Consent Mode</h3>
                <button 
                  onClick={() => setIsVisible(false)}
                  className="text-gray-400 hover:text-white transition-colors"
                  aria-label="Dismiss consent banner"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              
              <p className="text-gray-400 text-xs leading-relaxed">
                We use cookies to analyze web traffic, optimize site performance, and customize marketing campaigns in compliance with Google Consent Mode v2.
              </p>
              
              <div className="flex items-center gap-3 pt-2">
                <button
                  onClick={handleDeclineAll}
                  className="flex-1 px-4 py-2 border border-gray-850 hover:bg-gray-900 rounded-xl text-gray-300 text-xs font-semibold transition-colors"
                >
                  Decline All
                </button>
                
                <button
                  onClick={handleAcceptAll}
                  className="flex-1 px-4 py-2 bg-[#A3FF00] hover:bg-[#7ACC00] text-black rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1 shadow-lg shadow-[#A3FF00]/10"
                >
                  <Check className="w-3 h-3 stroke-[3px]" />
                  Accept All
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ConsentBanner;
