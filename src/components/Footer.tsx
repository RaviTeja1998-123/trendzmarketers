import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Twitter, Instagram, Linkedin, Facebook, Building } from 'lucide-react';

const Footer: React.FC = () => {
  const socialLinks = [
    { icon: Instagram, href: 'https://www.instagram.com/trendzmarketers', label: 'Instagram' },
    { icon: Linkedin, href: 'https://www.linkedin.com/company/trend-z-marketers', label: 'LinkedIn' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Facebook, href: '#', label: 'Facebook' }
  ];

  const quickLinks = [
    { label: 'Services', href: '/#services' },
    { label: 'About', href: '/about-us' },
    { label: 'Portfolio', href: '/#portfolio' },
    { label: 'Contact', href: '/#contact' }
  ];

  const serviceLinks = [
    { label: 'Digital Marketing', href: '/services/digital-marketing' },
    { label: 'Brand Design', href: '/services/brand-design' },
    { label: 'Social Media', href: '/services/social-media-marketing' },
    { label: 'Web Development', href: '/services/web-development' }
  ];

  const resourceLinks = [
    { label: 'Glow-UpZ Matrix', href: '/glow-upz-matrix' },
    { label: 'Success Stories', href: '/brand-glow-up-stories' },
    { label: 'Industries', href: '/industries-we-serve' },
    { label: 'Client Love', href: '/client-love' },
    { label: 'TrendZ Academy', href: '/trendz-academy' }
  ];

  const legalLinks = [
    { label: 'Privacy Policy', href: '/privacy-policy' },
    { label: 'Terms of Service', href: '/terms-of-service' }
  ];

  const scrollToSection = (sectionId: string) => {
    if (sectionId.startsWith('/#')) {
      const element = document.getElementById(sectionId.replace('/#', ''));
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <footer className="relative bg-black pt-20 pb-8 overflow-hidden">
      {/* Animated City Skyline */}
      <div className="absolute bottom-0 left-0 right-0 h-32 opacity-20">
        <div className="flex items-end justify-center h-full space-x-2">
          {Array.from({ length: 20 }).map((_, i) => (
            <motion.div
              key={i}
              className="bg-gradient-to-t from-[#A3FF00] to-transparent"
              style={{
                width: Math.random() * 20 + 10,
                height: Math.random() * 80 + 20
              }}
              animate={{
                height: [
                  Math.random() * 80 + 20,
                  Math.random() * 80 + 40,
                  Math.random() * 80 + 20
                ]
              }}
              transition={{
                duration: Math.random() * 4 + 2,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
          ))}
        </div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8 mb-12">
          {/* Brand Section */}
          <motion.div
            className="lg:col-span-2"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center space-x-2 mb-4">
              <motion.img
                src="/trendz logo svg.svg"
                alt="TrendZ Marketers Logo"
                className="h-10 w-auto"
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            </div>
            
            <p className="text-gray-400 mb-6 max-w-md">
              Global digital marketing agency transforming brands across India, UK, and Europe. 
              We create movements that captivate, convert, and inspire.
            </p>
            
            <div className="bg-[#A3FF00] text-black px-4 py-2 rounded-full inline-block mb-4 font-semibold">
              🚀 Ready to Glow Up?
            </div>

            {/* Company Info */}
            <div className="mt-6 p-4 bg-gray-900/50 rounded-xl border border-gray-800">
              <h4 className="text-white font-semibold mb-2 flex items-center gap-2">
                <Building className="w-4 h-4 text-[#A3FF00]" />
                Global Operations
              </h4>
              <p className="text-gray-400 text-sm">
                Operating across multiple continents with local expertise and global perspective. 
                Serving clients from startups to enterprises across diverse industries.
              </p>
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h3 className="text-white font-bold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  {link.href.startsWith('/#') ? (
                    <motion.button
                      onClick={() => scrollToSection(link.href)}
                      className="text-gray-400 hover:text-[#A3FF00] transition-colors duration-300 text-left"
                      whileHover={{ x: 5 }}
                    >
                      {link.label}
                    </motion.button>
                  ) : (
                    <Link
                      to={link.href}
                      className="text-gray-400 hover:text-[#A3FF00] transition-colors duration-300 block"
                    >
                      {link.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Services */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <h3 className="text-white font-bold text-lg mb-4">Services</h3>
            <ul className="space-y-2">
              {serviceLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.href}
                    className="text-gray-400 hover:text-[#A3FF00] transition-colors duration-300 block"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Resources */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <h3 className="text-white font-bold text-lg mb-4">Resources</h3>
            <ul className="space-y-2">
              {resourceLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.href}
                    className="text-gray-400 hover:text-[#A3FF00] transition-colors duration-300 block"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            viewport={{ once: true }}
          >
            <h3 className="text-white font-bold text-lg mb-4">Connect</h3>
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-gray-400">
                <Mail className="w-4 h-4 text-[#A3FF00]" />
                <span className="text-sm">info@trendzmarketers.com</span>
              </div>
              <div className="flex items-center gap-3 text-gray-400">
                <Phone className="w-4 h-4 text-[#A3FF00]" />
                <span className="text-sm">+91-8008804248</span>
              </div>
              <div className="flex items-center gap-3 text-gray-400">
                <MapPin className="w-4 h-4 text-[#A3FF00]" />
                <span className="text-sm">Global Operations: India, UK, Europe</span>
              </div>
            </div>

            {/* Legal Links */}
            <div className="mt-6">
              <h4 className="text-white font-semibold text-sm mb-2">Legal</h4>
              <ul className="space-y-1">
                {legalLinks.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.href}
                      className="text-gray-400 hover:text-[#A3FF00] transition-colors duration-300 text-sm"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>

        {/* Social Links */}
        <motion.div
          className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-gray-800"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="flex items-center space-x-4 mb-4 md:mb-0">
            {socialLinks.map((social) => (
              <motion.a
                key={social.label}
                href={social.href}
                target={social.href.startsWith('http') ? '_blank' : '_self'}
                rel={social.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center text-gray-400 hover:bg-[#A3FF00] hover:text-black transition-all duration-300"
                whileHover={{ scale: 1.1, rotate: 360 }}
                whileTap={{ scale: 0.9 }}
                aria-label={`Visit our ${social.label}`}
              >
                <social.icon className="w-5 h-5" />
              </motion.a>
            ))}
          </div>

          <div className="text-center md:text-right">
            <p className="text-gray-400 text-sm mb-1">
              Global Digital Marketing Agency
            </p>
            <p className="text-gray-500 text-xs">
              © 2024 TrendZ Marketers. All rights reserved.
            </p>
          </div>
        </motion.div>

        {/* Floating Tagline */}
        <motion.div
          className="text-center mt-8"
          animate={{
            y: [0, -10, 0],
            opacity: [0.7, 1, 0.7]
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          <p className="text-[#A3FF00] text-sm font-medium">
            Your Brand's Glow-Up Starts Here ✨
          </p>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;