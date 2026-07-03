import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowLeft, Search, Palette, FileText, TrendingUp, BarChart3, ArrowRight, CheckCircle, Star } from 'lucide-react';
import CursorTrail from '../components/CursorTrail';
import ParticleSystem from '../components/ParticleSystem';
import SEOHead from '../components/SEOHead';

const GlowUpzMatrixPage: React.FC = () => {
  const matrixSteps = [
    {
      step: '01',
      title: 'PulseZ Insights',
      subtitle: 'Research & Discovery',
      description: 'Deep dive into your brand, market, and audience to understand what makes you unique and where opportunities lie.',
      icon: Search,
      color: '#A3FF00',
      details: [
        'Comprehensive brand audit',
        'Market & competitor analysis',
        'Target audience research',
        'SWOT analysis',
        'Opportunity identification'
      ]
    },
    {
      step: '02',
      title: 'Brand SnazZ',
      subtitle: 'Identity & Visual Design',
      description: 'Create a compelling brand identity that resonates with your audience and stands out in the marketplace.',
      icon: Palette,
      color: '#7C3AED',
      details: [
        'Logo & visual identity design',
        'Brand guidelines development',
        'Color palette & typography',
        'Brand voice & messaging',
        'Marketing materials design'
      ]
    },
    {
      step: '03',
      title: 'Content Factory',
      subtitle: 'Content Creation & Strategy',
      description: 'Develop engaging content that tells your story, educates your audience, and drives action.',
      icon: FileText,
      color: '#10B981',
      details: [
        'Content strategy development',
        'Blog articles & web copy',
        'Social media content',
        'Video & multimedia content',
        'PR & thought leadership'
      ]
    },
    {
      step: '04',
      title: 'Amplification',
      subtitle: 'SEO, PPC & Distribution',
      description: 'Amplify your reach through strategic SEO, targeted advertising, and multi-channel distribution.',
      icon: TrendingUp,
      color: '#F59E0B',
      details: [
        'SEO optimization',
        'PPC campaign management',
        'Social media advertising',
        'Influencer partnerships',
        'Email marketing campaigns'
      ]
    },
    {
      step: '05',
      title: 'Data Domination',
      subtitle: 'Analytics & Optimization',
      description: 'Continuously monitor, analyze, and optimize performance to maximize ROI and growth.',
      icon: BarChart3,
      color: '#EF4444',
      details: [
        'Performance tracking & analytics',
        'A/B testing & optimization',
        'ROI measurement',
        'Monthly reporting',
        'Strategy refinement'
      ]
    }
  ];

  const results = [
    { metric: '300%', label: 'Average Traffic Increase' },
    { metric: '250%', label: 'Lead Generation Boost' },
    { metric: '180%', label: 'Brand Recognition Growth' },
    { metric: '95%', label: 'Client Satisfaction Rate' }
  ];

  return (
    <>
      <SEOHead
        title="Glow-UpZ Matrix - Our Proven Brand Growth Formula | TrendZ Marketers"
        description="Discover the Glow-UpZ Matrix - TrendZ Marketers' proven 5-step formula for brand transformation. From research to optimization, see how we create brand success stories."
        keywords="Glow-UpZ Matrix, brand growth formula, digital marketing process, brand transformation, TrendZ Marketers methodology"
        canonicalUrl="/glow-upz-matrix"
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
                className="inline-flex items-center justify-center w-20 h-20 bg-[#A3FF00]/20 rounded-full mb-6"
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              >
                <Star className="w-10 h-10 text-[#A3FF00]" />
              </motion.div>

              <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">
                Glow-Up<span className="text-[#A3FF00]">Z</span>™ Matrix
              </h1>
              <p className="text-xl md:text-2xl text-gray-300 mb-6">
                Our Proven Formula for Brand Growth
              </p>
              <p className="text-gray-400 text-lg max-w-3xl mx-auto">
                The Glow-UpZ Matrix is our proprietary 5-step methodology that transforms brands from invisible to irresistible.
                It's not just a process—it's a proven system that has delivered results for hundreds of clients.
              </p>
            </motion.div>

            {/* Matrix Process */}
            <div className="space-y-16">
              {matrixSteps.map((step, index) => (
                <motion.div
                  key={index}
                  className="relative"
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.2 }}
                  viewport={{ once: true }}
                >
                  <div className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''}`}>
                    {/* Content */}
                    <div className={index % 2 === 1 ? 'lg:col-start-2' : ''}>
                      <div className="flex items-center mb-6">
                        <motion.div
                          className="w-16 h-16 rounded-full flex items-center justify-center text-black font-bold text-2xl mr-6"
                          style={{ backgroundColor: step.color }}
                          whileHover={{ scale: 1.1 }}
                        >
                          {step.step}
                        </motion.div>
                        <div>
                          <h2 className="text-3xl font-bold text-white">{step.title}</h2>
                          <p className="text-lg" style={{ color: step.color }}>{step.subtitle}</p>
                        </div>
                      </div>

                      <p className="text-gray-300 text-lg mb-6 leading-relaxed">
                        {step.description}
                      </p>

                      <ul className="space-y-3">
                        {step.details.map((detail, detailIndex) => (
                          <motion.li
                            key={detailIndex}
                            className="flex items-center gap-3"
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.1 * detailIndex }}
                            viewport={{ once: true }}
                          >
                            <CheckCircle className="w-5 h-5 flex-shrink-0" style={{ color: step.color }} />
                            <span className="text-gray-300">{detail}</span>
                          </motion.li>
                        ))}
                      </ul>
                    </div>

                    {/* Visual */}
                    <div className={index % 2 === 1 ? 'lg:col-start-1' : ''}>
                      <motion.div
                        className="relative bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-8 border border-gray-700"
                        style={{
                          background: `linear-gradient(135deg, ${step.color}15, transparent)`,
                          borderColor: `${step.color}40`
                        }}
                        whileHover={{ scale: 1.02 }}
                        transition={{ duration: 0.3 }}
                      >
                        <div className="text-center">
                          <motion.div
                            className="inline-flex items-center justify-center w-24 h-24 rounded-full mb-6"
                            style={{ backgroundColor: `${step.color}20` }}
                            animate={{ rotate: 360 }}
                            transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                          >
                            <step.icon className="w-12 h-12" style={{ color: step.color }} />
                          </motion.div>
                          <h3 className="text-2xl font-bold text-white mb-4">{step.title}</h3>
                          <p className="text-gray-300">
                            Step {step.step} in our proven methodology that delivers measurable results for every client.
                          </p>
                        </div>

                        {/* Connection Line */}
                        {index < matrixSteps.length - 1 && (
                          <div className="hidden lg:block absolute -bottom-8 left-1/2 transform -translate-x-1/2">
                            <motion.div
                              className="w-1 h-16 rounded-full"
                              style={{ backgroundColor: step.color }}
                              animate={{ scaleY: [0, 1, 0] }}
                              transition={{ duration: 2, repeat: Infinity, delay: index * 0.5 }}
                            />
                          </div>
                        )}
                      </motion.div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Results Section */}
            <motion.div
              className="mt-20 bg-gradient-to-br from-[#A3FF00]/10 to-transparent border border-[#A3FF00]/30 rounded-2xl p-8"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <div className="text-center mb-12">
                <h2 className="text-4xl font-bold text-white mb-4">
                  Matrix Results That Speak
                </h2>
                <p className="text-gray-300 text-lg">
                  The Glow-UpZ Matrix delivers consistent, measurable results across all industries
                </p>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
                {results.map((result, index) => (
                  <motion.div
                    key={index}
                    className="text-center"
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <motion.div
                      className="text-4xl md:text-5xl font-bold text-[#A3FF00] mb-2"
                      animate={{ scale: [1, 1.05, 1] }}
                      transition={{ duration: 2, repeat: Infinity, delay: index * 0.2 }}
                    >
                      {result.metric}
                    </motion.div>
                    <div className="text-gray-400 text-sm">{result.label}</div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* CTA Section */}
            <motion.div
              className="mt-16 text-center"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h3 className="text-3xl font-bold text-white mb-4">
                Ready for Your <span className="text-[#A3FF00]">Glow-Up</span>?
              </h3>
              <p className="text-gray-400 text-lg mb-8 max-w-2xl mx-auto">
                Let's apply the Glow-UpZ Matrix to your brand and create your success story.
                Our proven methodology delivers consistent results across all industries.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <motion.a
                  href="/#contact"
                  className="inline-flex items-center gap-2 px-8 py-4 bg-[#A3FF00] text-black font-bold rounded-full hover:bg-[#7ACC00] transition-colors"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Start Your Glow-Up
                  <ArrowRight className="w-5 h-5" />
                </motion.a>

                <motion.a
                  href="/brand-glow-up-stories"
                  className="inline-flex items-center gap-2 px-8 py-4 border-2 border-[#A3FF00] text-[#A3FF00] font-bold rounded-full hover:bg-[#A3FF00] hover:text-black transition-all"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  See Success Stories
                  <ArrowRight className="w-5 h-5" />
                </motion.a>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </>
  );
};

export default GlowUpzMatrixPage;