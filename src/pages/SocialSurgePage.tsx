import React from 'react';
import { motion } from 'framer-motion';
import { Share2, TrendingUp, Users, CheckCircle, MessageCircle, Camera } from 'lucide-react';
import ServicePageLayout from '../components/ServicePageLayout';
import ServiceContactForm from '../components/ServiceContactForm';
import SEOHead from '../components/SEOHead';

const SocialSurgePage: React.FC = () => {
  const features = [
    {
      icon: Camera,
      title: 'Content Creation',
      description: 'Viral-worthy content that stops the scroll and starts conversations across all platforms.'
    },
    {
      icon: Users,
      title: 'Community Building',
      description: 'Build engaged communities that turn followers into brand advocates and customers.'
    },
    {
      icon: TrendingUp,
      title: 'Trend Mastery',
      description: 'Stay ahead of trends and leverage viral moments to amplify your brand reach.'
    },
    {
      icon: MessageCircle,
      title: 'Engagement Strategy',
      description: 'Strategic engagement tactics that boost visibility and build meaningful connections.'
    }
  ];

  const platforms = [
    { name: 'Instagram', growth: '+250%', color: '#E4405F' },
    { name: 'TikTok', growth: '+400%', color: '#000000' },
    { name: 'LinkedIn', growth: '+180%', color: '#0077B5' },
    { name: 'Twitter', growth: '+220%', color: '#1DA1F2' },
    { name: 'YouTube', growth: '+300%', color: '#FF0000' },
    { name: 'Facebook', growth: '+150%', color: '#1877F2' }
  ];

  const process = [
    {
      step: '01',
      title: 'Social Audit',
      description: 'Complete analysis of your current social presence and competitor landscape.'
    },
    {
      step: '02',
      title: 'Content Strategy',
      description: 'Custom content calendar and strategy tailored to each platform and audience.'
    },
    {
      step: '03',
      title: 'Content Creation',
      description: 'High-quality, engaging content that aligns with your brand and resonates with your audience.'
    },
    {
      step: '04',
      title: 'Community Management',
      description: 'Active engagement, community building, and reputation management across all platforms.'
    }
  ];

  return (
    <>
      <SEOHead
        title="Social Surge - Social Media Marketing & Management Services"
        description="Go viral and stay relevant with TrendZ Marketers' social media marketing services. Expert content creation, community building, and multi-platform strategies for Instagram, TikTok, LinkedIn, and more."
        keywords="social media marketing, Instagram marketing, TikTok marketing, LinkedIn marketing, content creation, social media management, viral marketing, community building, TrendZ Marketers"
        canonicalUrl="/services/social-media-marketing"
        serviceName="Social Surge"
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
                className="inline-flex items-center justify-center w-20 h-20 bg-[#F59E0B]/20 rounded-full mb-6"
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              >
                <Share2 className="w-10 h-10 text-[#F59E0B]" />
              </motion.div>
              
              <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
                Social <span className="text-[#F59E0B]">Surge</span>
              </h1>
              <p className="text-xl md:text-2xl text-gray-300 mb-4">
                Go ViralZ. Stay Relevant.
              </p>
              <p className="text-gray-400 text-lg max-w-3xl mx-auto">
                Social media isn't just about posting—it's about creating movements. We craft content that doesn't just get likes, 
                it gets results. From viral moments to community building, we make your brand the talk of the timeline.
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
                  Why Social Surge Works
                </h2>
                <div className="space-y-4">
                  {[
                    '4.8 billion people are on social media—that\'s your audience',
                    'Social commerce is expected to reach $1.2 trillion by 2025',
                    'Brands with strong social presence see 32% more sales',
                    'User-generated content gets 28% higher engagement'
                  ].map((point, index) => (
                    <motion.div
                      key={index}
                      className="flex items-center gap-3"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.4 + index * 0.1 }}
                    >
                      <CheckCircle className="w-5 h-5 text-[#F59E0B] flex-shrink-0" />
                      <span className="text-gray-300">{point}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
              
              <div className="relative">
                <motion.div
                  className="bg-gradient-to-br from-[#F59E0B]/10 to-transparent border border-[#F59E0B]/30 rounded-2xl p-8"
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.3 }}
                >
                  <h3 className="text-2xl font-bold text-white mb-4">Social Surge Includes:</h3>
                  <ul className="space-y-3 text-gray-300">
                    <li>• Multi-platform content strategy</li>
                    <li>• Daily content creation & posting</li>
                    <li>• Community management & engagement</li>
                    <li>• Influencer collaboration campaigns</li>
                    <li>• Social media advertising</li>
                    <li>• Analytics & performance tracking</li>
                    <li>• Trend monitoring & viral optimization</li>
                  </ul>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Platform Results */}
        <section className="py-20 px-4 bg-gray-900">
          <div className="container mx-auto max-w-6xl">
            <motion.h2
              className="text-4xl font-bold text-white text-center mb-16"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              Platform Domination Results
            </motion.h2>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
              {platforms.map((platform, index) => (
                <motion.div
                  key={index}
                  className="bg-gray-800/50 backdrop-blur-md border border-gray-700 rounded-xl p-6 text-center"
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.05 }}
                >
                  <h3 className="text-white font-bold mb-2">{platform.name}</h3>
                  <div 
                    className="text-2xl font-bold mb-1"
                    style={{ color: platform.color }}
                  >
                    {platform.growth}
                  </div>
                  <div className="text-gray-400 text-sm">Avg Growth</div>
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
              Our Social Arsenal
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
                    <div className="w-12 h-12 bg-[#F59E0B]/20 rounded-full flex items-center justify-center mr-4">
                      <feature.icon className="w-6 h-6 text-[#F59E0B]" />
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
              From Zero to Viral Hero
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
                      className="w-16 h-16 bg-[#F59E0B] text-black font-bold text-xl rounded-full flex items-center justify-center mx-auto"
                      whileHover={{ scale: 1.1 }}
                    >
                      {step.step}
                    </motion.div>
                    {index < process.length - 1 && (
                      <div className="hidden lg:block absolute top-8 left-full w-full h-0.5 bg-gradient-to-r from-[#F59E0B] to-transparent"></div>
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
        <ServiceContactForm serviceName="Social Surge" serviceColor="#F59E0B" />
      </ServicePageLayout>
    </>
  );
};

export default SocialSurgePage;