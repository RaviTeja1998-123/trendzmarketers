import React from 'react';
import { motion } from 'framer-motion';
import { Search, Target, BarChart3, Globe, CheckCircle } from 'lucide-react';
import ServicePageLayout from '../components/ServicePageLayout';
import ServiceContactForm from '../components/ServiceContactForm';
import SEOHead from '../components/SEOHead';

const DigitalDominationPage: React.FC = () => {
  const features = [
    {
      icon: Search,
      title: 'SEO Mastery',
      description: 'Dominate search results with cutting-edge SEO strategies that drive organic traffic and boost visibility.'
    },
    {
      icon: Target,
      title: 'PPC Excellence',
      description: 'Precision-targeted paid campaigns that maximize ROI and convert clicks into customers.'
    },
    {
      icon: BarChart3,
      title: 'Analytics & Insights',
      description: 'Deep data analysis and actionable insights to optimize performance and drive growth.'
    },
    {
      icon: Globe,
      title: 'Multi-Platform Reach',
      description: 'Comprehensive digital presence across all major platforms and channels.'
    }
  ];

  const process = [
    {
      step: '01',
      title: 'Digital Audit',
      description: 'Complete analysis of your current digital presence and competitive landscape.'
    },
    {
      step: '02',
      title: 'Strategy Development',
      description: 'Custom digital marketing strategy tailored to your business goals and target audience.'
    },
    {
      step: '03',
      title: 'Implementation',
      description: 'Execute campaigns across SEO, PPC, social media, and content marketing channels.'
    },
    {
      step: '04',
      title: 'Optimization',
      description: 'Continuous monitoring, testing, and optimization for maximum performance.'
    }
  ];

  const results = [
    { metric: '300%', label: 'Average Traffic Increase' },
    { metric: '150%', label: 'Lead Generation Boost' },
    { metric: '85%', label: 'Client Retention Rate' },
    { metric: '24/7', label: 'Performance Monitoring' }
  ];

  return (
    <>
      <SEOHead
        title="Global Digital Marketing Services | SEO & PPC"
        description="Dominate search results with TrendZ Marketers' global digital marketing services. Expert SEO, PPC, analytics & multi-platform strategies across India, UK, and Europe."
        keywords="global digital marketing, SEO services, PPC advertising, Google Ads, search engine marketing, digital strategy, online marketing"
        canonicalUrl="/services/digital-marketing"
        serviceName="Digital Marketing"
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
                className="inline-flex items-center justify-center w-20 h-20 bg-[#A3FF00]/20 rounded-full mb-6"
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              >
                <Search className="w-10 h-10 text-[#A3FF00]" />
              </motion.div>
              
              <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
                Digital <span className="text-[#A3FF00]">Domination</span>
              </h1>
              <p className="text-xl md:text-2xl text-gray-300 mb-4">
                Get Seen with ShareZ Strats
              </p>
              <p className="text-gray-400 text-lg max-w-3xl mx-auto">
                We don't just do digital marketing—we orchestrate digital domination. From SEO supremacy to PPC precision, 
                we make sure your brand doesn't just participate in the digital space, it owns it.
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
                  Why Digital Domination?
                </h2>
                <div className="space-y-4">
                  {[
                    'Your competitors are already online—time to outrank them',
                    'Every search is a potential customer looking for you',
                    'Digital presence = business credibility in 2024',
                    'Data-driven strategies that actually move the needle'
                  ].map((point, index) => (
                    <motion.div
                      key={index}
                      className="flex items-center gap-3"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.4 + index * 0.1 }}
                    >
                      <CheckCircle className="w-5 h-5 text-[#A3FF00] flex-shrink-0" />
                      <span className="text-gray-300">{point}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
              
              <div className="relative">
                <motion.div
                  className="bg-gradient-to-br from-[#A3FF00]/10 to-transparent border border-[#A3FF00]/30 rounded-2xl p-8"
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.3 }}
                >
                  <h3 className="text-2xl font-bold text-white mb-4">What You Get:</h3>
                  <ul className="space-y-3 text-gray-300">
                    <li>• Complete SEO optimization & strategy</li>
                    <li>• High-converting PPC campaigns</li>
                    <li>• Advanced analytics & reporting</li>
                    <li>• Content marketing that ranks</li>
                    <li>• Social media integration</li>
                    <li>• Conversion rate optimization</li>
                    <li>• Monthly strategy sessions</li>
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
              Our Digital Arsenal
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
                    <div className="w-12 h-12 bg-[#A3FF00]/20 rounded-full flex items-center justify-center mr-4">
                      <feature.icon className="w-6 h-6 text-[#A3FF00]" />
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
        <section className="py-20 px-4 bg-black">
          <div className="container mx-auto max-w-6xl">
            <motion.h2
              className="text-4xl font-bold text-white text-center mb-16"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              Our Domination Process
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
                      className="w-16 h-16 bg-[#A3FF00] text-black font-bold text-xl rounded-full flex items-center justify-center mx-auto"
                      whileHover={{ scale: 1.1 }}
                    >
                      {step.step}
                    </motion.div>
                    {index < process.length - 1 && (
                      <div className="hidden lg:block absolute top-8 left-full w-full h-0.5 bg-gradient-to-r from-[#A3FF00] to-transparent"></div>
                    )}
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">{step.title}</h3>
                  <p className="text-gray-400 text-sm">{step.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Results Section */}
        <section className="py-20 px-4 bg-gradient-to-b from-gray-900 to-black">
          <div className="container mx-auto max-w-6xl">
            <motion.h2
              className="text-4xl font-bold text-white text-center mb-16"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              Results That Speak
            </motion.h2>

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
          </div>
        </section>

        {/* Contact Form */}
        <ServiceContactForm serviceName="Digital Marketing" serviceColor="#A3FF00" />
      </ServicePageLayout>
    </>
  );
};

export default DigitalDominationPage;