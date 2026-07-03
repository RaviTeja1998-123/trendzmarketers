import React from 'react';
import { motion } from 'framer-motion';
import { Zap, Target, Rocket, Users, Building, Camera, Code, Network, TrendingUp, Globe, Lightbulb } from 'lucide-react';

const About: React.FC = () => {
  const stats = [
    { label: 'Brands Transformed', value: '500+', icon: Zap },
    { label: 'Success Rate', value: '95%', icon: Target },
    { label: 'Years of Innovation', value: '8+', icon: Rocket },
    { label: 'Happy Clients', value: '1000+', icon: Users }
  ];

  const companyValues = [
    {
      icon: Lightbulb,
      title: 'Innovation First',
      description: 'We stay ahead of trends and leverage cutting-edge technologies to deliver breakthrough results.',
      color: '#A3FF00'
    },
    {
      icon: Target,
      title: 'Results Driven',
      description: 'Every strategy is designed with measurable outcomes in mind. We deliver growth, not just campaigns.',
      color: '#7C3AED'
    },
    {
      icon: Globe,
      title: 'Global Perspective',
      description: 'Operating across India, UK, and Europe, we bring international best practices to every project.',
      color: '#10B981'
    },
    {
      icon: Users,
      title: 'Client Partnership',
      description: 'We don\'t just work for you—we work with you as strategic partners in your growth journey.',
      color: '#F59E0B'
    }
  ];

  const capabilities = [
    {
      icon: Camera,
      title: 'Creative Excellence',
      description: 'Award-winning creative team delivering visually stunning campaigns that capture attention and drive engagement.',
      stats: '500+ Creative Projects'
    },
    {
      icon: Code,
      title: 'Technical Innovation',
      description: 'Cutting-edge development and AI-driven solutions that keep your brand at the forefront of technology.',
      stats: '200+ Websites Built'
    },
    {
      icon: Network,
      title: 'Strategic Partnerships',
      description: 'Extensive network of industry connections and strategic partnerships that open doors to new opportunities.',
      stats: '1000+ Business Connections'
    },
    {
      icon: TrendingUp,
      title: 'Growth Expertise',
      description: 'Proven methodologies and data-driven strategies that consistently deliver measurable business growth.',
      stats: '300% Average Growth'
    }
  ];

  const industries = [
    { name: 'Healthcare', projects: '50+', icon: '🏥' },
    { name: 'Technology', projects: '40+', icon: '💻' },
    { name: 'Interior Design', projects: '30+', icon: '🏠' },
    { name: 'Events', projects: '25+', icon: '🎉' },
    { name: 'Finance', projects: '20+', icon: '💰' },
    { name: 'Beauty & Wellness', projects: '15+', icon: '✨' }
  ];

  return (
    <section className="py-20 px-4 bg-gradient-to-b from-gray-900 to-black">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-16">
          {/* Left Side - Story */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="space-y-8">
              <div>
                <motion.h2
                  className="text-5xl md:text-6xl font-bold text-white mb-6"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  Built for Bold Moves.
                  <br />
                  <span className="text-[#A3FF00]">Powered by Innovation.</span>
                </motion.h2>

                <div className="w-24 h-1 bg-[#A3FF00] mb-6"></div>
              </div>

              <motion.div
                className="space-y-6 text-gray-300 text-lg leading-relaxed"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
              >
                <p>
                  In a world where brands blend into the background, we create the ones that
                  <span className="text-[#A3FF00] font-semibold"> glow up and stand out</span>.
                  TrendZ Marketers isn't just another agency—we\'re the creative disruptors who turn
                  your brand into a movement.
                </p>

                <p>
                  With operations spanning across <span className="text-[#A3FF00] font-semibold">India, UK, and Europe</span>,
                  we bring global expertise and local insights to every project. Our team combines cutting-edge creativity
                  with strategic business acumen to deliver results that don't just meet expectations—they shatter them.
                </p>

                <p>
                  From startups to enterprises, we've transformed brands across industries,
                  creating digital experiences that captivate, convert, and inspire.
                  Your brand's glow-up journey starts here.
                </p>
              </motion.div>

              <motion.div
                className="flex flex-wrap gap-4 pt-4"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
              >
                {['Innovation', 'Strategy', 'Results', 'Growth'].map((tag) => (
                  <span
                    key={tag}
                    className="px-4 py-2 bg-[#A3FF00]/10 text-[#A3FF00] rounded-full text-sm font-medium border border-[#A3FF00]/30"
                  >
                    {tag}
                  </span>
                ))}
              </motion.div>
            </div>
          </motion.div>

          {/* Right Side - Stats */}
          <motion.div
            className="space-y-8"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  className="bg-gray-900/50 backdrop-blur-md border border-gray-800 rounded-xl p-6 text-center"
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.2 * index, duration: 0.5 }}
                  viewport={{ once: true }}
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
            </div>
          </motion.div>
        </div>

        {/* Company Values - What Drives TrendZ */}
        <motion.div
          className="mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="text-center mb-16">
            <motion.div
              className="inline-block mb-4"
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              transition={{ duration: 0.6, type: "spring" }}
              viewport={{ once: true }}
            >
              <div className="px-6 py-2 bg-[#A3FF00]/10 border border-[#A3FF00]/30 rounded-full">
                <span className="text-[#A3FF00] text-sm font-bold">OUR CORE VALUES</span>
              </div>
            </motion.div>

            <h3 className="text-5xl md:text-6xl font-black text-white mb-6">
              What Drives <span className="bg-gradient-to-r from-[#A3FF00] to-[#7ACC00] bg-clip-text text-transparent">TrendZ Marketers</span>
            </h3>
            <p className="text-gray-400 text-xl max-w-3xl mx-auto">
              Our core values and principles that guide every project and client relationship
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
            {companyValues.map((value, index) => (
              <motion.div
                key={value.title}
                className="group relative bg-gray-900/50 backdrop-blur-md border border-gray-800 rounded-3xl p-8 overflow-hidden"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.15, duration: 0.6 }}
                viewport={{ once: true }}
                whileHover={{ y: -10, scale: 1.02 }}
              >
                {/* Gradient Background Blob */}
                <motion.div
                  className="absolute -top-20 -right-20 w-40 h-40 rounded-full blur-3xl opacity-0 group-hover:opacity-30 transition-opacity duration-500"
                  style={{ backgroundColor: value.color }}
                />

                {/* Animated Border Glow */}
                <motion.div
                  className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{
                    background: `linear-gradient(135deg, ${value.color}30, transparent)`,
                    border: `1px solid ${value.color}40`
                  }}
                />

                <div className="relative z-10">
                  {/* Large Icon */}
                  <motion.div
                    className="mb-6"
                    whileHover={{ rotate: 360, scale: 1.1 }}
                    transition={{ duration: 0.6 }}
                  >
                    <div
                      className="w-20 h-20 rounded-2xl flex items-center justify-center shadow-lg"
                      style={{ backgroundColor: `${value.color}20` }}
                    >
                      <value.icon className="w-10 h-10" style={{ color: value.color }} />
                    </div>
                  </motion.div>

                  {/* Title */}
                  <h4 className="text-2xl font-bold text-white mb-4 group-hover:text-[#A3FF00] transition-colors duration-300">
                    {value.title}
                  </h4>

                  {/* Description */}
                  <p className="text-gray-400 text-sm leading-relaxed group-hover:text-gray-300 transition-colors duration-300">
                    {value.description}
                  </p>

                  {/* Decorative Line */}
                  <motion.div
                    className="mt-6 h-1 rounded-full"
                    style={{ backgroundColor: value.color }}
                    initial={{ width: 0 }}
                    whileInView={{ width: '100%' }}
                    transition={{ delay: index * 0.15 + 0.5, duration: 0.8 }}
                    viewport={{ once: true }}
                  />
                </div>

                {/* Number Badge */}
                <div className="absolute top-6 right-6 w-10 h-10 rounded-full bg-black/50 backdrop-blur-sm border border-gray-700 flex items-center justify-center">
                  <span className="text-gray-500 font-bold text-sm">{String(index + 1).padStart(2, '0')}</span>
                </div>

                {/* Hover Shine Effect */}
                <motion.div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 pointer-events-none"
                  style={{
                    background: `linear-gradient(135deg, transparent, ${value.color}10, transparent)`
                  }}
                  initial={{ x: '-100%' }}
                  whileHover={{ x: '100%' }}
                  transition={{ duration: 0.8 }}
                />
              </motion.div>
            ))}
          </div>

          {/* Bottom Accent */}
          <motion.div
            className="mt-12 text-center"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="inline-flex items-center gap-2 text-gray-500 text-sm">
              <div className="w-12 h-px bg-gradient-to-r from-transparent to-gray-700" />
              <span>Powered by Innovation & Excellence</span>
              <div className="w-12 h-px bg-gradient-to-l from-transparent to-gray-700" />
            </div>
          </motion.div>
        </motion.div>

        {/* Company Capabilities */}
        <motion.div
          className="mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="text-center mb-12">
            <h3 className="text-4xl font-bold text-white mb-4">
              Our <span className="text-[#A3FF00]">Core Capabilities</span>
            </h3>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Comprehensive expertise across all aspects of digital marketing and brand development
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {capabilities.map((capability, index) => (
              <motion.div
                key={capability.title}
                className="bg-gray-900/50 backdrop-blur-md border border-gray-800 rounded-2xl p-8"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.02 }}
              >
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-[#A3FF00]/20 rounded-full flex items-center justify-center mr-4">
                    <capability.icon className="w-6 h-6 text-[#A3FF00]" />
                  </div>
                  <h4 className="text-xl font-bold text-white">{capability.title}</h4>
                </div>
                <p className="text-gray-300 mb-4">{capability.description}</p>
                <div className="text-[#A3FF00] font-semibold text-sm">{capability.stats}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Industries We Serve */}
        <motion.div
          className="mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="text-center mb-12">
            <h3 className="text-4xl font-bold text-white mb-4">
              Industries We <span className="text-[#A3FF00]">Transform</span>
            </h3>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Specialized expertise across diverse sectors with proven track records
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {industries.map((industry, index) => (
              <motion.div
                key={industry.name}
                className="bg-gray-800/50 backdrop-blur-md border border-gray-700 rounded-xl p-6 text-center"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05 }}
              >
                <div className="text-3xl mb-3">{industry.icon}</div>
                <h4 className="text-white font-semibold text-sm mb-2">{industry.name}</h4>
                <div className="text-[#A3FF00] text-xs">{industry.projects}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Company Mission */}
        <motion.div
          className="bg-gradient-to-br from-[#A3FF00]/10 to-[#7C3AED]/10 border border-gray-700 rounded-2xl p-8"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="text-center">
            <motion.div
              className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-[#A3FF00]/20 to-[#7C3AED]/20 rounded-full mb-6"
              animate={{ rotate: 360 }}
              transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
            >
              <Building className="w-8 h-8 text-[#A3FF00]" />
            </motion.div>

            <h3 className="text-3xl font-bold text-white mb-4">Our Mission</h3>
            <p className="text-gray-300 text-lg max-w-3xl mx-auto mb-6">
              To transform businesses into brands that don't just compete—they dominate. We believe every company
              has the potential to be extraordinary, and we're here to unlock that potential through innovative
              digital marketing strategies and creative excellence.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
              <div className="text-center">
                <div className="text-[#A3FF00] font-bold text-lg mb-2">Creative Innovation</div>
                <p className="text-gray-400 text-sm">Pushing boundaries with cutting-edge design and technology</p>
              </div>
              <div className="text-center">
                <div className="text-[#7C3AED] font-bold text-lg mb-2">Strategic Excellence</div>
                <p className="text-gray-400 text-sm">Data-driven strategies that deliver measurable results</p>
              </div>
              <div className="text-center">
                <div className="text-white font-bold text-lg mb-2">Global Impact</div>
                <p className="text-gray-400 text-sm">Transforming brands across continents and cultures</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Call to Action */}
        <motion.div
          className="mt-16 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h3 className="text-3xl font-bold text-white mb-4">
            Ready to Transform Your <span className="text-[#A3FF00]">Brand</span>?
          </h3>
          <p className="text-gray-400 text-lg mb-6">
            Join hundreds of successful brands who've experienced the TrendZ difference.
          </p>
          <motion.a
            href="#contact"
            className="inline-block px-8 py-4 bg-[#A3FF00] text-black font-bold rounded-full hover:bg-[#7ACC00] transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Start Your Transformation
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};

export default About;