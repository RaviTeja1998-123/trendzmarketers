import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, Brain, Target, BarChart3, CheckCircle, Compass } from 'lucide-react';
import ServicePageLayout from '../components/ServicePageLayout';
import ServiceContactForm from '../components/ServiceContactForm';
import SEOHead from '../components/SEOHead';

const StratCheckPage: React.FC = () => {
  const features = [
    {
      icon: Brain,
      title: 'Market Intelligence',
      description: 'Deep market analysis and competitive intelligence to identify opportunities and threats.'
    },
    {
      icon: Target,
      title: 'Strategic Planning',
      description: 'Comprehensive strategic roadmaps that align with your business goals and market realities.'
    },
    {
      icon: BarChart3,
      title: 'Data Analytics',
      description: 'Advanced analytics and insights that turn data into actionable strategic decisions.'
    },
    {
      icon: Compass,
      title: 'Future Forecasting',
      description: 'Trend prediction and scenario planning to keep you ahead of market changes.'
    }
  ];

  const insights = [
    { metric: '95%', label: 'Strategy Success Rate' },
    { metric: '3x', label: 'Average ROI Improvement' },
    { metric: '50+', label: 'Industries Analyzed' },
    { metric: '24/7', label: 'Market Monitoring' }
  ];

  const process = [
    {
      step: '01',
      title: 'Business Audit',
      description: 'Comprehensive analysis of your current business position, strengths, and opportunities.'
    },
    {
      step: '02',
      title: 'Market Research',
      description: 'Deep dive into market trends, competitor analysis, and customer behavior patterns.'
    },
    {
      step: '03',
      title: 'Strategy Development',
      description: 'Custom strategic framework and actionable roadmap tailored to your business goals.'
    },
    {
      step: '04',
      title: 'Implementation Support',
      description: 'Ongoing guidance and optimization to ensure successful strategy execution.'
    }
  ];

  return (
    <>
      <SEOHead
        title="Strat Check - Strategic Consulting & Business Intelligence Services"
        description="Get strategic insights and business intelligence with TrendZ Marketers' consulting services. Market analysis, competitive intelligence, and data-driven strategies that drive growth and success."
        keywords="strategic consulting, business strategy, market analysis, competitive intelligence, business consulting, strategic planning, market research, data analytics, TrendZ Marketers"
        canonicalUrl="/services/strategic-consulting"
        serviceName="Strat Check"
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
                className="inline-flex items-center justify-center w-20 h-20 bg-[#EF4444]/20 rounded-full mb-6"
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              >
                <TrendingUp className="w-10 h-10 text-[#EF4444]" />
              </motion.div>
              
              <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
                Strat <span className="text-[#EF4444]">Check</span>
              </h1>
              <p className="text-xl md:text-2xl text-gray-300 mb-4">
                PulseZ Insights & Consulting
              </p>
              <p className="text-gray-400 text-lg max-w-3xl mx-auto">
                Strategy isn't just planning—it's predicting the future and positioning your brand to win. 
                We don't just analyze what is; we anticipate what's next and build strategies that keep you three steps ahead.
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
                  Why Strategic Thinking Wins
                </h2>
                <div className="space-y-4">
                  {[
                    'Companies with clear strategies are 12x more likely to succeed',
                    'Strategic planning increases profitability by 30% on average',
                    'Data-driven decisions reduce business risks by 60%',
                    'Future-focused brands outperform competitors by 2.5x'
                  ].map((point, index) => (
                    <motion.div
                      key={index}
                      className="flex items-center gap-3"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.4 + index * 0.1 }}
                    >
                      <CheckCircle className="w-5 h-5 text-[#EF4444] flex-shrink-0" />
                      <span className="text-gray-300">{point}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
              
              <div className="relative">
                <motion.div
                  className="bg-gradient-to-br from-[#EF4444]/10 to-transparent border border-[#EF4444]/30 rounded-2xl p-8"
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.3 }}
                >
                  <h3 className="text-2xl font-bold text-white mb-4">Strat Check Includes:</h3>
                  <ul className="space-y-3 text-gray-300">
                    <li>• Comprehensive business audit</li>
                    <li>• Market & competitor analysis</li>
                    <li>• Strategic roadmap development</li>
                    <li>• Performance metrics & KPIs</li>
                    <li>• Risk assessment & mitigation</li>
                    <li>• Implementation guidance</li>
                    <li>• Quarterly strategy reviews</li>
                  </ul>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Insights Section */}
        <section className="py-20 px-4 bg-gray-900">
          <div className="container mx-auto max-w-6xl">
            <motion.h2
              className="text-4xl font-bold text-white text-center mb-16"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              Strategic Impact Metrics
            </motion.h2>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
              {insights.map((insight, index) => (
                <motion.div
                  key={index}
                  className="text-center"
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <motion.div
                    className="text-4xl md:text-5xl font-bold text-[#EF4444] mb-2"
                    animate={{ scale: [1, 1.05, 1] }}
                    transition={{ duration: 2, repeat: Infinity, delay: index * 0.2 }}
                  >
                    {insight.metric}
                  </motion.div>
                  <div className="text-gray-400 text-sm">{insight.label}</div>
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
              Strategic Capabilities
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
                    <div className="w-12 h-12 bg-[#EF4444]/20 rounded-full flex items-center justify-center mr-4">
                      <feature.icon className="w-6 h-6 text-[#EF4444]" />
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
              Strategic Development Process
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
                      className="w-16 h-16 bg-[#EF4444] text-white font-bold text-xl rounded-full flex items-center justify-center mx-auto"
                      whileHover={{ scale: 1.1 }}
                    >
                      {step.step}
                    </motion.div>
                    {index < process.length - 1 && (
                      <div className="hidden lg:block absolute top-8 left-full w-full h-0.5 bg-gradient-to-r from-[#EF4444] to-transparent"></div>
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
        <ServiceContactForm serviceName="Strat Check" serviceColor="#EF4444" />
      </ServicePageLayout>
    </>
  );
};

export default StratCheckPage;