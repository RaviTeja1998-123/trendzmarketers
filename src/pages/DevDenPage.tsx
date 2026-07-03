import React from 'react';
import { motion } from 'framer-motion';
import { Code, Smartphone, Globe, CheckCircle, Cpu, Layers } from 'lucide-react';
import ServicePageLayout from '../components/ServicePageLayout';
import ServiceContactForm from '../components/ServiceContactForm';
import SEOHead from '../components/SEOHead';

const DevDenPage: React.FC = () => {
  const features = [
    {
      icon: Globe,
      title: 'Web Development',
      description: 'Modern, responsive websites and web applications built with cutting-edge technologies.'
    },
    {
      icon: Smartphone,
      title: 'Mobile Apps',
      description: 'Native and cross-platform mobile applications that deliver exceptional user experiences.'
    },
    {
      icon: Cpu,
      title: 'Custom Software',
      description: 'Tailored software solutions that solve complex business challenges and streamline operations.'
    },
    {
      icon: Layers,
      title: 'System Integration',
      description: 'Seamless integration of existing systems and third-party services for optimal workflow.'
    }
  ];

  const technologies = [
    { name: 'React/Next.js', expertise: '95%', icon: '⚛️' },
    { name: 'Node.js', expertise: '90%', icon: '🟢' },
    { name: 'React Native', expertise: '88%', icon: '📱' },
    { name: 'Python/Django', expertise: '85%', icon: '🐍' },
    { name: 'Cloud/AWS', expertise: '92%', icon: '☁️' },
    { name: 'AI/ML Integration', expertise: '80%', icon: '🤖' }
  ];

  const projects = [
    {
      title: 'E-commerce Platform',
      description: 'Full-stack marketplace with 1M+ users',
      image: 'https://images.pexels.com/photos/230544/pexels-photo-230544.jpeg?auto=compress&cs=tinysrgb&w=400',
      tech: ['React', 'Node.js', 'MongoDB']
    },
    {
      title: 'FinTech Mobile App',
      description: 'Secure banking app with biometric auth',
      image: 'https://images.pexels.com/photos/159888/pexels-photo-159888.jpeg?auto=compress&cs=tinysrgb&w=400',
      tech: ['React Native', 'Firebase', 'Blockchain']
    },
    {
      title: 'AI-Powered SaaS',
      description: 'Machine learning analytics platform',
      image: 'https://images.pexels.com/photos/373543/pexels-photo-373543.jpeg?auto=compress&cs=tinysrgb&w=400',
      tech: ['Python', 'TensorFlow', 'React']
    }
  ];

  const process = [
    {
      step: '01',
      title: 'Discovery & Planning',
      description: 'Comprehensive analysis of requirements, technical specifications, and project roadmap.'
    },
    {
      step: '02',
      title: 'Design & Architecture',
      description: 'System architecture design, UI/UX mockups, and technical documentation.'
    },
    {
      step: '03',
      title: 'Development & Testing',
      description: 'Agile development with continuous testing, code reviews, and quality assurance.'
    },
    {
      step: '04',
      title: 'Deployment & Support',
      description: 'Production deployment, monitoring setup, and ongoing maintenance support.'
    }
  ];

  return (
    <>
      <SEOHead
        title="Dev Den - Web Development & Mobile App Development Services"
        description="Build powerful digital solutions with TrendZ Marketers' development services. Expert web development, mobile apps, custom software, and system integration using cutting-edge technologies."
        keywords="web development, mobile app development, custom software development, React development, Node.js development, system integration, TrendZ Marketers"
        canonicalUrl="/services/web-development"
        serviceName="Dev Den"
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
                className="inline-flex items-center justify-center w-20 h-20 bg-[#8B5CF6]/20 rounded-full mb-6"
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              >
                <Code className="w-10 h-10 text-[#8B5CF6]" />
              </motion.div>
              
              <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
                Dev <span className="text-[#8B5CF6]">Den</span>
              </h1>
              <p className="text-xl md:text-2xl text-gray-300 mb-4">
                Apps & Web Stuff That Works
              </p>
              <p className="text-gray-400 text-lg max-w-3xl mx-auto">
                Code is our craft, innovation is our passion. We don't just build apps and websites—we create digital experiences 
                that solve real problems, delight users, and drive business growth. From concept to deployment, we make it work.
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
                  Why Custom Development Wins
                </h2>
                <div className="space-y-4">
                  {[
                    'Custom solutions are 3x more efficient than off-the-shelf',
                    'Tailored software reduces operational costs by 40%',
                    'Mobile apps increase customer engagement by 88%',
                    'Modern web apps load 50% faster than traditional sites'
                  ].map((point, index) => (
                    <motion.div
                      key={index}
                      className="flex items-center gap-3"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.4 + index * 0.1 }}
                    >
                      <CheckCircle className="w-5 h-5 text-[#8B5CF6] flex-shrink-0" />
                      <span className="text-gray-300">{point}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
              
              <div className="relative">
                <motion.div
                  className="bg-gradient-to-br from-[#8B5CF6]/10 to-transparent border border-[#8B5CF6]/30 rounded-2xl p-8"
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.3 }}
                >
                  <h3 className="text-2xl font-bold text-white mb-4">Dev Den Includes:</h3>
                  <ul className="space-y-3 text-gray-300">
                    <li>• Custom web application development</li>
                    <li>• Mobile app development (iOS/Android)</li>
                    <li>• API development & integration</li>
                    <li>• Database design & optimization</li>
                    <li>• Cloud deployment & scaling</li>
                    <li>• Ongoing maintenance & support</li>
                    <li>• Performance monitoring & analytics</li>
                  </ul>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Technology Stack */}
        <section className="py-20 px-4 bg-gray-900">
          <div className="container mx-auto max-w-6xl">
            <motion.h2
              className="text-4xl font-bold text-white text-center mb-16"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              Our Technology Arsenal
            </motion.h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {technologies.map((tech, index) => (
                <motion.div
                  key={index}
                  className="bg-gray-800/50 backdrop-blur-md border border-gray-700 rounded-xl p-6"
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.05 }}
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{tech.icon}</span>
                      <h3 className="text-white font-bold">{tech.name}</h3>
                    </div>
                    <span className="text-[#8B5CF6] font-semibold">{tech.expertise}</span>
                  </div>
                  <div className="w-full bg-gray-700 rounded-full h-2">
                    <motion.div
                      className="bg-[#8B5CF6] h-2 rounded-full"
                      initial={{ width: 0 }}
                      whileInView={{ width: tech.expertise }}
                      transition={{ duration: 1, delay: index * 0.1 }}
                      viewport={{ once: true }}
                    />
                  </div>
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
              Development Success Stories
            </motion.h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {projects.map((project, index) => (
                <motion.div
                  key={index}
                  className="group relative overflow-hidden rounded-xl bg-gray-800/50 backdrop-blur-md border border-gray-700"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.02 }}
                >
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-48 object-cover"
                  />
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-white mb-2">{project.title}</h3>
                    <p className="text-gray-300 text-sm mb-4">{project.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {project.tech.map((tech, techIndex) => (
                        <span
                          key={techIndex}
                          className="px-2 py-1 bg-[#8B5CF6]/20 text-[#8B5CF6] rounded text-xs"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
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
              Our Development Expertise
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
                    <div className="w-12 h-12 bg-[#8B5CF6]/20 rounded-full flex items-center justify-center mr-4">
                      <feature.icon className="w-6 h-6 text-[#8B5CF6]" />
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
              From Code to Launch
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
                      className="w-16 h-16 bg-[#8B5CF6] text-white font-bold text-xl rounded-full flex items-center justify-center mx-auto"
                      whileHover={{ scale: 1.1 }}
                    >
                      {step.step}
                    </motion.div>
                    {index < process.length - 1 && (
                      <div className="hidden lg:block absolute top-8 left-full w-full h-0.5 bg-gradient-to-r from-[#8B5CF6] to-transparent"></div>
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
        <ServiceContactForm serviceName="Dev Den" serviceColor="#8B5CF6" />
      </ServicePageLayout>
    </>
  );
};

export default DevDenPage;