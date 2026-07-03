import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, ChevronLeft, ChevronRight, Award, Building } from 'lucide-react';

const Portfolio: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState('All');

  const projects = [
    {
      id: 1,
      title: 'HIVE Spaces',
      category: 'Interiors/Co-working',
      description: 'Complete identity design, launch strategy, and social media presence for premium interior design space.',
      results: 'Premium yet approachable presence across touchpoints.',
      image: '/portfolio-images/hive-spaces.png',
      // Flag to identify this specific project for iframe replacement
      useIframe: true,
      websiteUrl: 'https://www.hivespaces.in/',
      tags: ['Interior Design', 'Brand Identity', 'Social Media'],
      testimonial: {
        quote: "Premium yet approachable presence across touchpoints.",
        author: "Aditya Varma",
        role: "Founder"
      },
      partner: 'Co-founder Partnership'
    },
    {
      id: 2,
      title: 'Pranavayu Rehabilitation',
      category: 'Healthcare',
      description: 'Comprehensive brand system, patient education content, and therapy-focused marketing campaigns.',
      results: 'Education-first content improved inquiries & trust.',
      image: '/portfolio-images/pranavayu.png',
      useIframe: false,
      websiteUrl: 'https://pranavayu.life/',
      tags: ['Healthcare', 'Patient Education', 'Brand System'],
      testimonial: {
        quote: "Education-first content improved inquiries & trust.",
        author: "Dr. Harivadan Lukka",
        role: "Chief Consultant"
      }
    },
    {
      id: 3,
      title: 'Techintelli',
      category: 'IT/Technology',
      description: 'Full-stack marketing strategy with LinkedIn Account-Based Marketing for B2B tech company.',
      results: 'Clearer positioning; stronger B2B pipeline.',
      image: '/portfolio-images/techintelli.png',
      websiteUrl: 'https://www.techintelli.com/',
      tags: ['B2B Marketing', 'LinkedIn ABM', 'Tech Strategy'],
      testimonial: {
        quote: "Clearer positioning; stronger B2B pipeline.",
        author: "TBD",
        role: "Founder/CTO"
      }
    },
    {
      id: 4,
      title: 'Callensights AI',
      category: 'SaaS/AI',
      description: 'Website development, explainer content, and LinkedIn demand generation for AI SaaS platform.',
      results: 'Complex AI → simple, executive-ready storytelling.',
      image: 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=800',
      tags: ['SaaS', 'AI', 'Demand Generation'],
      testimonial: {
        quote: "Complex AI → simple, executive-ready storytelling.",
        author: "Dharas Muggu",
        role: "Founder/CEO"
      }
    },
    {
      id: 5,
      title: 'SiSu Fertility Centre',
      category: 'Healthcare',
      description: 'Sensitive educational content and FAQ development for fertility treatment center.',
      results: 'Trust-first content for a delicate category.',
      image: 'https://images.pexels.com/photos/4386467/pexels-photo-4386467.jpeg?auto=compress&cs=tinysrgb&w=800',
      tags: ['Healthcare', 'Fertility', 'Educational Content'],
      testimonial: {
        quote: "Trust-first content for a delicate category.",
        author: "Dr. Deedepya",
        role: "Medical Director"
      }
    },
    {
      id: 6,
      title: 'Yantram Medtech',
      category: 'MedTech',
      description: 'Brand development and product positioning for medical technology company.',
      results: 'Complex medtech explained clearly.',
      image: 'https://images.pexels.com/photos/3938023/pexels-photo-3938023.jpeg?auto=compress&cs=tinysrgb&w=800',
      tags: ['MedTech', 'Product Positioning', 'Brand Development'],
      testimonial: {
        quote: "Complex medtech explained clearly.",
        author: "Kanika Bansal",
        role: "Founder"
      }
    },
    {
      id: 7,
      title: 'ArborLuxe',
      category: 'Luxury Interiors',
      description: 'Visual identity, product catalog, and Instagram strategy for luxury interior design firm.',
      results: 'Editorial aesthetic for high-ticket buyers.',
      image: 'https://images.pexels.com/photos/1571453/pexels-photo-1571453.jpeg?auto=compress&cs=tinysrgb&w=800',
      tags: ['Luxury Design', 'Visual Identity', 'Instagram'],
      testimonial: {
        quote: "Editorial aesthetic for high-ticket buyers.",
        author: "TBD",
        role: "Design Director"
      }
    },
    {
      id: 8,
      title: 'SNQTECH',
      category: 'Technology',
      description: 'Complete identity design, social media strategy, and advertising campaigns for tech company.',
      results: 'Made the tech story accessible & sharp.',
      image: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=800',
      tags: ['Technology', 'Brand Identity', 'Digital Advertising'],
      testimonial: {
        quote: "Made the tech story accessible & sharp.",
        author: "Srikanth",
        role: "Founder"
      }
    },
    {
      id: 9,
      title: 'Plan A Design Studio',
      category: 'Architecture/Interiors',
      description: 'Portfolio showcase and social media system for architecture and interior design studio.',
      results: 'Design-first storytelling that sells.',
      image: 'https://images.pexels.com/photos/3184338/pexels-photo-3184338.jpeg?auto=compress&cs=tinysrgb&w=800',
      tags: ['Architecture', 'Portfolio Showcase', 'Social Media'],
      testimonial: {
        quote: "Design-first storytelling that sells.",
        author: "Siddhu",
        role: "Principal"
      }
    },
    {
      id: 10,
      title: 'Indus Hospitals',
      category: 'Healthcare',
      description: 'Awareness campaigns and doctor feature content for multi-specialty hospital.',
      results: 'Human, helpful campaigns boosted reach.',
      image: 'https://images.pexels.com/photos/4386467/pexels-photo-4386467.jpeg?auto=compress&cs=tinysrgb&w=800',
      tags: ['Healthcare', 'Awareness Campaigns', 'Doctor Features'],
      testimonial: {
        quote: "Human, helpful campaigns boosted reach.",
        author: "Sridhar Suryadevara",
        role: "MD"
      }
    },

  ];

  const categories = ['All', 'Healthcare', 'Technology', 'Interiors/Co-working'];

  const filteredProjects = selectedCategory === 'All'
    ? projects
    : projects.filter(project => project.category.includes(selectedCategory) ||
      (selectedCategory === 'Technology' && (project.category.includes('IT/Tech') || project.category.includes('SaaS/AI'))) ||
      (selectedCategory === 'Interiors/Co-working' && (project.category.includes('Interiors') || project.category.includes('Architecture'))));

  const nextProject = () => {
    setCurrentIndex((prev) => (prev + 1) % filteredProjects.length);
  };

  const prevProject = () => {
    setCurrentIndex((prev) => (prev - 1 + filteredProjects.length) % filteredProjects.length);
  };

  const currentProject = filteredProjects[currentIndex] || filteredProjects[0];

  return (
    <section className="py-20 px-4 bg-gradient-to-b from-black to-gray-900">
      <div className="container mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-5xl md:text-6xl font-bold text-white mb-4">
            Peep the <span className="text-[#A3FF00]">Work</span>.
          </h2>
          <p className="text-gray-400 text-xl max-w-3xl mx-auto mb-8">
            Every project tells a story. Here are some of our favorite success stories,
            powered by creative excellence and strategic partnerships.
          </p>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-3 mb-8">
            {categories.map((category) => (
              <motion.button
                key={category}
                onClick={() => {
                  setSelectedCategory(category);
                  setCurrentIndex(0);
                }}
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
          </div>
        </motion.div>

        {/* Main Portfolio Showcase */}
        <div className="max-w-6xl mx-auto">
          {currentProject && (
            <motion.div
              key={currentProject.id}
              className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              {/* Project Image or Iframe */}
              <motion.div
                className="relative overflow-hidden rounded-2xl group"
                whileHover={currentProject.useIframe ? {} : { scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                {currentProject.useIframe ? (
                  <div className="w-full h-96 bg-gray-900 overflow-hidden relative">
                    <iframe
                      src={currentProject.websiteUrl}
                      title={`${currentProject.title} Website`}
                      className="absolute top-0 left-0 border-none origin-top-left"
                      style={{
                        width: '200%',
                        height: '200%',
                        transform: 'scale(0.5)'
                      }}
                      loading="lazy"
                    />
                    {/* Overlay to allow clicking through to the site or just visual flair? 
                        User asked for "direct view", so we assume interaction is desired. 
                        We simply keep the badges on top. 
                    */}
                  </div>
                ) : (
                  <img
                    src={currentProject.image}
                    alt={currentProject.title}
                    loading="lazy"
                    className="w-full h-96 object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                )}

                {/* Gradient overlay - only for images to ensure text readability */}
                {!currentProject.useIframe && (
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                )}

                <div className="absolute top-4 right-4 pointer-events-none">
                  <div className="bg-[#A3FF00] text-black px-3 py-1 rounded-full text-sm font-semibold flex items-center gap-1 shadow-lg">
                    <Award className="w-4 h-4" />
                    Featured
                  </div>
                </div>

                {/* Partnership Badge */}
                {currentProject.partner && (
                  <div className="absolute top-4 left-4 pointer-events-none">
                    <div className="bg-[#7C3AED] text-white px-3 py-1 rounded-full text-sm font-semibold flex items-center gap-1 shadow-lg">
                      <Building className="w-4 h-4" />
                      {currentProject.partner}
                    </div>
                  </div>
                )}
              </motion.div>

              {/* Project Details */}
              <div className="space-y-6">
                <div>
                  <motion.p
                    className="text-[#A3FF00] font-semibold mb-2"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                  >
                    {currentProject.category}
                  </motion.p>
                  <motion.h3
                    className="text-4xl font-bold text-white mb-4"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                  >
                    {currentProject.title}
                  </motion.h3>
                  <motion.p
                    className="text-gray-300 text-lg leading-relaxed mb-6"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                  >
                    {currentProject.description}
                  </motion.p>
                </div>

                <motion.div
                  className="bg-gray-900/50 backdrop-blur-md border border-gray-800 rounded-xl p-6"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                >
                  <h4 className="text-[#A3FF00] font-semibold mb-2">Client Feedback:</h4>
                  <p className="text-white font-medium italic mb-3">"{currentProject.results}"</p>
                  <div className="text-gray-400 text-sm">
                    <span className="font-semibold text-white">{currentProject.testimonial.author}</span>
                    <span className="mx-2">•</span>
                    <span>{currentProject.testimonial.role}</span>
                  </div>
                </motion.div>

                <motion.div
                  className="flex flex-wrap gap-2"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 }}
                >
                  {currentProject.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 bg-[#A3FF00]/10 text-[#A3FF00] rounded-full text-sm border border-[#A3FF00]/30"
                    >
                      {tag}
                    </span>
                  ))}
                </motion.div>

                <motion.button
                  className="flex items-center gap-2 px-6 py-3 bg-[#A3FF00] text-black font-semibold rounded-full hover:bg-[#7ACC00] transition-colors duration-300"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7 }}
                  onClick={() => {
                    if (currentProject.websiteUrl) {
                      window.open(currentProject.websiteUrl, '_blank');
                    } else {
                      const whatsappMessage = `Hi! I'd like to learn more about the ${currentProject.title} project and how TrendZ Marketers can help my business.`;
                      const encodedMessage = encodeURIComponent(whatsappMessage);
                      window.open(`https://wa.me/918008804248?text=${encodedMessage}`, '_blank');
                    }
                  }}
                >
                  <ExternalLink className="w-4 h-4" />
                  {currentProject.websiteUrl ? 'Visit Website' : 'Discuss Similar Project'}
                </motion.button>
              </div>
            </motion.div>
          )}

          {/* Navigation */}
          <motion.div
            className="flex items-center justify-center gap-8 mt-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
          >
            <button
              onClick={prevProject}
              className="p-4 bg-gray-900/50 backdrop-blur-md border border-gray-800 rounded-full text-white hover:text-[#A3FF00] hover:border-[#A3FF00] transition-all duration-300"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <div className="flex items-center gap-2">
              {filteredProjects.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${index === currentIndex ? 'bg-[#A3FF00] scale-125' : 'bg-gray-600'
                    }`}
                />
              ))}
            </div>

            <button
              onClick={nextProject}
              className="p-4 bg-gray-900/50 backdrop-blur-md border border-gray-800 rounded-full text-white hover:text-[#A3FF00] hover:border-[#A3FF00] transition-all duration-300"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </motion.div>
        </div>

        {/* Portfolio Stats */}
        <motion.div
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="text-center">
            <div className="text-3xl font-bold text-[#A3FF00] mb-2">25+</div>
            <div className="text-gray-400 text-sm">Active Projects</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-[#A3FF00] mb-2">8+</div>
            <div className="text-gray-400 text-sm">Industries</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-[#A3FF00] mb-2">95%</div>
            <div className="text-gray-400 text-sm">Success Rate</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-[#A3FF00] mb-2">300%</div>
            <div className="text-gray-400 text-sm">Avg Growth</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Portfolio;