import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowLeft, Zap, Heart, Building, Calendar, ShoppingBag, Users, Star, CheckCircle } from 'lucide-react';
import CursorTrail from '../components/CursorTrail';
import ParticleSystem from '../components/ParticleSystem';
import SEOHead from '../components/SEOHead';

const IndustriesPage: React.FC = () => {
  const industries = [
    {
      icon: Heart,
      title: 'Healthcare',
      description: 'Building trust and credibility in healthcare through strategic digital marketing',
      color: '#10B981',
      services: [
        'Patient acquisition campaigns',
        'Medical SEO & reputation management',
        'Healthcare content marketing',
        'Compliance-focused advertising'
      ],
      clients: ['Neehal Hospital', 'Pranavayu Clinic', 'Various Healthcare Providers'],
      results: '200% average increase in patient inquiries',
      image: 'https://images.pexels.com/photos/263402/pexels-photo-263402.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      icon: Building,
      title: 'Interior Design & Architecture',
      description: 'Showcasing design excellence and attracting premium clients',
      color: '#7C3AED',
      services: [
        'Portfolio showcase websites',
        'Premium brand positioning',
        'Social media visual storytelling',
        'High-end client acquisition'
      ],
      clients: ['Hive Spaces', 'Premium Design Studios', 'Architectural Firms'],
      results: '300% growth in qualified project leads',
      image: 'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      icon: Calendar,
      title: 'Events & Entertainment',
      description: 'Creating buzz and driving bookings for memorable experiences',
      color: '#F59E0B',
      services: [
        'Event promotion campaigns',
        'Social media buzz creation',
        'Influencer partnerships',
        'Ticket sales optimization'
      ],
      clients: ['ARNA Events', 'Wedding Planners', 'Corporate Event Companies'],
      results: '400% increase in event bookings',
      image: 'https://images.pexels.com/photos/1190298/pexels-photo-1190298.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      icon: ShoppingBag,
      title: 'Retail & E-commerce',
      description: 'Driving sales and building brand loyalty in competitive markets',
      color: '#EF4444',
      services: [
        'E-commerce optimization',
        'Social commerce strategies',
        'Brand storytelling',
        'Customer retention campaigns'
      ],
      clients: ['SMT Enterprises', 'Fashion Brands', 'Local Retailers'],
      results: '250% boost in online sales',
      image: 'https://images.pexels.com/photos/230544/pexels-photo-230544.jpeg?auto=compress&cs=tinysrgb&w=400'
    }
  ];

  const testimonials = [
    {
      quote: "TrendZ Marketers understands the healthcare industry's unique challenges and delivered exceptional results.",
      author: "Dr. Neehal",
      role: "Healthcare Professional",
      industry: "Healthcare"
    },
    {
      quote: "Our interior design business transformed completely with their strategic approach and creative campaigns.",
      author: "Hive Spaces Team",
      role: "Interior Design Firm",
      industry: "Interior Design"
    },
    {
      quote: "Event bookings increased dramatically after implementing their comprehensive marketing strategy.",
      author: "ARNA Team",
      role: "Event Management",
      industry: "Events"
    }
  ];

  const stats = [
    { metric: '15+', label: 'Industries Served' },
    { metric: '500+', label: 'Successful Projects' },
    { metric: '95%', label: 'Client Retention' },
    { metric: '300%', label: 'Average Growth' }
  ];

  return (
    <>
      <SEOHead
        title="Global Industries We Serve - Specialized Marketing Solutions | TrendZ Marketers"
        description="Discover how TrendZ Marketers serves diverse industries globally with specialized digital marketing solutions across India, UK, and Europe. From healthcare to retail, we understand your industry's unique challenges."
        keywords="industries served, healthcare marketing, interior design marketing, event marketing, retail marketing, specialized digital marketing"
        canonicalUrl="/industries-we-serve"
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
                <Users className="w-10 h-10 text-[#A3FF00]" />
              </motion.div>

              <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">
                Industries We <span className="text-[#A3FF00]">Know</span> Inside-Out
              </h1>
              <p className="text-xl md:text-2xl text-gray-300 mb-6">
                Specialized Solutions for Every Sector
              </p>
              <p className="text-gray-400 text-lg max-w-3xl mx-auto">
                Every industry has its own language, challenges, and opportunities. We don't just do generic marketing—
                we speak your industry's language and understand what makes your customers tick.
              </p>
            </motion.div>

            {/* Stats */}
            <motion.div
              className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-16"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              {stats.map((stat, index) => (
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

            {/* Industries Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
              {industries.map((industry, index) => (
                <motion.div
                  key={index}
                  className="bg-gray-900/50 backdrop-blur-md border border-gray-800 rounded-2xl overflow-hidden"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.02 }}
                >
                  {/* Image */}
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={industry.image}
                      alt={industry.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                    <div className="absolute top-4 left-4">
                      <div
                        className="w-12 h-12 rounded-full flex items-center justify-center"
                        style={{ backgroundColor: `${industry.color}20` }}
                      >
                        <industry.icon className="w-6 h-6" style={{ color: industry.color }} />
                      </div>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <h3 className="text-2xl font-bold text-white mb-3">{industry.title}</h3>
                    <p className="text-gray-300 mb-4">{industry.description}</p>

                    {/* Services */}
                    <div className="mb-4">
                      <h4 className="text-white font-semibold mb-2">Our Services:</h4>
                      <ul className="space-y-1">
                        {industry.services.map((service, serviceIndex) => (
                          <li key={serviceIndex} className="flex items-center gap-2 text-sm text-gray-300">
                            <CheckCircle className="w-4 h-4 flex-shrink-0" style={{ color: industry.color }} />
                            {service}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Results */}
                    <div className="mb-4 p-3 rounded-lg" style={{ backgroundColor: `${industry.color}10` }}>
                      <div className="text-sm text-gray-400 mb-1">Typical Results:</div>
                      <div className="font-semibold" style={{ color: industry.color }}>{industry.results}</div>
                    </div>

                    {/* Clients */}
                    <div>
                      <h4 className="text-white font-semibold mb-2 text-sm">Notable Clients:</h4>
                      <div className="flex flex-wrap gap-1">
                        {industry.clients.map((client, clientIndex) => (
                          <span
                            key={clientIndex}
                            className="px-2 py-1 text-xs rounded"
                            style={{
                              backgroundColor: `${industry.color}20`,
                              color: industry.color
                            }}
                          >
                            {client}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Testimonials */}
            <motion.div
              className="mb-16"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-bold text-white text-center mb-12">
                What Our Industry <span className="text-[#A3FF00]">Leaders</span> Say
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {testimonials.map((testimonial, index) => (
                  <motion.div
                    key={index}
                    className="bg-gray-900/50 backdrop-blur-md border border-gray-800 rounded-xl p-6"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    whileHover={{ scale: 1.02 }}
                  >
                    <div className="flex items-center mb-4">
                      <Star className="w-5 h-5 text-[#A3FF00] mr-1" />
                      <Star className="w-5 h-5 text-[#A3FF00] fill-current" />
                      <Star className="w-5 h-5 text-[#A3FF00] fill-current" />
                      <Star className="w-5 h-5 text-[#A3FF00] fill-current" />
                      <Star className="w-5 h-5 text-[#A3FF00] fill-current" />
                    </div>
                    <blockquote className="text-gray-300 mb-4 italic">
                      "{testimonial.quote}"
                    </blockquote>
                    <div className="text-white font-semibold">{testimonial.author}</div>
                    <div className="text-gray-400 text-sm">{testimonial.role}</div>
                    <div className="text-[#A3FF00] text-xs mt-1">{testimonial.industry}</div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Call to Action */}
            <motion.div
              className="text-center bg-gradient-to-r from-[#A3FF00]/10 to-transparent border border-[#A3FF00]/20 rounded-2xl p-8"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold text-white mb-4">
                Ready to Transform Your Industry?
              </h2>
              <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
                Every industry has unique challenges. Let's discuss how our specialized approach
                can drive results in your specific sector.
              </p>
              <motion.a
                href="https://wa.me/919398989741?text=Hi%20TrendZ%20Marketers!%20I'm%20interested%20in%20learning%20more%20about%20your%20industry-specific%20marketing%20solutions."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#A3FF00] text-black px-8 py-4 rounded-full font-semibold hover:bg-[#A3FF00]/90 transition-all duration-300"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Zap className="w-5 h-5" />
                Discuss Your Industry Needs
              </motion.a>
            </motion.div>
          </div>
        </div>
      </div>
    </>
  );
};

export default IndustriesPage;