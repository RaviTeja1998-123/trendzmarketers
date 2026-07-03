import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowLeft, Zap, Users, Target, Award, Building, Globe, TrendingUp, Shield, Lightbulb } from 'lucide-react';
import CursorTrail from '../components/CursorTrail';
import ParticleSystem from '../components/ParticleSystem';
import SEOHead from '../components/SEOHead';

const AboutUsPage: React.FC = () => {
  const stats = [
    { label: 'Brands Transformed', value: '500+', icon: Zap },
    { label: 'Success Rate', value: '95%', icon: Target },
    { label: 'Years of Innovation', value: '8+', icon: Award },
    { label: 'Happy Clients', value: '1000+', icon: Users }
  ];

  const companyHighlights = [
    {
      icon: Globe,
      title: 'Global Reach',
      description: 'Operating across India, UK, and Europe with deep understanding of local markets and global trends.',
      color: '#A3FF00'
    },
    {
      icon: TrendingUp,
      title: 'Proven Results',
      description: 'Consistent track record of delivering measurable growth and transformation for brands across industries.',
      color: '#7C3AED'
    },
    {
      icon: Lightbulb,
      title: 'Innovation Focus',
      description: 'Cutting-edge strategies and technologies that keep our clients ahead of the competition.',
      color: '#10B981'
    },
    {
      icon: Shield,
      title: 'Trusted Partner',
      description: 'Long-term partnerships built on transparency, reliability, and exceptional service delivery.',
      color: '#F59E0B'
    }
  ];

  return (
    <>
      <SEOHead
        title="About Us - TrendZ Marketers Global Team"
        description="Learn about TrendZ Marketers - a global digital marketing agency with operations across India, UK, and Europe. Discover our mission, values, and commitment to brand transformation."
        keywords="about TrendZ Marketers, global digital marketing team, marketing agency, brand transformation company"
        canonicalUrl="/about-us"
      />

      <div className="min-h-screen bg-black relative overflow-hidden">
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
              <Link to="/" className="flex items-center space-x-2">
                <img
                  src="/trendz logo svg.svg"
                  alt="TrendZ Marketers Logo"
                  className="h-12 w-auto"
                />
              </Link>

              <Link
                to="/"
                className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                Back to Home
              </Link>
            </div>
          </div>
        </motion.header>

        {/* Main Content */}
        <div className="pt-24 px-4 pb-8">
          <div className="container mx-auto max-w-6xl">
            {/* Hero Section */}
            <motion.div
              className="text-center mb-16"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <motion.div
                className="inline-flex items-center justify-center w-16 h-16 bg-[#A3FF00]/20 rounded-full mb-6"
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              >
                <Users className="w-8 h-8 text-[#A3FF00]" />
              </motion.div>

              <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
                About TrendZ Marketers
              </h1>
              <p className="text-gray-400 text-lg max-w-3xl mx-auto">
                A global digital marketing agency transforming brands across continents.
                We combine creative excellence with strategic innovation to deliver extraordinary results.
              </p>
            </motion.div>

            {/* Stats */}
            <motion.div
              className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-16"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  className="bg-gray-900/50 backdrop-blur-md border border-gray-800 rounded-xl p-6 text-center"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.2 * index, duration: 0.5 }}
                  whileHover={{ scale: 1.05 }}
                >
                  <motion.div
                    className="inline-flex items-center justify-center w-12 h-12 bg-[#A3FF00]/20 rounded-full mb-3"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  >
                    <stat.icon className="w-6 h-6 text-[#A3FF00]" />
                  </motion.div>
                  <div className="text-3xl font-bold text-white mb-1">{stat.value}</div>
                  <div className="text-gray-400 text-sm">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>

            {/* Company Highlights */}
            <motion.div
              className="mb-16"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <div className="text-center mb-12">
                <h2 className="text-4xl font-bold text-white mb-4">
                  What Makes Us <span className="text-[#A3FF00]">Different</span>
                </h2>
                <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                  Our unique approach to digital marketing and brand transformation
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                {companyHighlights.map((highlight, index) => (
                  <motion.div
                    key={highlight.title}
                    className="relative bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-8 border border-gray-700 overflow-hidden"
                    whileHover={{ scale: 1.02, transition: { duration: 0.3 } }}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.2, duration: 0.5 }}
                  >
                    <div className="absolute top-0 right-0 w-32 h-32 rounded-full blur-3xl opacity-20" style={{ backgroundColor: highlight.color }}></div>

                    <div className="relative z-10">
                      <div className="flex items-center mb-6">
                        <div
                          className="w-16 h-16 rounded-full flex items-center justify-center text-black font-bold text-xl mr-4"
                          style={{ backgroundColor: highlight.color }}
                        >
                          <highlight.icon className="w-8 h-8" />
                        </div>
                        <div>
                          <h3 className="text-2xl font-bold text-white">{highlight.title}</h3>
                        </div>
                      </div>

                      <p className="text-gray-300 text-sm leading-relaxed">
                        {highlight.description}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Company Mission */}
            <motion.div
              className="bg-gradient-to-br from-[#A3FF00]/10 to-[#7C3AED]/10 border border-gray-700 rounded-2xl p-8 mb-8"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <div className="text-center">
                <motion.div
                  className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-[#A3FF00]/20 to-[#7C3AED]/20 rounded-full mb-6"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                >
                  <Building className="w-8 h-8 text-[#A3FF00]" />
                </motion.div>

                <h3 className="text-3xl font-bold text-white mb-4">Our Commitment</h3>
                <p className="text-gray-300 text-lg max-w-3xl mx-auto">
                  We're committed to delivering exceptional results through innovative strategies,
                  creative excellence, and unwavering dedication to our clients' success. Every project
                  is an opportunity to create something extraordinary.
                </p>
              </div>
            </motion.div>

            {/* Call to Action */}
            <motion.div
              className="text-center"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
            >
              <h3 className="text-3xl font-bold text-white mb-4">
                Ready to Experience the <span className="text-[#A3FF00]">TrendZ Difference</span>?
              </h3>
              <p className="text-gray-400 text-lg mb-6">
                Let's transform your brand with our proven strategies and creative expertise.
              </p>
              <motion.div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  to="/#contact"
                  className="inline-block px-8 py-4 bg-[#A3FF00] text-black font-bold rounded-full hover:bg-[#7ACC00] transition-colors"
                >
                  Let's Connect!
                </Link>
                <Link
                  to="/#services"
                  className="inline-block px-8 py-4 border-2 border-[#A3FF00] text-[#A3FF00] font-bold rounded-full hover:bg-[#A3FF00] hover:text-black transition-all"
                >
                  View Services
                </Link>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </>
  );
};

export default AboutUsPage;