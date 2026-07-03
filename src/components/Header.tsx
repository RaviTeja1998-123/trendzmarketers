import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Menu, X, ChevronDown } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

interface HeaderProps {
  activeSection: string;
}

const Header: React.FC<HeaderProps> = ({ activeSection }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const location = useLocation();

  const navItems = [
    { id: 'hero', label: 'Home' },
    { id: 'services', label: 'Services', hasDropdown: true },
    { id: 'about', label: 'About' },
    { id: 'portfolio', label: 'Portfolio' },
    { id: 'build-with-trendz', label: 'Build with TrendZ', isExternal: true },
    { id: 'contact', label: 'Contact' }
  ];

  const serviceItems = [
    { label: 'Digital Marketing', href: '/services/digital-marketing' },
    { label: 'Brand Design', href: '/services/brand-design' },
    { label: 'Social Media', href: '/services/social-media-marketing' },
    { label: 'Web Development', href: '/services/web-development' },
    { label: 'Content Marketing', href: '/services/content-marketing' },
    { label: 'Event Management', href: '/services/event-management' },
    { label: 'Strategic Consulting', href: '/services/strategic-consulting' }
  ];

  const additionalPages = [
    { label: 'Glow-UpZ Matrix', href: '/glow-upz-matrix' },
    { label: 'Success Stories', href: '/brand-glow-up-stories' },
    { label: 'Industries', href: '/industries-we-serve' },
    { label: 'Client Love', href: '/client-love' }
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      if (isServicesOpen && !target.closest('.services-dropdown-container')) {
        setIsServicesOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isServicesOpen]);

  // State for homepage pulse animation
  const [shouldPulse, setShouldPulse] = useState(false);
  const [isGlowHovered, setIsGlowHovered] = useState(false);
  const [isAcademyHovered, setIsAcademyHovered] = useState(false);
  const isPricingActive = location.pathname === '/pricing-2026';
  const isAcademyActive = location.pathname === '/trendz-academy';

  useEffect(() => {
    if (location.pathname === '/' && !sessionStorage.getItem('glow_up_pulsed')) {
      const timer = setTimeout(() => {
        setShouldPulse(true);
        sessionStorage.setItem('glow_up_pulsed', 'true');
        const stopTimer = setTimeout(() => {
          setShouldPulse(false);
        }, 2000);
        return () => clearTimeout(stopTimer);
      }, 2500);
      return () => clearTimeout(timer);
    }
  }, [location.pathname]);

  const scrollToSection = (sectionId: string) => {
    if (location.pathname !== '/') {
      window.location.href = `/#${sectionId}`;
      return;
    }
    const element = document.getElementById(sectionId);
    element?.scrollIntoView({ behavior: 'smooth' });
    setIsMenuOpen(false);
  };

  return (
    <motion.header
      className={`fixed top-0 left-0 right-0 z-[9999] transition-all duration-300 ${scrolled ? 'bg-black/90 backdrop-blur-md' : 'bg-transparent'
        }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8 }}
    >
      {/* Dynamic shimmer keyframes */}
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes header-shimmer {
          0% { background-position: -200% center; }
          100% { background-position: 200% center; }
        }
        .header-glow-text {
          background: linear-gradient(120deg, #A3FF00 20%, #ffffff 50%, #A3FF00 80%);
          background-size: 200% auto;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
        .header-glow-text:hover {
          animation: header-shimmer 1.5s linear infinite;
        }
        .academy-glow-text {
          background: linear-gradient(120deg, #06B6D4 20%, #ffffff 50%, #06B6D4 80%);
          background-size: 200% auto;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
        .academy-glow-text:hover {
          animation: header-shimmer 1.5s linear infinite;
        }
      `}} />

      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" aria-label="TrendZ Marketers Home" className="block">
            <motion.div
              className="flex items-center justify-center cursor-pointer overflow-hidden w-36 md:w-44 h-12 md:h-14"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <motion.img
                src="/trendz logo svg.svg"
                alt="TrendZ Marketers Logo"
                className="h-32 md:h-36 w-32 md:w-36 object-contain flex-shrink-0"
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            </motion.div>
          </Link>
 
          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <div key={item.id} className="relative">
                {item.hasDropdown ? (
                  <div className="relative services-dropdown-container">
                    <motion.button
                      onClick={() => setIsServicesOpen(!isServicesOpen)}
                      className={`relative text-white hover:text-[#A3FF00] transition-colors duration-300 flex items-center gap-1 ${activeSection === item.id ? 'text-[#A3FF00]' : ''
                        }`}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                      aria-haspopup="true"
                      aria-expanded={isServicesOpen}
                      aria-label="Toggle Services menu"
                    >
                      {item.label}
                      <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${isServicesOpen ? 'rotate-180' : ''}`} />
                      {activeSection === item.id && (
                        <motion.div
                          className="absolute -bottom-1 left-0 right-0 h-0.5 bg-[#A3FF00]"
                          layoutId="activeTab"
                          initial={false}
                        />
                      )}
                    </motion.button>

                    {/* Services Dropdown */}
                    {isServicesOpen && (
                      <motion.div
                        className="absolute top-full left-0 mt-2 w-64 bg-gray-900/95 backdrop-blur-md border border-gray-700 rounded-xl shadow-xl overflow-hidden z-[100]"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        transition={{ duration: 0.2 }}
                      >
                        <div className="p-2">
                          <div className="text-gray-400 text-xs font-semibold uppercase tracking-wider px-3 py-2">
                            Services
                          </div>
                          {serviceItems.map((service) => (
                            <Link
                              key={service.href}
                              to={service.href}
                              className="block px-3 py-2 text-white hover:text-[#A3FF00] hover:bg-gray-800/50 rounded-lg transition-colors text-sm"
                              onClick={() => setIsServicesOpen(false)}
                            >
                              {service.label}
                            </Link>
                          ))}
                        </div>

                        <div className="border-t border-gray-700 p-2">
                          <div className="text-gray-400 text-xs font-semibold uppercase tracking-wider px-3 py-2">
                            More
                          </div>
                          {additionalPages.slice(0, 3).map((page) => (
                            <Link
                              key={page.href}
                              to={page.href}
                              className="block px-3 py-2 text-white hover:text-[#A3FF00] hover:bg-gray-800/50 rounded-lg transition-colors text-sm"
                              onClick={() => setIsServicesOpen(false)}
                            >
                              {page.label}
                            </Link>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </div>
                ) : item.isExternal ? (
                  <Link
                    to={`/${item.id}`}
                    className="relative text-white hover:text-[#A3FF00] transition-colors duration-300"
                  >
                    <motion.span
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      {item.label}
                    </motion.span>
                  </Link>
                ) : (
                  <motion.button
                    onClick={() => scrollToSection(item.id)}
                    className={`relative text-white hover:text-[#A3FF00] transition-colors duration-300 ${activeSection === item.id ? 'text-[#A3FF00]' : ''
                      }`}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {item.label}
                    {activeSection === item.id && (
                      <motion.div
                        className="absolute -bottom-1 left-0 right-0 h-0.5 bg-[#A3FF00]"
                        layoutId="activeTab"
                        initial={false}
                      />
                    )}
                  </motion.button>
                )}
              </div>
            ))}

            {/* Custom Featured Item: 🎓 TrendZ Academy */}
            <div className="relative">
              <Link to="/trendz-academy" className="block">
                <motion.div
                  onHoverStart={() => setIsAcademyHovered(true)}
                  onHoverEnd={() => setIsAcademyHovered(false)}
                  className={`relative flex items-center gap-1.5 px-3 py-1 rounded-full border transition-all duration-300 font-semibold text-sm select-none ${
                    isAcademyActive
                      ? 'border-[#06B6D4] bg-[#06B6D4]/10 text-[#06B6D4]'
                      : 'border-gray-800 hover:border-[#06B6D4]/50 bg-gray-900/40 hover:bg-[#06B6D4]/5 text-gray-300 hover:text-[#06B6D4]'
                  }`}
                  whileHover={{ y: -2, scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  style={{
                    boxShadow: isAcademyActive
                      ? "0 0 10px rgba(6, 182, 212, 0.2)"
                      : isAcademyHovered
                        ? "0 0 15px rgba(6, 182, 212, 0.2)"
                        : "none"
                  }}
                >
                  <span className={`text-base transition-transform duration-300 ${isAcademyHovered ? 'rotate-12 scale-110' : ''}`}>🎓</span>
                  <span className={isAcademyHovered ? "academy-glow-text" : ""}>
                    TrendZ Academy
                  </span>
                  <span className="flex h-2 w-2 relative">
                    <span className={`animate-ping absolute inline-flex h-full w-full rounded-full bg-[#06B6D4] opacity-75 ${isAcademyHovered ? 'duration-500' : ''}`}></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-[#06B6D4]"></span>
                  </span>
                </motion.div>
              </Link>
            </div>

            {/* Custom Featured Item: ✨ 2026 Glow-Up */}
            <div className="relative">
              <Link to="/pricing-2026" className="block">
                <motion.div
                  onHoverStart={() => setIsGlowHovered(true)}
                  onHoverEnd={() => setIsGlowHovered(false)}
                  className={`relative text-[#A3FF00] transition-colors duration-300 font-semibold text-sm select-none py-1 ${
                    isPricingActive ? 'font-bold' : ''
                  }`}
                  whileHover={{ y: -2, scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  animate={shouldPulse ? {
                    scale: [1, 1.1, 0.95, 1.05, 1],
                    textShadow: [
                      "0 0 8px rgba(163, 255, 0, 0.4)",
                      "0 0 20px rgba(163, 255, 0, 0.8)",
                      "0 0 4px rgba(163, 255, 0, 0.2)",
                      "0 0 16px rgba(163, 255, 0, 0.7)",
                      "0 0 8px rgba(163, 255, 0, 0.4)"
                    ]
                  } : {}}
                  transition={{ duration: 1.5, ease: "easeInOut" }}
                  style={{
                    textShadow: isPricingActive 
                      ? "0 0 12px rgba(163, 255, 0, 0.6)" 
                      : isGlowHovered 
                        ? "0 0 18px rgba(163, 255, 0, 0.8)" 
                        : "0 0 6px rgba(163, 255, 0, 0.2)"
                  }}
                >
                  <span className={isGlowHovered ? "header-glow-text" : ""}>
                    ✨ 2026 Glow-Up
                  </span>
                  {/* Underline */}
                  <motion.div
                    className="absolute -bottom-1 left-0 right-0 h-0.5 bg-[#A3FF00]"
                    initial={{ scaleX: isPricingActive ? 1 : 0 }}
                    animate={{ scaleX: isPricingActive || isGlowHovered ? 1 : 0 }}
                    style={{ originX: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                  />
                </motion.div>
              </Link>
            </div>
          </nav>
 
          {/* Mobile Menu Button */}
          <motion.button
            className="md:hidden text-white p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            aria-expanded={isMenuOpen}
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </motion.button>
        </div>
 
        {/* Mobile Navigation */}
        <motion.nav
          className={`md:hidden overflow-hidden ${isMenuOpen ? 'max-h-[500px]' : 'max-h-0'}`}
          animate={{ maxHeight: isMenuOpen ? 450 : 0 }}
          transition={{ duration: 0.3 }}
        >
          <div className="pt-4 pb-2 space-y-2">
            {navItems.map((item) => (
              <motion.button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`block w-full text-left text-white hover:text-[#A3FF00] py-2 px-4 rounded transition-colors ${activeSection === item.id ? 'text-[#A3FF00] bg-[#A3FF00]/10' : ''
                  }`}
                whileHover={{ x: 10 }}
                whileTap={{ scale: 0.95 }}
              >
                {item.label}
              </motion.button>
            ))}

            {/* Mobile Featured Item: TrendZ Academy */}
            <Link
              to="/trendz-academy"
              className={`flex items-center gap-2 text-[#06B6D4] font-semibold py-2 px-4 rounded transition-colors ${
                isAcademyActive ? 'bg-[#06B6D4]/10' : ''
              }`}
              onClick={() => setIsMenuOpen(false)}
            >
              <span>🎓</span>
              <span>TrendZ Academy</span>
              <span className="ml-auto flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#06B6D4] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#06B6D4]"></span>
              </span>
            </Link>

            {/* Mobile Featured Item */}
            <Link
              to="/pricing-2026"
              className={`block text-[#A3FF00] font-semibold py-2 px-4 rounded transition-colors ${
                isPricingActive ? 'bg-[#A3FF00]/10' : ''
              }`}
              onClick={() => setIsMenuOpen(false)}
            >
              ✨ 2026 Glow-Up
            </Link>

            <div className="border-t border-gray-700 pt-2 mt-2">
              {additionalPages.map((page) => (
                <Link
                  key={page.href}
                  to={page.href}
                  className="block text-white hover:text-[#A3FF00] py-2 px-4 rounded transition-colors"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {page.label}
                </Link>
              ))}
            </div>
          </div>
        </motion.nav>
      </div>
    </motion.header>
  );
};

export default Header;