import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Sparkles, Users, Camera, CheckCircle, Music } from 'lucide-react';
import ServicePageLayout from '../components/ServicePageLayout';
import ServiceContactForm from '../components/ServiceContactForm';
import SEOHead from '../components/SEOHead';

const EventMagicPage: React.FC = () => {
  const features = [
    {
      icon: Sparkles,
      title: 'Experience Design',
      description: 'Immersive event experiences that create lasting memories and meaningful connections.'
    },
    {
      icon: Users,
      title: 'Audience Engagement',
      description: 'Interactive elements and engagement strategies that keep attendees captivated throughout.'
    },
    {
      icon: Camera,
      title: 'Content Creation',
      description: 'Professional documentation and real-time content creation for maximum social impact.'
    },
    {
      icon: Music,
      title: 'Production Excellence',
      description: 'Full-scale event production with cutting-edge technology and flawless execution.'
    }
  ];

  const eventTypes = [
    { type: 'Product Launches', impact: '500% Buzz Increase', icon: '🚀' },
    { type: 'Corporate Events', impact: '90% Satisfaction Rate', icon: '🏢' },
    { type: 'Brand Activations', impact: '2M+ Social Impressions', icon: '⚡' },
    { type: 'Virtual Events', impact: '10K+ Global Attendees', icon: '🌐' },
    { type: 'Conferences', impact: '95% Return Rate', icon: '🎯' },
    { type: 'Experiential Marketing', impact: '300% Engagement Boost', icon: '✨' }
  ];

  const process = [
    {
      step: '01',
      title: 'Vision & Concept',
      description: 'Collaborative ideation to define the event vision, goals, and unique experience elements.'
    },
    {
      step: '02',
      title: 'Strategic Planning',
      description: 'Detailed planning covering logistics, timeline, budget, and all technical requirements.'
    },
    {
      step: '03',
      title: 'Production & Setup',
      description: 'Full-scale event production with professional setup and technical coordination.'
    },
    {
      step: '04',
      title: 'Execution & Follow-up',
      description: 'Flawless event execution with real-time management and post-event analysis.'
    }
  ];

  return (
    <>
      <SEOHead
        title="Event Magic - Event Management & Experiential Marketing Services"
        description="Create unforgettable experiences with TrendZ Marketers' event management services. From product launches to corporate events, we deliver magical moments that generate buzz and build connections."
        keywords="event management, event planning, experiential marketing, product launches, corporate events, brand activations, virtual events, event production, TrendZ Marketers"
        canonicalUrl="/services/event-management"
        serviceName="Event Magic"
      />
      
      <ServicePageLayout>
        {/* Hero Section */}
        <section className="py-20 px-4 bg-gradient-to-b from-black to-gray-900">
          <div className="container mx-auto max-w-6xl">
            <motion.div
              className="text-center mb-16"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <motion.div
                className="inline-flex items-center justify-center w-20 h-20 bg-[#06B6D4]/20 rounded-full mb-6"
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              >
                <Calendar className="w-10 h-10 text-[#06B6D4]" />
              </motion.div>
              
              <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
                Event <span className="text-[#06B6D4]">Magic</span>
              </h1>
              <p className="text-xl md:text-2xl text-gray-300 mb-4">
                IRL & Virtual Hype Moments
              </p>
              <p className="text-gray-400 text-lg max-w-3xl mx-auto">
                Events aren't just gatherings—they're brand experiences that create buzz, build communities, and generate memories. 
                We craft moments that people don't just attend, they remember, share, and talk about long after they're over.
              </p>
            </motion.div>

            <motion.div
              className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <div>
                <h2 className="text-3xl font-bold text-white mb-6">
                  Why Events Create Magic
                </h2>
                <div className="space-y-4">
                  {[
                    'Live events generate 70% more brand recall than digital ads',
                    'Event marketing has the highest ROI of all marketing channels',
                    '95% of marketers believe events provide valuable opportunities',
                    'Experiential marketing creates 2x more brand loyalty'
                  ].map((point, index) => (
                    <motion.div
                      key={index}
                      className="flex items-center gap-3"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.4 + index * 0.1 }}
                    >
                      <CheckCircle className="w-5 h-5 text-[#06B6D4] flex-shrink-0" />
                      <span className="text-gray-300">{point}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
              
              <div className="relative">
                <motion.div
                  className="bg-gradient-to-br from-[#06B6D4]/10 to-transparent border border-[#06B6D4]/30 rounded-2xl p-8"
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.3 }}
                >
                  <h3 className="text-2xl font-bold text-white mb-4">Event Magic Includes:</h3>
                  <ul className="space-y-3 text-gray-300">
                    <li>• Complete event concept & design</li>
                    <li>• Venue selection & management</li>
                    <li>• Full production & technical setup</li>
                    <li>• Content creation & documentation</li>
                    <li>• Social media integration</li>
                    <li>• Guest experience management</li>
                    <li>• Post-event analysis & reporting</li>
                  </ul>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Event Types */}
        <section className="py-20 px-4 bg-gray-900">
          <div className="container mx-auto max-w-6xl">
            <motion.h2
              className="text-4xl font-bold text-white text-center mb-16"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              Events That Create Impact
            </motion.h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {eventTypes.map((event, index) => (
                <motion.div
                  key={index}
                  className="bg-gray-800/50 backdrop-blur-md border border-gray-700 rounded-xl p-6 text-center"
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.05 }}
                >
                  <div className="text-4xl mb-4">{event.icon}</div>
                  <h3 className="text-white font-bold mb-2">{event.type}</h3>
                  <div className="text-[#06B6D4] font-semibold text-sm">{event.impact}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-20 px-4 bg-black">
          <div className="container mx-auto max-w-6xl">
            <motion.h2
              className="text-4xl font-bold text-white text-center mb-16"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              Our Event Expertise
            </motion.h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  className="bg-gray-800/50 backdrop-blur-md border border-gray-700 rounded-xl p-6"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.02 }}
                >
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 bg-[#06B6D4]/20 rounded-full flex items-center justify-center mr-4">
                      <feature.icon className="w-6 h-6 text-[#06B6D4]" />
                    </div>
                    <h3 className="text-xl font-bold text-white">{feature.title}</h3>
                  </div>
                  <p className="text-gray-300">{feature.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Process Section */}
        <section className="py-20 px-4 bg-gradient-to-b from-gray-900 to-black">
          <div className="container mx-auto max-w-6xl">
            <motion.h2
              className="text-4xl font-bold text-white text-center mb-16"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              From Concept to Magic
            </motion.h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {process.map((step, index) => (
                <motion.div
                  key={index}
                  className="text-center"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <div className="relative mb-6">
                    <motion.div
                      className="w-16 h-16 bg-[#06B6D4] text-black font-bold text-xl rounded-full flex items-center justify-center mx-auto"
                      whileHover={{ scale: 1.1 }}
                    >
                      {step.step}
                    </motion.div>
                    {index < process.length - 1 && (
                      <div className="hidden lg:block absolute top-8 left-full w-full h-0.5 bg-gradient-to-r from-[#06B6D4] to-transparent"></div>
                    )}
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">{step.title}</h3>
                  <p className="text-gray-400 text-sm">{step.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Form */}
        <ServiceContactForm serviceName="Event Magic" serviceColor="#06B6D4" />
      </ServicePageLayout>
    </>
  );
};

export default EventMagicPage;