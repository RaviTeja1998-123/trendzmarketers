import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowLeft, Star, Award, ArrowRight } from 'lucide-react';
import CursorTrail from '../components/CursorTrail';
import ParticleSystem from '../components/ParticleSystem';
import SEOHead from '../components/SEOHead';

const BrandGlowUpStoriesPage: React.FC = () => {
  const caseStudies = [
    {
      id: 'hivespaces',
      title: 'Hive Spaces Interior Design',
      subtitle: 'Premium Interior Design Firm',
      challenge: 'Establish digital presence and attract high-end clients',
      solution: 'Complete brand identity, premium website, and targeted social media strategy',
      results: [
        '300% increase in qualified leads',
        '250% growth in social media following',
        '150% boost in project inquiries',
        'Featured in top design publications'
      ],
      image: 'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=800',
      testimonial: {
        quote: "TrendZ Marketers transformed our digital presence completely. The results exceeded our expectations.",
        author: "Hive Spaces Team",
        role: "Interior Design Firm"
      },
      metrics: {
        traffic: '+300%',
        leads: '+250%',
        revenue: '+180%',
        engagement: '+400%'
      },
      tags: ['Interior Design', 'Premium Branding', 'Social Media'],
      color: '#7C3AED'
    },
    {
      id: 'neehal-hospital',
      title: 'Neehal Hospital',
      subtitle: 'Healthcare Excellence',
      challenge: 'Build trust and increase patient acquisition in competitive healthcare market',
      solution: 'Healthcare-focused digital marketing, reputation management, and patient education content',
      results: [
        '200% increase in patient inquiries',
        '180% growth in online appointments',
        '95% improvement in online reputation',
        'Established as leading healthcare provider'
      ],
      image: 'https://images.pexels.com/photos/263402/pexels-photo-263402.jpeg?auto=compress&cs=tinysrgb&w=800',
      testimonial: {
        quote: "Our patient base has grown significantly thanks to TrendZ Marketers' strategic approach.",
        author: "Dr. Neehal",
        role: "Chief Medical Officer"
      },
      metrics: {
        traffic: '+200%',
        leads: '+180%',
        revenue: '+150%',
        engagement: '+220%'
      },
      tags: ['Healthcare', 'Reputation Management', 'Patient Acquisition'],
      color: '#10B981'
    },
    {
      id: 'smt-enterprises',
      title: 'SMT Enterprises',
      subtitle: 'Manufacturing & Trading',
      challenge: 'Modernize brand image and expand market reach',
      solution: 'Brand modernization, B2B marketing strategy, and digital transformation',
      results: [
        '250% increase in B2B inquiries',
        '300% growth in online visibility',
        '180% boost in qualified leads',
        'Expanded to 3 new markets'
      ],
      image: 'https://images.pexels.com/photos/3184430/pexels-photo-3184430.jpeg?auto=compress&cs=tinysrgb&w=800',
      testimonial: {
        quote: "TrendZ Marketers helped us modernize our approach and reach new markets effectively.",
        author: "SMT Team",
        role: "Business Development"
      },
      metrics: {
        traffic: '+250%',
        leads: '+300%',
        revenue: '+180%',
        engagement: '+200%'
      },
      tags: ['B2B Marketing', 'Manufacturing', 'Digital Transformation'],
      color: '#F59E0B'
    },
    {
      id: 'arna-events',
      title: 'ARNA Events',
      subtitle: 'Premium Event Management',
      challenge: 'Stand out in crowded event management market',
      solution: 'Creative branding, showcase portfolio, and social proof strategy',
      results: [
        '400% increase in event bookings',
        '350% growth in social media reach',
        '200% boost in premium inquiries',
        'Became go-to choice for luxury events'
      ],
      image: 'https://images.pexels.com/photos/1190298/pexels-photo-1190298.jpeg?auto=compress&cs=tinysrgb&w=800',
      testimonial: {
        quote: "Our event business has transformed completely. We're now the preferred choice for premium events.",
        author: "ARNA Team",
        role: "Event Directors"
      },
      metrics: {
        traffic: '+400%',
        leads: '+350%',
        revenue: '+300%',
        engagement: '+450%'
      },
      tags: ['Event Management', 'Luxury Branding', 'Portfolio Showcase'],
      color: '#EF4444'
    }
  ];

  const overallStats = [
    { metric: '500+', label: 'Brands Transformed' },
    { metric: '95%', label: 'Success Rate' },
    { metric: '300%', label: 'Average Growth' },
    { metric: '1000+', label: 'Happy Clients' }
  ];

  return (
    <>
      <SEOHead
        title="Brand Glow-Up Stories - Client Success Stories | TrendZ Marketers"
        description="Discover how TrendZ Marketers transformed brands across industries. Read our client success stories and case studies showcasing real results and growth."
        keywords="client success stories, case studies, brand transformation, TrendZ Marketers results, digital marketing success"
        canonicalUrl="/brand-glow-up-stories"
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
                <Award className="w-10 h-10 text-[#A3FF00]" />
              </motion.div>

              <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">
                Brand Glow-Up <span className="text-[#A3FF00]">Stories</span>
              </h1>
              <p className="text-xl md:text-2xl text-gray-300 mb-6">
                Our Client Success Stories
              </p>
              <p className="text-gray-400 text-lg max-w-3xl mx-auto">
                Every brand has a story. Here are some of our favorite transformation tales—real clients,
                real challenges, real results. See how the Glow-UpZ Matrix works in action.
              </p>
            </motion.div>

            {/* Overall Stats */}
            <motion.div
              className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-16"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              {overallStats.map((stat, index) => (
                <motion.div
                  key={index}
                  className="text-center bg-gray-900/50 backdrop-blur-md border border-gray-800 rounded-xl p-6"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.2 * index, duration: 0.5 }}
                  whileHover={{ scale: 1.05 }}
                >
                  <motion.div
                    className="text-4xl md:text-5xl font-bold text-[#A3FF00] mb-2"
                    animate={{ scale: [1, 1.05, 1] }}
                    transition={{ duration: 2, repeat: Infinity, delay: index * 0.2 }}
                  >
                    {stat.metric}
                  </motion.div>
                  <div className="text-gray-400 text-sm">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>

            {/* Case Studies */}
            <div className="space-y-16">
              {caseStudies.map((study, index) => (
                <motion.div
                  key={study.id}
                  className="relative"
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.2 }}
                  viewport={{ once: true }}
                >
                  <div className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''}`}>
                    {/* Image */}
                    <div className={index % 2 === 1 ? 'lg:col-start-2' : ''}>
                      <motion.div
                        className="relative overflow-hidden rounded-2xl group"
                        whileHover={{ scale: 1.02 }}
                        transition={{ duration: 0.3 }}
                      >
                        <img
                          src={study.image}
                          alt={study.title}
                          className="w-full h-96 object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                        <div className="absolute top-4 right-4">
                          <div
                            className="px-3 py-1 rounded-full text-white text-sm font-semibold"
                            style={{ backgroundColor: study.color }}
                          >
                            Success Story
                          </div>
                        </div>
                      </motion.div>
                    </div>

                    {/* Content */}
                    <div className={index % 2 === 1 ? 'lg:col-start-1' : ''}>
                      <div className="space-y-6">
                        <div>
                          <h2 className="text-3xl font-bold text-white mb-2">{study.title}</h2>
                          <p className="text-lg" style={{ color: study.color }}>{study.subtitle}</p>
                        </div>

                        <div>
                          <h3 className="text-xl font-semibold text-white mb-3">The Challenge</h3>
                          <p className="text-gray-300">{study.challenge}</p>
                        </div>

                        <div>
                          <h3 className="text-xl font-semibold text-white mb-3">Our Solution</h3>
                          <p className="text-gray-300">{study.solution}</p>
                        </div>

                        <div>
                          <h3 className="text-xl font-semibold text-white mb-3">Results Delivered</h3>
                          <ul className="space-y-2">
                            {study.results.map((result, resultIndex) => (
                              <li key={resultIndex} className="flex items-center gap-3">
                                <Star className="w-5 h-5 flex-shrink-0" style={{ color: study.color }} />
                                <span className="text-gray-300">{result}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Metrics */}
                        <div className="grid grid-cols-2 gap-4 p-6 bg-gray-900/50 rounded-xl border border-gray-800">
                          <div className="text-center">
                            <div className="text-2xl font-bold" style={{ color: study.color }}>{study.metrics.traffic}</div>
                            <div className="text-gray-400 text-sm">Traffic Growth</div>
                          </div>
                          <div className="text-center">
                            <div className="text-2xl font-bold" style={{ color: study.color }}>{study.metrics.leads}</div>
                            <div className="text-gray-400 text-sm">Lead Increase</div>
                          </div>
                          <div className="text-center">
                            <div className="text-2xl font-bold" style={{ color: study.color }}>{study.metrics.revenue}</div>
                            <div className="text-gray-400 text-sm">Revenue Boost</div>
                          </div>
                          <div className="text-center">
                            <div className="text-2xl font-bold" style={{ color: study.color }}>{study.metrics.engagement}</div>
                            <div className="text-gray-400 text-sm">Engagement Up</div>
                          </div>
                        </div>

                        {/* Testimonial */}
                        <div
                          className="p-6 rounded-xl border-l-4"
                          style={{
                            backgroundColor: `${study.color}10`,
                            borderColor: study.color
                          }}
                        >
                          <p className="text-gray-300 italic mb-3">"{study.testimonial.quote}"</p>
                          <div className="text-white font-semibold">{study.testimonial.author}</div>
                          <div className="text-gray-400 text-sm">{study.testimonial.role}</div>
                        </div>

                        {/* Tags */}
                        <div className="flex flex-wrap gap-2">
                          {study.tags.map((tag) => (
                            <span
                              key={tag}
                              className="px-3 py-1 text-xs rounded-full"
                              style={{
                                backgroundColor: `${study.color}20`,
                                color: study.color
                              }}
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* CTA Section */}
            <motion.div
              className="mt-20 text-center bg-gradient-to-br from-[#A3FF00]/10 to-transparent border border-[#A3FF00]/30 rounded-2xl p-8"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h3 className="text-3xl font-bold text-white mb-4">
                Ready to Write Your <span className="text-[#A3FF00]">Success Story</span>?
              </h3>
              <p className="text-gray-400 text-lg mb-8 max-w-2xl mx-auto">
                Join hundreds of brands who've experienced the TrendZ transformation.
                Let's create your success story with our proven methodologies.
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
                  href="/glow-upz-matrix"
                  className="inline-flex items-center gap-2 px-8 py-4 border-2 border-[#A3FF00] text-[#A3FF00] font-bold rounded-full hover:bg-[#A3FF00] hover:text-black transition-all"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  See Our Process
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

export default BrandGlowUpStoriesPage;