import React from 'react';
import { motion } from 'framer-motion';
import { FileText, Pen, Megaphone, Video, CheckCircle, BookOpen } from 'lucide-react';
import ServicePageLayout from '../components/ServicePageLayout';
import ServiceContactForm from '../components/ServiceContactForm';
import SEOHead from '../components/SEOHead';

const ContentFactoryPage: React.FC = () => {
  const features = [
    {
      icon: Pen,
      title: 'Content Strategy',
      description: 'Comprehensive content strategies that align with your brand voice and business objectives.'
    },
    {
      icon: Video,
      title: 'Multi-Format Creation',
      description: 'From blog posts to videos, podcasts to infographics—we create content that performs.'
    },
    {
      icon: Megaphone,
      title: 'PR & Media Relations',
      description: 'Strategic PR campaigns that get your brand featured in top-tier publications and media.'
    },
    {
      icon: BookOpen,
      title: 'Thought Leadership',
      description: 'Position your brand as an industry authority with expert content and insights.'
    }
  ];

  const contentTypes = [
    { type: 'Blog Articles', output: '50+ per month', icon: '📝' },
    { type: 'Video Content', output: '20+ per month', icon: '🎥' },
    { type: 'Social Posts', output: '200+ per month', icon: '📱' },
    { type: 'PR Articles', output: '10+ per month', icon: '📰' },
    { type: 'Infographics', output: '15+ per month', icon: '📊' },
    { type: 'Podcasts', output: '8+ per month', icon: '🎙️' }
  ];

  const results = [
    { metric: '500%', label: 'Content Engagement Boost' },
    { metric: '300%', label: 'Organic Traffic Increase' },
    { metric: '85%', label: 'Brand Mention Growth' },
    { metric: '24/7', label: 'Content Production' }
  ];

  const process = [
    {
      step: '01',
      title: 'Content Audit',
      description: 'Analyze your current content performance and identify opportunities for improvement.'
    },
    {
      step: '02',
      title: 'Strategy Development',
      description: 'Create a comprehensive content strategy aligned with your brand and business goals.'
    },
    {
      step: '03',
      title: 'Content Production',
      description: 'High-quality content creation across all formats and platforms with consistent output.'
    },
    {
      step: '04',
      title: 'Distribution & PR',
      description: 'Strategic content distribution and PR outreach to maximize reach and impact.'
    }
  ];

  return (
    <>
      <SEOHead
        title="Content Factory - Content Marketing & PR Services"
        description="Scale your content marketing with TrendZ Marketers' Content Factory. Professional content creation, PR campaigns, and thought leadership strategies that drive engagement and build authority."
        keywords="content marketing, content creation, PR services, thought leadership, blog writing, video content, content strategy, media relations, TrendZ Marketers"
        canonicalUrl="/services/content-marketing"
        serviceName="Content Factory"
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
                className="inline-flex items-center justify-center w-20 h-20 bg-[#10B981]/20 rounded-full mb-6"
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              >
                <FileText className="w-10 h-10 text-[#10B981]" />
              </motion.div>
              
              <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
                Content <span className="text-[#10B981]">Factory</span>
              </h1>
              <p className="text-xl md:text-2xl text-gray-300 mb-4">
                PR & Content That Hits
              </p>
              <p className="text-gray-400 text-lg max-w-3xl mx-auto">
                Content is the currency of the digital age. We don't just create content—we craft stories that resonate, 
                inform, and inspire action. From viral social posts to thought leadership articles, we make your brand the voice people listen to.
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
                  Why Content Rules Everything
                </h2>
                <div className="space-y-4">
                  {[
                    'Content marketing costs 62% less than traditional marketing',
                    'Companies that blog get 97% more links to their website',
                    'Video content is 50x more likely to drive organic search results',
                    'Consistent content increases brand awareness by 80%'
                  ].map((point, index) => (
                    <motion.div
                      key={index}
                      className="flex items-center gap-3"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.4 + index * 0.1 }}
                    >
                      <CheckCircle className="w-5 h-5 text-[#10B981] flex-shrink-0" />
                      <span className="text-gray-300">{point}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
              
              <div className="relative">
                <motion.div
                  className="bg-gradient-to-br from-[#10B981]/10 to-transparent border border-[#10B981]/30 rounded-2xl p-8"
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.3 }}
                >
                  <h3 className="text-2xl font-bold text-white mb-4">Content Factory Includes:</h3>
                  <ul className="space-y-3 text-gray-300">
                    <li>• Comprehensive content strategy</li>
                    <li>• Multi-format content creation</li>
                    <li>• SEO-optimized blog articles</li>
                    <li>• Video & multimedia production</li>
                    <li>• PR & media outreach campaigns</li>
                    <li>• Social media content calendars</li>
                    <li>• Performance tracking & optimization</li>
                  </ul>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Content Production */}
        <section className="py-20 px-4 bg-gray-900">
          <div className="container mx-auto max-w-6xl">
            <motion.h2
              className="text-4xl font-bold text-white text-center mb-16"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              Our Content Production Power
            </motion.h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {contentTypes.map((content, index) => (
                <motion.div
                  key={index}
                  className="bg-gray-800/50 backdrop-blur-md border border-gray-700 rounded-xl p-6 text-center"
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.05 }}
                >
                  <div className="text-4xl mb-4">{content.icon}</div>
                  <h3 className="text-white font-bold mb-2">{content.type}</h3>
                  <div className="text-[#10B981] font-semibold text-sm">{content.output}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Results Section */}
        <section className="py-20 px-4 bg-black">
          <div className="container mx-auto max-w-6xl">
            <motion.h2
              className="text-4xl font-bold text-white text-center mb-16"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              Content That Delivers Results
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
                    className="text-4xl md:text-5xl font-bold text-[#10B981] mb-2"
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
              Our Content Capabilities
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
                    <div className="w-12 h-12 bg-[#10B981]/20 rounded-full flex items-center justify-center mr-4">
                      <feature.icon className="w-6 h-6 text-[#10B981]" />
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
        <section className="py-20 px-4 bg-gradient-to-b from-black to-gray-900">
          <div className="container mx-auto max-w-6xl">
            <motion.h2
              className="text-4xl font-bold text-white text-center mb-16"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              From Strategy to Stories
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
                      className="w-16 h-16 bg-[#10B981] text-black font-bold text-xl rounded-full flex items-center justify-center mx-auto"
                      whileHover={{ scale: 1.1 }}
                    >
                      {step.step}
                    </motion.div>
                    {index < process.length - 1 && (
                      <div className="hidden lg:block absolute top-8 left-full w-full h-0.5 bg-gradient-to-r from-[#10B981] to-transparent"></div>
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
        <ServiceContactForm serviceName="Content Factory" serviceColor="#10B981" />
      </ServicePageLayout>
    </>
  );
};

export default ContentFactoryPage;