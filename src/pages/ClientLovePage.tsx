import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowLeft, Heart, Star, Quote, TrendingUp, Users, Award } from 'lucide-react';
import CursorTrail from '../components/CursorTrail';
import ParticleSystem from '../components/ParticleSystem';
import SEOHead from '../components/SEOHead';

const ClientLovePage: React.FC = () => {
  const testimonials = [
    {
      id: 1,
      quote: "TrendZ Marketers completely transformed our digital presence. The results exceeded our expectations in every way.",
      author: "Hive Spaces Team",
      role: "Interior Design Firm",
      company: "Hive Spaces",
      rating: 5,
      image: "https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=100",
      results: "300% increase in qualified leads",
      category: "Interior Design"
    },
    {
      id: 2,
      quote: "Our patient base has grown significantly thanks to their strategic healthcare marketing approach. Highly recommended!",
      author: "Dr. Neehal",
      role: "Chief Medical Officer",
      company: "Neehal Hospital",
      rating: 5,
      image: "https://images.pexels.com/photos/263402/pexels-photo-263402.jpeg?auto=compress&cs=tinysrgb&w=100",
      results: "200% boost in patient inquiries",
      category: "Healthcare"
    },
    {
      id: 3,
      quote: "The team at TrendZ Marketers helped us modernize our brand and reach new markets. Their expertise is unmatched.",
      author: "SMT Team",
      role: "Business Development",
      company: "SMT Enterprises",
      rating: 5,
      image: "https://images.pexels.com/photos/3184430/pexels-photo-3184430.jpeg?auto=compress&cs=tinysrgb&w=100",
      results: "250% growth in B2B inquiries",
      category: "Manufacturing"
    },
    {
      id: 4,
      quote: "Our event business has transformed completely. We're now the preferred choice for premium events in the region.",
      author: "ARNA Team",
      role: "Event Directors",
      company: "ARNA Events",
      rating: 5,
      image: "https://images.pexels.com/photos/1190298/pexels-photo-1190298.jpeg?auto=compress&cs=tinysrgb&w=100",
      results: "400% increase in event bookings",
      category: "Events"
    },
    {
      id: 5,
      quote: "Working with TrendZ Marketers was a game-changer. Their creative approach and strategic thinking delivered amazing results.",
      author: "Tech Startup Founder",
      role: "CEO",
      company: "Innovation Labs",
      rating: 5,
      image: "https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=100",
      results: "500% increase in user acquisition",
      category: "Technology"
    },
    {
      id: 6,
      quote: "The ROI from our digital marketing campaigns has been incredible. TrendZ Marketers knows how to drive real business results.",
      author: "Retail Manager",
      role: "Marketing Director",
      company: "Fashion Forward",
      rating: 5,
      image: "https://images.pexels.com/photos/230544/pexels-photo-230544.jpeg?auto=compress&cs=tinysrgb&w=100",
      results: "350% boost in online sales",
      category: "Retail"
    }
  ];

  const stats = [
    { metric: '98%', label: 'Client Satisfaction Rate', icon: Heart },
    { metric: '500+', label: 'Happy Clients', icon: Users },
    { metric: '95%', label: 'Client Retention', icon: Award },
    { metric: '300%', label: 'Average Growth', icon: TrendingUp }
  ];

  const categories = ['All', 'Interior Design', 'Healthcare', 'Manufacturing', 'Events', 'Technology', 'Retail'];
  const [selectedCategory, setSelectedCategory] = React.useState('All');

  const filteredTestimonials = selectedCategory === 'All'
    ? testimonials
    : testimonials.filter(t => t.category === selectedCategory);

  return (
    <>
      <SEOHead
        title="Global Client Love Wall - Testimonials & Reviews | TrendZ Marketers"
        description="Read what our global clients say about TrendZ Marketers. Real testimonials and success stories from businesses across India, UK, and Europe we've helped transform and grow."
        keywords="client testimonials, reviews, success stories, client feedback, TrendZ Marketers reviews, digital marketing testimonials"
        canonicalUrl="/client-love"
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
                <Heart className="w-10 h-10 text-[#A3FF00]" />
              </motion.div>

              <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">
                Client <span className="text-[#A3FF00]">Love</span> Wall
              </h1>
              <p className="text-xl md:text-2xl text-gray-300 mb-6">
                Clients Who Got the Glow-Up
              </p>
              <p className="text-gray-400 text-lg max-w-3xl mx-auto">
                Don't just take our word for it. Here's what our clients have to say about their
                transformation journey with TrendZ Marketers. Real stories, real results, real love.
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
                    className="inline-flex items-center justify-center w-12 h-12 bg-[#A3FF00]/20 rounded-full mb-3"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  >
                    <stat.icon className="w-6 h-6 text-[#A3FF00]" />
                  </motion.div>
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

            {/* Category Filter */}
            <motion.div
              className="flex flex-wrap justify-center gap-3 mb-12"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              {categories.map((category) => (
                <motion.button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${selectedCategory === category
                      ? 'bg-[#A3FF00] text-black'
                      : 'bg-gray-800 text-gray-400 hover:bg-gray-700 hover:text-white'
                    }`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {category}
                </motion.button>
              ))}
            </motion.div>

            {/* Testimonials Grid */}
            <motion.div
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
              layout
            >
              {filteredTestimonials.map((testimonial, index) => (
                <motion.div
                  key={testimonial.id}
                  className="bg-gray-900/50 backdrop-blur-md border border-gray-800 rounded-2xl p-6"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ scale: 1.02 }}
                  layout
                >
                  {/* Rating */}
                  <div className="flex items-center mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 text-[#A3FF00] fill-current" />
                    ))}
                  </div>

                  {/* Quote */}
                  <div className="relative mb-6">
                    <Quote className="w-8 h-8 text-[#A3FF00]/30 absolute -top-2 -left-2" />
                    <p className="text-gray-300 italic pl-6">
                      {testimonial.quote}
                    </p>
                  </div>

                  {/* Author Info */}
                  <div className="flex items-center mb-4">
                    <img
                      src={testimonial.image}
                      alt={testimonial.author}
                      className="w-12 h-12 rounded-full object-cover mr-4"
                    />
                    <div>
                      <div className="text-white font-semibold">{testimonial.author}</div>
                      <div className="text-gray-400 text-sm">{testimonial.role}</div>
                      <div className="text-[#A3FF00] text-xs">{testimonial.company}</div>
                    </div>
                  </div>

                  {/* Results */}
                  <div className="bg-[#A3FF00]/10 border border-[#A3FF00]/30 rounded-lg p-3">
                    <div className="text-[#A3FF00] font-semibold text-sm mb-1">Results Achieved:</div>
                    <div className="text-white text-sm">{testimonial.results}</div>
                  </div>

                  {/* Category Badge */}
                  <div className="mt-4">
                    <span className="px-2 py-1 bg-gray-800 text-gray-400 rounded text-xs">
                      {testimonial.category}
                    </span>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            {/* CTA Section */}
            <motion.div
              className="mt-20 text-center bg-gradient-to-br from-[#A3FF00]/10 to-transparent border border-[#A3FF00]/30 rounded-2xl p-8"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h3 className="text-3xl font-bold text-white mb-4">
                Ready to Join Our <span className="text-[#A3FF00]">Success Stories</span>?
              </h3>
              <p className="text-gray-400 text-lg mb-8 max-w-2xl mx-auto">
                These clients trusted TrendZ Marketers with their brand transformation.
                Now it's your turn to experience our proven methodologies and results.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <motion.a
                  href="/#contact"
                  className="inline-flex items-center gap-2 px-8 py-4 bg-[#A3FF00] text-black font-bold rounded-full hover:bg-[#7ACC00] transition-colors"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Start Your Success Story
                  <Heart className="w-5 h-5" />
                </motion.a>

                <motion.a
                  href="/brand-glow-up-stories"
                  className="inline-flex items-center gap-2 px-8 py-4 border-2 border-[#A3FF00] text-[#A3FF00] font-bold rounded-full hover:bg-[#A3FF00] hover:text-black transition-all"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  View Case Studies
                  <TrendingUp className="w-5 h-5" />
                </motion.a>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ClientLovePage;