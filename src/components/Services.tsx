import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Search, 
  Palette, 
  Share2, 
  TrendingUp, 
  Calendar, 
  FileText, 
  Code,
  Hexagon,
  ArrowRight
} from 'lucide-react';

const Services: React.FC = () => {
  const [hoveredService, setHoveredService] = useState<number | null>(null);
  const [tappedService, setTappedService] = useState<number | null>(null);

  const services = [
    {
      id: 1,
      title: 'Digital Domination',
      subtitle: 'Get Seen with ShareZ Strats',
      description: 'SEO, PPC, the whole digital shebang',
      icon: Search,
      color: '#A3FF00',
      details: 'Strategic digital marketing that puts your brand at the forefront. We dominate search results and social feeds.',
      link: '/services/digital-marketing'
    },
    {
      id: 2,
      title: 'Brand Makeover',
      subtitle: 'Make it SnazZ. Make it You.',
      description: 'Visual Design, Identity, making you look legit',
      icon: Palette,
      color: '#7C3AED',
      details: 'Complete brand transformation from logos to guidelines. We create identities that stick and convert.',
      link: '/services/brand-design'
    },
    {
      id: 3,
      title: 'Social Surge',
      subtitle: 'Go ViralZ. Stay Relevant.',
      description: 'Content, Community, making socials the place to be',
      icon: Share2,
      color: '#F59E0B',
      details: 'Viral content strategies that build communities and drive engagement across all platforms.',
      link: '/services/social-media-marketing'
    },
    {
      id: 4,
      title: 'Strat Check',
      subtitle: 'PulseZ Insights & Consulting',
      description: 'Big brain planning, knowing what\'s next',
      icon: TrendingUp,
      color: '#EF4444',
      details: 'Data-driven strategies and market insights that keep you ahead of trends and competition.',
      link: '/services/strategic-consulting'
    },
    {
      id: 5,
      title: 'Event Magic',
      subtitle: 'IRL & Virtual Hype Moments',
      description: 'Experiences they won\'t forget',
      icon: Calendar,
      color: '#06B6D4',
      details: 'Unforgettable experiences that create buzz and build lasting connections with your audience.',
      link: '/services/event-management'
    },
    {
      id: 6,
      title: 'Content Factory',
      subtitle: 'PR & Content That Hits',
      description: 'Getting the word out, telling your story',
      icon: FileText,
      color: '#10B981',
      details: 'Compelling content and PR strategies that tell your story and get people talking.',
      link: '/services/content-marketing'
    },
    {
      id: 7,
      title: 'Dev Den',
      subtitle: 'Apps & Web Stuff That Works',
      description: 'Mobile, Web, AR - if it\'s code, we gotchu',
      icon: Code,
      color: '#8B5CF6',
      details: 'Cutting-edge development solutions from websites to mobile apps and emerging technologies.',
      link: '/services/web-development'
    }
  ];

  const handleServiceHover = (service: typeof services[0]) => {
    setHoveredService(service.id);
    // Dispatch custom event for cursor color change
    window.dispatchEvent(new CustomEvent('service-hover', {
      detail: { color: service.color }
    }));
  };

  const handleServiceLeave = () => {
    setHoveredService(null);
    // Dispatch custom event to reset cursor color
    window.dispatchEvent(new CustomEvent('service-leave'));
  };

  const handleServiceTap = (serviceId: number) => {
    setTappedService(tappedService === serviceId ? null : serviceId);
  };

  const isServiceExpanded = (serviceId: number) => {
    // On mobile, use tapped state; on desktop, use hovered state
    return window.innerWidth <= 768 ? tappedService === serviceId : hoveredService === serviceId;
  };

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
            Our Whi<span className="text-[#A3FF00]">ZZ</span> Services.
          </h2>
          <p className="text-gray-400 text-xl max-w-3xl mx-auto">
            Your complete glow-up toolkit. Each service designed to amplify your brand's presence and impact.
          </p>
          <p className="text-gray-500 text-sm mt-4 md:hidden">
            Tap on any service to learn more
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              className="relative group"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              onHoverStart={() => handleServiceHover(service)}
              onHoverEnd={handleServiceLeave}
            >
              <motion.div
                className="relative bg-gray-900/50 backdrop-blur-md border border-gray-800 rounded-2xl p-8 h-full overflow-hidden cursor-pointer touch-manipulation"
                whileHover={{ scale: 1.05, rotateY: 5 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => handleServiceTap(service.id)}
                style={{
                  background: isServiceExpanded(service.id)
                    ? `linear-gradient(135deg, ${service.color}15, transparent)` 
                    : undefined,
                  borderColor: isServiceExpanded(service.id) ? `${service.color}40` : undefined
                }}
              >
                {/* Hexagon Background */}
                <div className="absolute top-4 right-4 opacity-10">
                  <Hexagon className="w-24 h-24" style={{ color: service.color }} />
                </div>

                {/* Service Number */}
                <div className="flex items-center mb-6">
                  <motion.div
                    className="text-6xl font-bold mr-4 opacity-20"
                    style={{ color: service.color }}
                    animate={isServiceExpanded(service.id) ? { scale: 1.2 } : { scale: 1 }}
                  >
                    {service.id}
                  </motion.div>
                  <motion.div
                    className="p-3 rounded-xl"
                    style={{ backgroundColor: `${service.color}20` }}
                    animate={isServiceExpanded(service.id) ? { rotate: 360 } : { rotate: 0 }}
                    transition={{ duration: 0.5 }}
                  >
                    <service.icon className="w-8 h-8" style={{ color: service.color }} />
                  </motion.div>
                </div>

                <h3 className="text-2xl font-bold text-white mb-2" style={{ color: service.color }}>
                  {service.title}
                </h3>
                <p className="text-lg text-white font-semibold mb-3">
                  {service.subtitle}
                </p>
                <p className="text-gray-400 text-sm mb-4">
                  {service.description}
                </p>

                {/* Expanded Details */}
                <motion.div
                  className="overflow-hidden"
                  initial={false}
                  animate={{ 
                    height: isServiceExpanded(service.id) ? 'auto' : 0,
                    opacity: isServiceExpanded(service.id) ? 1 : 0
                  }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="pt-4 border-t border-gray-700">
                    <p className="text-gray-300 text-sm mb-4">
                      {service.details}
                    </p>
                    <Link
                      to={service.link}
                      className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold rounded-full border-2 transition-all duration-300 hover:scale-105"
                      style={{ 
                        borderColor: service.color,
                        color: service.color
                      }}
                      onClick={(e) => e.stopPropagation()}
                    >
                      Learn More
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </motion.div>

                {/* Mobile Tap Indicator */}
                <div className="md:hidden absolute bottom-4 right-4">
                  <motion.div
                    className="w-6 h-6 rounded-full border-2 flex items-center justify-center"
                    style={{ borderColor: service.color }}
                    animate={{ 
                      rotate: isServiceExpanded(service.id) ? 180 : 0,
                      backgroundColor: isServiceExpanded(service.id) ? service.color : 'transparent'
                    }}
                    transition={{ duration: 0.3 }}
                  >
                    <ArrowRight 
                      className="w-3 h-3 transform rotate-90" 
                      style={{ 
                        color: isServiceExpanded(service.id) ? '#000' : service.color 
                      }} 
                    />
                  </motion.div>
                </div>

                {/* Hover Glow Effect */}
                <motion.div
                  className="absolute inset-0 rounded-2xl opacity-0 pointer-events-none"
                  style={{
                    background: `radial-gradient(circle at center, ${service.color}20, transparent 70%)`
                  }}
                  animate={{ opacity: isServiceExpanded(service.id) ? 1 : 0 }}
                  transition={{ duration: 0.3 }}
                />

                {/* Enhanced Border Glow */}
                <motion.div
                  className="absolute inset-0 rounded-2xl pointer-events-none"
                  style={{
                    boxShadow: isServiceExpanded(service.id)
                      ? `0 0 30px ${service.color}40, inset 0 0 30px ${service.color}10`
                      : 'none'
                  }}
                  animate={{ 
                    opacity: isServiceExpanded(service.id) ? 1 : 0,
                    scale: isServiceExpanded(service.id) ? 1.02 : 1
                  }}
                  transition={{ duration: 0.3 }}
                />
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;