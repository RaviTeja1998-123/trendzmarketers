import React from 'react';
import { motion } from 'framer-motion';
import { Palette, Eye, Sparkles, Layers, CheckCircle, Brush } from 'lucide-react';
import ServicePageLayout from '../components/ServicePageLayout';
import ServiceContactForm from '../components/ServiceContactForm';
import SEOHead from '../components/SEOHead';

const BrandMakeoverPage: React.FC = () => {
  const features = [
    {
      icon: Eye,
      title: 'Visual Identity Design',
      description: 'Logos, color palettes, typography, and visual systems that make your brand instantly recognizable.'
    },
    {
      icon: Layers,
      title: 'Brand Guidelines',
      description: 'Comprehensive brand books that ensure consistency across all touchpoints and platforms.'
    },
    {
      icon: Sparkles,
      title: 'Brand Positioning',
      description: 'Strategic positioning that differentiates you from competitors and resonates with your audience.'
    },
    {
      icon: Brush,
      title: 'Creative Assets',
      description: 'Complete suite of branded materials from business cards to digital assets and everything in between.'
    }
  ];

  const process = [
    {
      step: '01',
      title: 'Brand Discovery',
      description: 'Deep dive into your brand essence, values, and target audience to understand your unique story.'
    },
    {
      step: '02',
      title: 'Creative Exploration',
      description: 'Multiple design concepts and directions to find the perfect visual representation of your brand.'
    },
    {
      step: '03',
      title: 'Refinement',
      description: 'Collaborative refinement process to perfect every detail of your new brand identity.'
    },
    {
      step: '04',
      title: 'Brand Rollout',
      description: 'Complete brand implementation across all platforms and materials for a cohesive launch.'
    }
  ];

  const portfolio = [
    {
      title: 'TechNova Startup',
      description: 'Complete rebrand that helped secure $2M in funding',
      image: 'https://images.pexels.com/photos/3184430/pexels-photo-3184430.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      title: 'EcoLux Hotels',
      description: 'Sustainable luxury brand identity that increased bookings by 150%',
      image: 'https://images.pexels.com/photos/258154/pexels-photo-258154.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      title: 'UrbanFit Wellness',
      description: 'Modern fitness brand that gained 2M+ social followers',
      image: 'https://images.pexels.com/photos/1552242/pexels-photo-1552242.jpeg?auto=compress&cs=tinysrgb&w=400'
    }
  ];

  return (
    <>
      <SEOHead
        title="Brand Makeover - Logo Design & Brand Identity Services"
        description="Transform your brand with professional logo design, visual identity, and brand makeover services. Create memorable brand experiences that resonate with your audience and drive business growth."
        keywords="brand makeover, logo design, brand identity, visual identity, brand guidelines, rebranding services, brand positioning, creative design, TrendZ Marketers"
        canonicalUrl="/services/brand-design"
        serviceName="Brand Makeover"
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
                className="inline-flex items-center justify-center w-20 h-20 bg-[#7C3AED]/20 rounded-full mb-6"
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              >
                <Palette className="w-10 h-10 text-[#7C3AED]" />
              </motion.div>
              
              <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
                Brand <span className="text-[#7C3AED]">Makeover</span>
              </h1>
              <p className="text-xl md:text-2xl text-gray-300 mb-4">
                Make it SnazZ. Make it You.
              </p>
              <p className="text-gray-400 text-lg max-w-3xl mx-auto">
                Your brand is more than a logo—it's your business's personality, promise, and power. 
                We don't just design; we craft identities that stick in minds and hearts, turning casual viewers into loyal customers.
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
                  Why Your Brand Needs a Glow-Up
                </h2>
                <div className="space-y-4">
                  {[
                    'First impressions happen in 0.05 seconds—make them count',
                    'Consistent branding increases revenue by up to 23%',
                    'Strong brands command premium pricing',
                    'Visual identity builds trust and credibility instantly'
                  ].map((point, index) => (
                    <motion.div
                      key={index}
                      className="flex items-center gap-3"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.4 + index * 0.1 }}
                    >
                      <CheckCircle className="w-5 h-5 text-[#7C3AED] flex-shrink-0" />
                      <span className="text-gray-300">{point}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
              
              <div className="relative">
                <motion.div
                  className="bg-gradient-to-br from-[#7C3AED]/10 to-transparent border border-[#7C3AED]/30 rounded-2xl p-8"
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.3 }}
                >
                  <h3 className="text-2xl font-bold text-white mb-4">Makeover Includes:</h3>
                  <ul className="space-y-3 text-gray-300">
                    <li>• Logo design & brand mark creation</li>
                    <li>• Complete color palette & typography</li>
                    <li>• Brand guidelines & style guide</li>
                    <li>• Business card & stationery design</li>
                    <li>• Social media templates & assets</li>
                    <li>• Website design integration</li>
                    <li>• Brand positioning & messaging</li>
                  </ul>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-20 px-4 bg-gray-900">
          <div className="container mx-auto max-w-6xl">
            <motion.h2
              className="text-4xl font-bold text-white text-center mb-16"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              Our Creative Process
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
                    <div className="w-12 h-12 bg-[#7C3AED]/20 rounded-full flex items-center justify-center mr-4">
                      <feature.icon className="w-6 h-6 text-[#7C3AED]" />
                    </div>
                    <h3 className="text-xl font-bold text-white">{feature.title}</h3>
                  </div>
                  <p className="text-gray-300">{feature.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Portfolio Preview */}
        <section className="py-20 px-4 bg-black">
          <div className="container mx-auto max-w-6xl">
            <motion.h2
              className="text-4xl font-bold text-white text-center mb-16"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              Makeover Success Stories
            </motion.h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {portfolio.map((project, index) => (
                <motion.div
                  key={index}
                  className="group relative overflow-hidden rounded-xl"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.02 }}
                >
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <h3 className="text-xl font-bold text-white mb-2">{project.title}</h3>
                    <p className="text-gray-300 text-sm">{project.description}</p>
                  </div>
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
              From Bland to Brand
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
                      className="w-16 h-16 bg-[#7C3AED] text-white font-bold text-xl rounded-full flex items-center justify-center mx-auto"
                      whileHover={{ scale: 1.1 }}
                    >
                      {step.step}
                    </motion.div>
                    {index < process.length - 1 && (
                      <div className="hidden lg:block absolute top-8 left-full w-full h-0.5 bg-gradient-to-r from-[#7C3AED] to-transparent"></div>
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
        <ServiceContactForm serviceName="Brand Makeover" serviceColor="#7C3AED" />
      </ServicePageLayout>
    </>
  );
};

export default BrandMakeoverPage;