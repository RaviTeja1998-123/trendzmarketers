import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import {
  ArrowRight, Check, ChevronDown,
  Camera, Rocket, Search, Bot, Globe, Instagram, BarChart3,
  Sparkles, Zap, TrendingUp, Shield, Users, Target,
  Smartphone, MessageSquare, Crown, Layers, Play,
  ArrowUpRight, Gift, Compass, Lightbulb, Palette, Settings, LineChart
} from 'lucide-react';
import SEOHead from '../components/SEOHead';
import Header from '../components/Header';
import Footer from '../components/Footer';
import CursorTrail from '../components/CursorTrail';
import ParticleSystem from '../components/ParticleSystem';
import './PricingExperience.css';

// ─── WhatsApp Configuration ─────────────────────────────────────────────────────
const WHATSAPP_NUMBER = '918008804248';

function getWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

interface UseCounterOptions {
  end: number;
  duration?: number;
  startOnView?: boolean;
  enabled?: boolean;
}

function useCounter({ end, duration = 2000, startOnView = true, enabled = true }: UseCounterOptions) {
  const [count, setCount] = useState(0);
  const [hasStarted, setHasStarted] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  useEffect(() => {
    if (!enabled || !startOnView || !isInView || hasStarted) return;
    setHasStarted(true);
    const startTime = performance.now();
    const animate = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * end));
      if (progress < 1) requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
  }, [isInView, end, duration, startOnView, hasStarted, enabled]);

  return { count, ref };
}

// ─── Section Wrapper ────────────────────────────────────────────────────────────
const Section: React.FC<{
  children: React.ReactNode;
  className?: string;
  id?: string;
}> = ({ children, className = '', id }) => {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <motion.section
      ref={ref}
      id={id}
      className={`pricing-section relative ${className}`}
      initial={{ opacity: 0 }}
      animate={isInView ? { opacity: 1 } : {}}
      transition={{ duration: 0.8 }}
    >
      {children}
    </motion.section>
  );
};

// ─── Stagger Reveal Container ───────────────────────────────────────────────────
const staggerContainer = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.1 }
  }
};

const staggerItem = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.23, 1, 0.32, 1] } }
};

// ─── Pricing Card Component ─────────────────────────────────────────────────────
const PricingCard: React.FC<{
  title: string;
  price: string;
  priceNum?: number;
  period?: string;
  features: string[];
  popular?: boolean;
  bestFor?: string;
  delay?: number;
  ctaLabel?: string;
  ctaMessage?: string;
}> = ({ title, price, priceNum, period = '/month', features, popular, bestFor, delay = 0, ctaLabel = 'Get Started', ctaMessage }) => {
  const waMessage = ctaMessage || `Hi TrendZ Team 👋\n\nI'm interested in your ${title}.\n\nPlease share the details, onboarding process, and next steps.\n\nLooking forward to hearing from you.`;
  const waUrl = getWhatsAppUrl(waMessage);
  const cardRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(cardRef, { once: true, margin: '-60px' });
  const counter = useCounter({
    end: priceNum || 0,
    duration: 1800,
    enabled: priceNum !== undefined && priceNum !== null
  });

  return (
    <motion.div
      ref={cardRef}
      className={`pricing-card-glow pricing-card-inner-glow ${popular ? 'pricing-card-popular' : ''} p-6 md:p-8 flex flex-col h-full`}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay, ease: [0.23, 1, 0.32, 1] }}
      whileHover={{ y: -12, transition: { duration: 0.3 } }}
    >
      {popular && (
        <div className="pricing-badge-glow inline-flex items-center gap-1.5 px-3 py-1 bg-[#A3FF00] text-black text-xs font-bold rounded-full mb-4 self-start">
          <Crown className="w-3 h-3" />
          MOST POPULAR
        </div>
      )}

      <h3 className="text-xl font-bold text-white mb-2">{title}</h3>

      {bestFor && (
        <p className="text-xs text-gray-500 mb-4 uppercase tracking-wider">Best For: {bestFor}</p>
      )}

      <div className="mb-6" ref={counter.ref}>
        <span className="text-4xl md:text-5xl font-black text-white pricing-counter">
          ₹{priceNum ? counter.count.toLocaleString('en-IN') : price}
        </span>
        {period && <span className="text-gray-500 text-sm ml-1">{period}</span>}
      </div>

      <ul className="space-y-3 mb-8 flex-grow">
        {features.map((f, i) => (
          <motion.li
            key={i}
            className="flex items-start gap-2.5 text-sm text-gray-300"
            initial={{ opacity: 0, x: -10 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: delay + 0.3 + i * 0.05 }}
          >
            <Check className="w-4 h-4 text-[#A3FF00] flex-shrink-0 mt-0.5" />
            <span>{f}</span>
          </motion.li>
        ))}
      </ul>

      <motion.a
        href={waUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="pricing-btn-shine inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#A3FF00]/10 border border-[#A3FF00]/30 text-[#A3FF00] font-semibold rounded-full hover:bg-[#A3FF00] hover:text-black transition-all duration-300 text-sm"
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
      >
        {ctaLabel}
        <ArrowRight className="w-4 h-4" />
      </motion.a>
    </motion.div>
  );
};

// ─── Section Heading Component ──────────────────────────────────────────────────
const SectionHeading: React.FC<{
  badge?: string;
  title: React.ReactNode;
  subtitle?: string;
}> = ({ badge, title, subtitle }) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <motion.div
      ref={ref}
      className="text-center mb-12 md:mb-16"
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7 }}
    >
      {badge && (
        <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#A3FF00]/10 border border-[#A3FF00]/20 rounded-full mb-6">
          <div className="w-1.5 h-1.5 bg-[#A3FF00] rounded-full" />
          <span className="text-xs font-semibold text-[#A3FF00] uppercase tracking-wider">{badge}</span>
        </div>
      )}
      <h2 className="text-3xl md:text-5xl lg:text-6xl font-black text-white mb-4 leading-tight">{title}</h2>
      {subtitle && <p className="text-gray-400 text-lg max-w-2xl mx-auto">{subtitle}</p>}
    </motion.div>
  );
};

// ─── Fee Table Component ────────────────────────────────────────────────────────
const FeeTable: React.FC<{
  rows: { spend: string; fee: string }[];
}> = ({ rows }) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <motion.div
      ref={ref}
      className="pricing-card-glow p-6 md:p-8"
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7 }}
    >
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-white/10">
              <th className="text-left text-xs text-gray-500 uppercase tracking-wider pb-3 font-semibold">Monthly Ad Spend</th>
              <th className="text-right text-xs text-gray-500 uppercase tracking-wider pb-3 font-semibold">Management Fee</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row, i) => (
              <motion.tr
                key={i}
                className="pricing-table-row border-b border-white/5"
                initial={{ opacity: 0, x: -20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.1 * i }}
              >
                <td className="py-3 text-gray-300 text-sm">{row.spend}</td>
                <td className="py-3 text-right text-white font-semibold text-sm">{row.fee}</td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
};

// ─── FAQ Item Component ─────────────────────────────────────────────────────────
const FAQItem: React.FC<{
  question: string;
  answer: string;
  isOpen: boolean;
  onToggle: () => void;
}> = ({ question, answer, isOpen, onToggle }) => (
  <motion.div
    className="pricing-card-glow mb-3 cursor-pointer"
    onClick={onToggle}
    whileHover={{ scale: 1.005 }}
    transition={{ duration: 0.2 }}
  >
    <div className="flex items-center justify-between p-5">
      <h4 className="text-white font-semibold text-sm md:text-base pr-4">{question}</h4>
      <motion.div
        animate={{ rotate: isOpen ? 180 : 0 }}
        transition={{ duration: 0.3 }}
        className="flex-shrink-0"
      >
        <ChevronDown className="w-5 h-5 text-[#A3FF00]" />
      </motion.div>
    </div>
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
        >
          <p className="px-5 pb-5 text-gray-400 text-sm leading-relaxed">{answer}</p>
        </motion.div>
      )}
    </AnimatePresence>
  </motion.div>
);


// ─── Constants & Child Components for Loops (Hook Correction) ───────────────────

const SHOOT_ITEMS = [
  {
    title: 'Basic Shoot',
    price: '5,000',
    priceNum: 5000,
    period: '/day',
    icon: Smartphone,
    features: ['Mobile Videography', 'Basic Lighting Setup'],
  },
  {
    title: 'Professional Shoot',
    price: '10,000',
    priceNum: 10000,
    period: '/day',
    icon: Camera,
    features: ['DSLR Production', 'Professional Lighting', 'Social Media Content Creation'],
  },
  {
    title: 'Premium Commercial',
    price: '15,000 – 30,000',
    period: '/day',
    icon: Play,
    features: ['Multi-Camera Setup', 'Advanced Lighting', 'Drone Coverage (If Required)', 'Commercial Production Support'],
  },
];

interface ShootCardProps {
  item: typeof SHOOT_ITEMS[number];
  index: number;
}

const ShootCard: React.FC<ShootCardProps> = ({ item, index }) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });
  return (
    <motion.div
      ref={ref}
      className="pricing-card-glow pricing-card-inner-glow p-6 md:p-8 flex flex-col justify-between h-full"
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.1 }}
      whileHover={{ y: -10 }}
    >
      <div>
        <div className="w-14 h-14 bg-[#A3FF00]/10 rounded-2xl flex items-center justify-center mb-5">
          <item.icon className="w-7 h-7 text-[#A3FF00]" />
        </div>
        <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
        <div className="mb-5">
          <span className="text-3xl font-black text-white">₹{item.price}</span>
          <span className="text-gray-500 text-sm ml-1">{item.period}</span>
        </div>
        <ul className="space-y-2">
          {item.features.map((f, j) => (
            <li key={j} className="flex items-center gap-2 text-sm text-gray-300">
              <Check className="w-4 h-4 text-[#A3FF00] flex-shrink-0" />
              {f}
            </li>
          ))}
        </ul>
      </div>
      <motion.a
        href={getWhatsAppUrl(`Hi TrendZ Team 👋\n\nI'm interested in your ${item.title} package (₹${item.price}${item.period || ''}).\n\nPlease let me know your availability and how we can plan a shoot.\n\nThank you.`)}
        target="_blank"
        rel="noopener noreferrer"
        className="pricing-btn-shine mt-6 inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#A3FF00]/10 border border-[#A3FF00]/30 text-[#A3FF00] font-semibold rounded-full hover:bg-[#A3FF00] hover:text-black transition-all duration-300 text-sm w-full"
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
      >
        Book Shoot
        <ArrowRight className="w-4 h-4" />
      </motion.a>
    </motion.div>
  );
};

const WEB_APP_ITEMS = [
  { solution: 'Appointment Booking System', price: '₹49,999', icon: '📅' },
  { solution: 'CRM Lite', price: '₹79,999', icon: '👥' },
  { solution: 'Educational Portal', price: '₹1,50,000+', icon: '🎓' },
  { solution: 'Hospital Management Portal', price: '₹1,50,000+', icon: '🏥' },
  { solution: 'Custom ERP Solution', price: '₹3,00,000+', icon: '⚙️' },
  { solution: 'SaaS Platform Development', price: '₹5,00,000+', icon: '🚀' },
];

interface WebAppRowProps {
  item: typeof WEB_APP_ITEMS[number];
  index: number;
}

const WebAppRow: React.FC<WebAppRowProps> = ({ item, index }) => {
  const ref = useRef<HTMLAnchorElement>(null);
  const isInView = useInView(ref, { once: true });
  return (
    <motion.a
      ref={ref}
      href={getWhatsAppUrl(`Hi TrendZ Team 👋\n\nI'm interested in your Web Application Development services for a ${item.solution} (Starting ${item.price}).\n\nPlease share the project details, timeline, and how we can get started.`)}
      target="_blank"
      rel="noopener noreferrer"
      className="pricing-table-row flex items-center justify-between py-4 border-b border-white/[0.05] last:border-0 hover:bg-white/[0.02] px-2 rounded-lg transition-colors cursor-pointer block"
      initial={{ opacity: 0, x: -20 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ delay: index * 0.08 }}
    >
      <div className="flex items-center gap-3">
        <span className="text-xl">{item.icon}</span>
        <span className="text-white text-sm font-medium">{item.solution}</span>
      </div>
      <div className="flex items-center gap-2">
        <span className="text-[#A3FF00] font-bold text-sm whitespace-nowrap">Starting {item.price}</span>
        <ArrowUpRight className="w-4 h-4 text-gray-500 hover:text-[#A3FF00] transition-colors" />
      </div>
    </motion.a>
  );
};

const BUNDLE_ITEMS = [
  {
    title: 'Digital Launch',
    setup: '29,999',
    setupNum: 29999,
    monthly: '9,999',
    monthlyNum: 9999,
    features: ['Starter Website', 'Social Media Starter Plan', 'Google Business Profile Setup'],
    popular: false,
  },
  {
    title: 'Growth Package',
    setup: '49,999',
    setupNum: 49999,
    monthly: '14,999',
    monthlyNum: 14999,
    features: ['Business Website', 'Social Media Growth Plan', 'Google Business Profile Optimization'],
    popular: false,
  },
  {
    title: 'Authority Package',
    setup: '99,999',
    setupNum: 99999,
    monthly: '39,999',
    monthlyNum: 39999,
    features: ['Premium Website', 'Premium Social Media Management', 'Meta Ads Management', 'Google Ads Management', 'SEO Services'],
    popular: true,
  },
];

interface BundleCardProps {
  item: typeof BUNDLE_ITEMS[number];
  index: number;
}

const BundleCard: React.FC<BundleCardProps> = ({ item, index }) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });
  const setupCounter = useCounter({ end: item.setupNum, duration: 1600 });
  const monthlyCounter = useCounter({ end: item.monthlyNum, duration: 1600 });

  return (
    <motion.div
      ref={ref}
      className={`pricing-card-glow pricing-card-inner-glow ${item.popular ? 'pricing-card-popular' : ''} p-6 md:p-8 flex flex-col`}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.12 }}
      whileHover={{ y: -12, transition: { duration: 0.3 } }}
    >
      {item.popular && (
        <div className="pricing-badge-glow inline-flex items-center gap-1 px-3 py-1 bg-[#A3FF00] text-black text-xs font-bold rounded-full mb-4 self-start">
          <Crown className="w-3 h-3" />
          MOST POPULAR
        </div>
      )}
      <h3 className="text-xl font-bold text-white mb-4">{item.title}</h3>

      <div className="space-y-2 mb-6">
        <div>
          <p className="text-xs text-gray-500 uppercase tracking-wider">Setup</p>
          <p className="text-3xl font-black text-white pricing-counter" ref={setupCounter.ref}>
            ₹{setupCounter.count.toLocaleString('en-IN')}
          </p>
        </div>
        <div>
          <p className="text-xs text-gray-500 uppercase tracking-wider">Monthly</p>
          <p className="text-2xl font-bold text-[#A3FF00] pricing-counter" ref={monthlyCounter.ref}>
            ₹{monthlyCounter.count.toLocaleString('en-IN')}<span className="text-sm text-gray-500 font-normal">/mo</span>
          </p>
        </div>
      </div>

      <ul className="space-y-2.5 mb-8 flex-grow">
        {item.features.map((f, j) => (
          <li key={j} className="flex items-center gap-2 text-sm text-gray-300">
            <Gift className="w-4 h-4 text-[#A3FF00] flex-shrink-0" />
            {f}
          </li>
        ))}
      </ul>

      <motion.a
        href={getWhatsAppUrl(`Hi TrendZ Team 👋\n\nI'm interested in the ${item.title}.\n\nPlease share the complete onboarding process and project details.\n\nLooking forward to working together.`)}
        target="_blank"
        rel="noopener noreferrer"
        className={`pricing-btn-shine inline-flex items-center justify-center gap-2 px-6 py-3 font-semibold rounded-full text-sm transition-all duration-300 ${
          item.popular
            ? 'bg-[#A3FF00] text-black hover:bg-[#7ACC00]'
            : 'bg-[#A3FF00]/10 border border-[#A3FF00]/30 text-[#A3FF00] hover:bg-[#A3FF00] hover:text-black'
        }`}
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
      >
        Choose Package
        <ArrowRight className="w-4 h-4" />
      </motion.a>
    </motion.div>
  );
};

const PROCESS_ITEMS = [
  { step: '01', title: 'Discovery', desc: 'Understanding your brand, goals, and audience.', icon: Compass },
  { step: '02', title: 'Strategy', desc: 'Crafting a custom roadmap for your growth.', icon: Lightbulb },
  { step: '03', title: 'Creation', desc: 'Designing and building your digital assets.', icon: Palette },
  { step: '04', title: 'Execution', desc: 'Launching campaigns and deploying solutions.', icon: Rocket },
  { step: '05', title: 'Optimization', desc: 'Analyzing data and refining for peak performance.', icon: Settings },
  { step: '06', title: 'Growth', desc: 'Scaling what works, evolving the strategy.', icon: LineChart },
];

interface ProcessStepProps {
  item: typeof PROCESS_ITEMS[number];
  index: number;
}

const ProcessStep: React.FC<ProcessStepProps> = ({ item, index }) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true });
  return (
    <motion.div
      ref={ref}
      className="pricing-timeline-step"
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.1, duration: 0.6 }}
    >
      <div className="pricing-card-glow pricing-card-inner-glow p-5 h-full text-center relative">
        {/* Connector line */}
        {index < 5 && (
          <div className="hidden lg:block absolute top-8 -right-4 w-8 h-[2px] bg-gradient-to-r from-[#A3FF00]/30 to-transparent" />
        )}

        <div className="text-[#A3FF00]/30 text-3xl font-black mb-3">{item.step}</div>
        <div className="w-10 h-10 bg-[#A3FF00]/10 rounded-xl flex items-center justify-center mx-auto mb-3">
          <item.icon className="w-5 h-5 text-[#A3FF00]" />
        </div>
        <h4 className="text-white font-bold text-sm mb-2">{item.title}</h4>
        <p className="text-gray-500 text-xs">{item.desc}</p>
      </div>
    </motion.div>
  );
};


// ═══════════════════════════════════════════════════════════════════════════════
// MAIN PAGE COMPONENT
// ═══════════════════════════════════════════════════════════════════════════════

const PricingExperiencePage: React.FC = () => {
  const [mousePos, setMousePos] = useState({ x: 50, y: 50 });
  const [openFAQ, setOpenFAQ] = useState<number | null>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    const handleMouse = (e: MouseEvent) => {
      setMousePos({
        x: (e.clientX / window.innerWidth) * 100,
        y: (e.clientY / window.innerHeight) * 100,
      });
    };
    window.addEventListener('mousemove', handleMouse);
    return () => window.removeEventListener('mousemove', handleMouse);
  }, []);

  // ─── Floating Icons Data ──────────────────────────────────────────────────
  const floatingIcons = [
    { Icon: Camera, className: 'pricing-float-icon-1', pos: 'top-[15%] right-[8%]' },
    { Icon: Rocket, className: 'pricing-float-icon-2', pos: 'top-[25%] right-[18%]' },
    { Icon: Search, className: 'pricing-float-icon-3', pos: 'top-[45%] right-[6%]' },
    { Icon: Bot, className: 'pricing-float-icon-4', pos: 'top-[55%] right-[22%]' },
    { Icon: Globe, className: 'pricing-float-icon-5', pos: 'top-[35%] right-[28%]' },
    { Icon: Instagram, className: 'pricing-float-icon-6', pos: 'top-[65%] right-[12%]' },
    { Icon: BarChart3, className: 'pricing-float-icon-7', pos: 'top-[20%] right-[32%]' },
  ];

  // ─── FAQ Data ──────────────────────────────────────────────────────────────
  const faqs = [
    {
      q: 'How quickly can you start after onboarding?',
      a: 'We typically begin execution within 3-5 business days after onboarding is complete. The first week involves strategy alignment, account setup, and content calendar finalization.'
    },
    {
      q: 'Can I upgrade or downgrade my plan later?',
      a: "Absolutely. Plans are flexible and can be adjusted monthly based on your evolving needs. We'll help you find the right fit as your business scales."
    },
    {
      q: "Do you offer custom packages beyond what's listed?",
      a: 'Yes! The listed packages are our most popular configurations. We regularly build custom solutions for clients with specific requirements. Contact us for a tailored proposal.'
    },
    {
      q: 'What happens after my website is delivered?',
      a: 'We provide 30 days of free support post-launch. After that, you can opt for a monthly maintenance plan or manage it independently. We also offer training sessions.'
    },
    {
      q: 'Is the advertising budget included in management fees?',
      a: 'No. The advertising budget is paid directly by the client to the ad platform (Meta, Google). Our management fee covers strategy, setup, optimization, and reporting.'
    },
    {
      q: 'Do you provide monthly reports?',
      a: 'Yes. Every active client receives a comprehensive monthly performance report covering key metrics, insights, and recommendations for the next period.'
    },
    {
      q: 'What industries do you specialize in?',
      a: 'We work across healthcare, education, real estate, retail, hospitality, professional services, startups, and more. Our strategies are customized per industry vertical.'
    },
    {
      q: 'How do payments work?',
      a: 'One-time projects follow a 60-20-20 milestone structure. Monthly services require 100% advance payment before the service period begins. GST is applicable as per government regulations.'
    },
  ];

  return (
    <>
      <SEOHead
        title="Pricing & Plans — TrendZ Marketers | Digital Marketing Packages 2026"
        description="Explore TrendZ Marketers' transparent pricing for social media management, Meta & Google Ads, website development, SEO, and growth packages. Premium execution at affordable rates."
        keywords="TrendZ Marketers pricing, digital marketing packages, social media plans, website development cost, SEO pricing, Google Ads management"
        canonicalUrl="/pricing-2026"
      />

      <div className="min-h-screen bg-[#050505] text-white overflow-x-hidden">
        <CursorTrail />
        <ParticleSystem />
        <Header activeSection="" />

        {/* ═══════════════════════════════════════════════════════════════════
            SECTION 1: HERO
        ═══════════════════════════════════════════════════════════════════ */}
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
          {/* Ambient Background */}
          <div
            className="absolute inset-0"
            style={{
              background: `
                radial-gradient(circle at ${mousePos.x}% ${mousePos.y}%, rgba(163, 255, 0, 0.08) 0%, transparent 50%),
                radial-gradient(circle at ${100 - mousePos.x}% ${100 - mousePos.y}%, rgba(124, 58, 237, 0.06) 0%, transparent 50%),
                radial-gradient(circle at 50% 80%, rgba(163, 255, 0, 0.04) 0%, transparent 40%),
                linear-gradient(180deg, #050505 0%, #030303 100%)
              `,
            }}
          />

          {/* Dot Pattern */}
          <div className="absolute inset-0 pricing-dot-pattern opacity-40" />

          {/* Floating Orbs */}
          <motion.div
            className="absolute top-1/4 left-1/6 w-[500px] h-[500px] pricing-orb-green rounded-full"
            animate={{ scale: [1, 1.2, 1], x: [0, 40, 0], y: [0, -20, 0] }}
            transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.div
            className="absolute bottom-1/4 right-1/6 w-[400px] h-[400px] pricing-orb-purple rounded-full"
            animate={{ scale: [1, 1.3, 1], x: [0, -40, 0], y: [0, 30, 0] }}
            transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
          />

          {/* Giant Glowing Z */}
          <div className="absolute right-[-5%] top-1/2 -translate-y-1/2 select-none pointer-events-none hidden lg:block">
            <motion.div
              className="pricing-hero-z"
              animate={{
                opacity: [0.15, 0.25, 0.15],
                scale: [1, 1.02, 1],
              }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            >
              Z
            </motion.div>
          </div>

          {/* Floating Icons (desktop) */}
          <div className="absolute inset-0 hidden lg:block pointer-events-none">
            {floatingIcons.map(({ Icon, className, pos }, i) => (
              <div key={i} className={`absolute ${pos} ${className}`}>
                <div className="w-12 h-12 bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl flex items-center justify-center">
                  <Icon className="w-5 h-5 text-[#A3FF00]/70" />
                </div>
              </div>
            ))}
          </div>

          {/* Hero Content */}
          <div className="relative z-10 container mx-auto px-4 py-20">
            <div className="max-w-4xl">
              <motion.div
                className="inline-flex items-center gap-2 px-5 py-2 bg-[#A3FF00]/10 border border-[#A3FF00]/20 rounded-full mb-8"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <Sparkles className="w-4 h-4 text-[#A3FF00]" />
                <span className="text-sm font-semibold text-white">TrendZ Rate Card 2026</span>
                <motion.div
                  className="w-2 h-2 bg-[#A3FF00] rounded-full"
                  animate={{ scale: [1, 1.5, 1], opacity: [1, 0.5, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
              </motion.div>

              <motion.h1
                className="text-5xl md:text-7xl lg:text-8xl font-black leading-[0.95] mb-8"
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, delay: 0.15 }}
              >
                <span className="text-white">Ready For Your</span>
                <br />
                <span className="text-white">Brand's </span>
                <span className="relative inline-block">
                  <motion.span
                    className="bg-gradient-to-r from-[#A3FF00] via-[#c6ff00] to-[#A3FF00] bg-clip-text text-transparent"
                    style={{ backgroundSize: '200% auto' }}
                    animate={{ backgroundPosition: ['0% center', '200% center'] }}
                    transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
                  >
                    Glow-Up?
                  </motion.span>
                  <motion.div
                    className="absolute -inset-4 bg-[#A3FF00] blur-3xl opacity-20 -z-10 rounded-full"
                    animate={{ opacity: [0.1, 0.25, 0.1], scale: [0.9, 1.1, 0.9] }}
                    transition={{ duration: 4, repeat: Infinity }}
                  />
                </span>
              </motion.h1>

              <motion.div
                className="space-y-1 mb-10"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5, duration: 0.8 }}
              >
                <p className="text-xl md:text-2xl text-gray-300 font-light">Affordable Pricing.</p>
                <p className="text-xl md:text-2xl text-gray-300 font-light">Premium Execution.</p>
                <p className="text-xl md:text-2xl text-[#A3FF00] font-semibold">Built For Bold Moves.</p>
              </motion.div>

              <motion.div
                className="flex flex-col sm:flex-row gap-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7, duration: 0.6 }}
              >
                <motion.a
                  href={getWhatsAppUrl("Hi TrendZ Team 👋\n\nI'd like to book a discovery call to discuss my brand's digital growth.\n\nPlease let me know your availability.\n\nLooking forward to connecting.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pricing-btn-shine inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#A3FF00] text-black font-bold rounded-full"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Book a Discovery Call
                  <ArrowRight className="w-5 h-5" />
                </motion.a>
                <motion.a
                  href="#social-media"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-transparent border-2 border-white/20 text-white font-bold rounded-full hover:border-[#A3FF00]/50 hover:bg-[#A3FF00]/5 transition-all duration-300"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById('social-media')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  Explore Plans
                  <ChevronDown className="w-5 h-5" />
                </motion.a>
              </motion.div>
            </div>
          </div>

          {/* Scroll Indicator */}
          <motion.div
            className="absolute bottom-8 left-1/2 -translate-x-1/2"
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2.5, repeat: Infinity }}
          >
            <div className="w-6 h-10 border-2 border-[#A3FF00]/30 rounded-full flex justify-center p-2">
              <motion.div
                className="w-1 h-2.5 bg-[#A3FF00] rounded-full"
                animate={{ y: [0, 12, 0] }}
                transition={{ duration: 2.5, repeat: Infinity }}
              />
            </div>
          </motion.div>
        </section>

        {/* ═══════════════════════════════════════════════════════════════════
            SECTION 2: WHY TRENDZ
        ═══════════════════════════════════════════════════════════════════ */}
        <Section>
          <div className="container mx-auto px-4 max-w-6xl">
            <SectionHeading
              badge="Why Choose Us"
              title={<>Why <span className="text-[#A3FF00]">TrendZ</span> Marketers?</>}
              subtitle="We don't just market. We make moves."
            />

            <motion.div
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              variants={staggerContainer}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: '-80px' }}
            >
              {[
                { icon: Target, title: 'Strategic & Creative', desc: 'Every campaign is crafted with a blend of data-driven strategy and creative excellence.' },
                { icon: TrendingUp, title: 'Performance-Driven', desc: 'We obsess over metrics. Every rupee spent is tracked, measured, and optimized.' },
                { icon: Shield, title: 'Transparent Pricing', desc: 'No hidden surprises. No agency markups. Just packages built for real growth.' },
                { icon: Zap, title: 'Affordable & Scalable', desc: 'Start small, scale fast. Our plans grow with your business ambitions.' },
                { icon: Users, title: 'Dedicated Support', desc: 'A dedicated growth partner who understands your brand inside out.' },
                { icon: Layers, title: 'End-to-End Solutions', desc: 'From social media to web apps — everything under one roof.' },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  variants={staggerItem}
                  className="pricing-card-glow pricing-card-inner-glow p-6"
                  whileHover={{ y: -8, transition: { duration: 0.3 } }}
                >
                  <div className="w-12 h-12 bg-[#A3FF00]/10 rounded-xl flex items-center justify-center mb-4">
                    <item.icon className="w-6 h-6 text-[#A3FF00]" />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">{item.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </Section>

        <div className="pricing-section-divider" />

        {/* ═══════════════════════════════════════════════════════════════════
            SECTION 3: SOCIAL MEDIA PLANS
        ═══════════════════════════════════════════════════════════════════ */}
        <Section id="social-media">
          <div className="container mx-auto px-4 max-w-7xl">
            {/* Ambient orb */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] pricing-orb-green opacity-30 pointer-events-none" />

            <SectionHeading
              badge="Social Media Management"
              title={<>Social Media <span className="pricing-underline-scribble text-[#A3FF00]">Glow-Upz</span></>}
              subtitle="Strategic content. Consistent presence. Measurable growth."
            />

            <div className="pricing-cards-grid">
              <PricingCard
                title="Starter Plan"
                price="9,999"
                priceNum={9999}
                features={['8 Static Posts', '2 Reels', 'Content Writing', 'Hashtag Research', 'Graphic Design', 'Monthly Performance Report']}
                bestFor="Clinics · Salons · Restaurants · Stores"
                delay={0}
                ctaMessage={"Hi TrendZ Team 👋\n\nI'm interested in your Starter Social Media Plan (₹9,999/month).\n\nI'd like to know more about the deliverables, onboarding process, and how we can get started.\n\nLooking forward to hearing from you."}
              />
              <PricingCard
                title="Growth Plan"
                price="14,999"
                priceNum={14999}
                features={['12 Static Posts', '4 Reels', 'Story Creatives', 'Monthly Content Calendar', 'Monthly Performance Report', 'Competitor Analysis']}
                bestFor="Startups · Coaching · Professional Services"
                delay={0.1}
                ctaMessage={"Hi TrendZ Team 👋\n\nI'm interested in your Growth Social Media Plan (₹14,999/month).\n\nPlease share the onboarding process, timelines, and next steps.\n\nThank you."}
              />
              <PricingCard
                title="Business Plan"
                price="24,999"
                priceNum={24999}
                popular
                features={['16 Static Posts', '8 Reels', 'Story Creatives', 'Community Management', 'Monthly Strategy Session', 'Google Business Profile Optimization']}
                bestFor="Hospitals · Education · Real Estate"
                delay={0.2}
                ctaMessage={"Hi TrendZ Team 👋\n\nI'm interested in your Business Social Media Plan (₹24,999/month).\n\nI'd like to schedule a consultation and understand how this package can help my business grow.\n\nLooking forward to connecting."}
              />
              <PricingCard
                title="Premium Plan"
                price="39,999"
                priceNum={39999}
                features={['20 Static Posts', '12 Reels', 'Story Management', 'Community Management', 'Professional Content Strategy', 'Monthly Analytics Review', 'Google Business Profile Optimization']}
                delay={0.3}
                ctaMessage={"Hi TrendZ Team 👋\n\nI'm interested in your Premium Social Media Plan (₹39,999/month).\n\nI'd love to discuss a complete digital growth strategy for my business.\n\nPlease get in touch."}
              />
            </div>
          </div>
        </Section>

        <div className="pricing-section-divider" />

        {/* ═══════════════════════════════════════════════════════════════════
            SECTION 4: CONTENT PRODUCTION
        ═══════════════════════════════════════════════════════════════════ */}
        <Section>
          <div className="container mx-auto px-4 max-w-5xl">
            <SectionHeading
              badge="Content Production"
              title={<>ShootZ That <span className="text-[#A3FF00]">Sell</span></>}
              subtitle="Professional photo & video production for your brand."
            />

            <div className="pricing-cards-grid-3">
              {SHOOT_ITEMS.map((item, i) => (
                <ShootCard key={i} item={item} index={i} />
              ))}
            </div>
          </div>
        </Section>

        <div className="pricing-section-divider" />

        {/* ═══════════════════════════════════════════════════════════════════
            SECTION 5: META ADS
        ═══════════════════════════════════════════════════════════════════ */}
        <Section>
          <div className="container mx-auto px-4 max-w-6xl">
            <SectionHeading
              badge="Meta Ads Management"
              title={<>Meta AdZ That <span className="text-[#A3FF00]">Convert</span></>}
              subtitle="Facebook & Instagram advertising managed for maximum ROI."
            />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
              {/* Setup Card */}
              <motion.div
                className="pricing-card-glow pricing-card-inner-glow p-8"
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
              >
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-purple-500/10 border border-purple-500/20 rounded-full mb-4">
                  <span className="text-xs font-semibold text-purple-400 uppercase">One-Time Setup</span>
                </div>
                <div className="mb-6">
                  <span className="text-5xl font-black text-white">₹3,000</span>
                </div>
                <ul className="space-y-3 mb-6">
                  {['Pixel Installation', 'Conversion Tracking', 'Audience Research', 'Campaign Structure Setup'].map((f, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm text-gray-300">
                      <Check className="w-4 h-4 text-[#A3FF00]" />
                      {f}
                    </li>
                  ))}
                </ul>
                <motion.a
                  href={getWhatsAppUrl("Hi TrendZ Team 👋\n\nI'm interested in Meta Ads Management.\n\nPlease help me understand the recommended ad budget and campaign strategy for my business.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pricing-btn-shine inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#A3FF00]/10 border border-[#A3FF00]/30 text-[#A3FF00] font-semibold rounded-full hover:bg-[#A3FF00] hover:text-black transition-all duration-300 text-sm w-full"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                >
                  Start Now
                  <ArrowRight className="w-4 h-4" />
                </motion.a>
              </motion.div>

              {/* Management Fees */}
              <FeeTable
                rows={[
                  { spend: 'Up to ₹10,000', fee: '₹2,500' },
                  { spend: '₹10,000 – ₹25,000', fee: '₹4,000' },
                  { spend: '₹25,000 – ₹50,000', fee: '₹6,000' },
                  { spend: '₹50,000 – ₹75,000', fee: '₹6,000' },
                  { spend: '₹75,000 – ₹1,00,000', fee: '₹8,000' },
                  { spend: '₹1,00,000 – ₹3,00,000', fee: '₹12,000' },
                  { spend: 'Above ₹3,00,000', fee: 'Custom' },
                ]}
              />
            </div>

            {/* Budget Recommendations */}
            <motion.div
              className="pricing-card-glow p-6 md:p-8"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
                <Lightbulb className="w-5 h-5 text-[#A3FF00]" />
                Recommended Advertising Budgets
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {[
                  { label: 'Local Visibility', budget: '₹5K – ₹10K/mo' },
                  { label: 'City-Wide', budget: '₹10K – ₹25K/mo' },
                  { label: 'Multi-Location', budget: '₹30K – ₹75K/mo' },
                  { label: 'Regional', budget: '₹60K – ₹1.5L/mo' },
                  { label: 'National', budget: '₹1.5L+/mo' },
                ].map((item, i) => (
                  <motion.div
                    key={i}
                    className="bg-white/[0.03] border border-white/[0.06] rounded-xl px-4 py-3 hover:border-[#A3FF00]/20 transition-colors"
                    whileHover={{ scale: 1.02 }}
                  >
                    <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">{item.label}</p>
                    <p className="text-white font-bold text-sm">{item.budget}</p>
                  </motion.div>
                ))}
              </div>
              <p className="text-xs text-gray-600 mt-4 italic">
                *Ad budget is paid directly by the client and varies by business category, audience, and geography.
              </p>
            </motion.div>
          </div>
        </Section>

        <div className="pricing-section-divider" />

        {/* ═══════════════════════════════════════════════════════════════════
            SECTION 6: GOOGLE ADS
        ═══════════════════════════════════════════════════════════════════ */}
        <Section>
          <div className="container mx-auto px-4 max-w-6xl">
            <SectionHeading
              badge="Google Ads Management"
              title={<>Google <span className="text-[#A3FF00]">HuntZ</span></>}
              subtitle="Search, Display & Performance Max campaigns that deliver leads."
            />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Setup */}
              <motion.div
                className="pricing-card-glow pricing-card-inner-glow p-8"
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
              >
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-500/10 border border-blue-500/20 rounded-full mb-4">
                  <span className="text-xs font-semibold text-blue-400 uppercase">One-Time Setup</span>
                </div>
                <div className="mb-6">
                  <span className="text-5xl font-black text-white">₹5,000</span>
                </div>
                <ul className="space-y-3 mb-6">
                  {['Keyword Research', 'Campaign Creation', 'Conversion Tracking', 'Competitor Analysis'].map((f, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm text-gray-300">
                      <Check className="w-4 h-4 text-[#A3FF00]" />
                      {f}
                    </li>
                  ))}
                </ul>
                <motion.a
                  href={getWhatsAppUrl("Hi TrendZ Team 👋\n\nI'd like to run Google Ads for my business.\n\nPlease guide me on the recommended budget and campaign setup.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pricing-btn-shine inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#A3FF00]/10 border border-[#A3FF00]/30 text-[#A3FF00] font-semibold rounded-full hover:bg-[#A3FF00] hover:text-black transition-all duration-300 text-sm w-full"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                >
                  Start Now
                  <ArrowRight className="w-4 h-4" />
                </motion.a>
              </motion.div>

              {/* Management Fees */}
              <FeeTable
                rows={[
                  { spend: 'Up to ₹20,000', fee: '₹5,000' },
                  { spend: '₹20,000 – ₹50,000', fee: '₹8,000' },
                  { spend: '₹50,000 – ₹1,00,000', fee: '₹12,000' },
                  { spend: '₹1,00,000 – ₹3,00,000', fee: '₹18,000' },
                  { spend: 'Above ₹3,00,000', fee: 'Custom' },
                ]}
              />
            </div>
          </div>
        </Section>

        <div className="pricing-section-divider" />

        {/* ═══════════════════════════════════════════════════════════════════
            SECTION 7: WEBSITE DEVELOPMENT
        ═══════════════════════════════════════════════════════════════════ */}
        <Section>
          <div className="container mx-auto px-4 max-w-7xl">
            <div className="absolute top-1/2 right-0 w-[400px] h-[400px] pricing-orb-purple opacity-20 pointer-events-none" />

            <SectionHeading
              badge="Website Development"
              title={<>Website <span className="text-[#A3FF00]">Glow-Upz</span></>}
              subtitle="From landing pages to enterprise platforms — built to convert."
            />

            <motion.div
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5"
              variants={staggerContainer}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: '-80px' }}
            >
              {[
                {
                  title: 'Landing Page',
                  price: '9,999',
                  priceNum: 9999,
                  features: ['Mobile Responsive Design', 'WhatsApp Integration', 'Contact Form', 'Lead Capture Setup'],
                  period: '',
                },
                {
                  title: 'Starter Website',
                  price: '19,999',
                  priceNum: 19999,
                  features: ['Up to 5 Pages', 'Mobile Responsive', 'Basic SEO Setup', 'Contact Forms', 'WhatsApp Integration'],
                  period: '',
                },
                {
                  title: 'Business Website',
                  price: '34,999',
                  priceNum: 34999,
                  features: ['Up to 10 Pages', 'Advanced SEO Setup', 'Blog Integration', 'Lead Generation Forms', 'Performance Optimization'],
                  period: '',
                  popular: true,
                },
                {
                  title: 'Premium Website',
                  price: '59,999',
                  priceNum: 59999,
                  features: ['Custom UI/UX Design', 'Advanced Animations', 'Conversion Funnel Setup', 'CRM Integration', 'Enhanced UX'],
                  period: '',
                },
                {
                  title: 'Corporate Website',
                  price: '99,999+',
                  features: ['Custom Design & Dev', 'Unlimited Pages', 'Advanced Integrations', 'AI Chatbot Integration', 'Enterprise Features'],
                  period: '',
                },
              ].map((item, i) => (
                <motion.div key={i} variants={staggerItem}>
                  <div className={`pricing-card-glow pricing-card-inner-glow ${item.popular ? 'pricing-card-popular' : ''} p-5 h-full flex flex-col`}>
                    {item.popular && (
                      <div className="pricing-badge-glow inline-flex items-center gap-1 px-2.5 py-1 bg-[#A3FF00] text-black text-[10px] font-bold rounded-full mb-3 self-start">
                        <Crown className="w-3 h-3" />
                        POPULAR
                      </div>
                    )}
                    <h3 className="text-base font-bold text-white mb-2">{item.title}</h3>
                    <div className="mb-4">
                      <span className="text-2xl md:text-3xl font-black text-white pricing-counter">₹{item.price}</span>
                    </div>
                    <ul className="space-y-2 mb-6 flex-grow">
                      {item.features.map((f, j) => (
                        <li key={j} className="flex items-start gap-2 text-xs text-gray-400">
                          <Check className="w-3.5 h-3.5 text-[#A3FF00] flex-shrink-0 mt-0.5" />
                          {f}
                        </li>
                      ))}
                    </ul>
                    <motion.a
                      href={getWhatsAppUrl(`Hi TrendZ Team 👋\n\nI'm interested in your ${item.title} Package.\n\nPlease share the project timeline, features, and quotation.\n\nLooking forward to discussing my project.`)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1 px-4 py-2 bg-[#A3FF00]/10 border border-[#A3FF00]/20 text-[#A3FF00] font-semibold rounded-full text-xs hover:bg-[#A3FF00] hover:text-black transition-all duration-300"
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.97 }}
                    >
                      Get Quote
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </motion.a>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </Section>

        <div className="pricing-section-divider" />

        {/* ═══════════════════════════════════════════════════════════════════
            SECTION 8: WEB APPLICATIONS
        ═══════════════════════════════════════════════════════════════════ */}
        <Section>
          <div className="container mx-auto px-4 max-w-4xl">
            <SectionHeading
              badge="Web Application Development"
              title={<>Build It. <span className="text-[#A3FF00]">Launch It.</span></>}
              subtitle="Custom web applications tailored for your industry."
            />

            <motion.div
              className="pricing-card-glow p-6 md:p-8"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              {WEB_APP_ITEMS.map((item, i) => (
                <WebAppRow key={i} item={item} index={i} />
              ))}
            </motion.div>
          </div>
        </Section>

        <div className="pricing-section-divider" />

        {/* ═══════════════════════════════════════════════════════════════════
            SECTION 9: SEO SERVICES
        ═══════════════════════════════════════════════════════════════════ */}
        <Section>
          <div className="container mx-auto px-4 max-w-5xl">
            <SectionHeading
              badge="SEO Services"
              title={<>Get <span className="text-[#A3FF00]">FoundZ</span></>}
              subtitle="Rank higher. Get found. Drive organic traffic."
            />

            <div className="pricing-cards-grid-3">
              <PricingCard
                title="Local SEO"
                price="7,999"
                priceNum={7999}
                period="/month"
                features={['Local Keyword Optimization', 'Google Business Integration', 'Citation Building', 'Local Link Building', 'Monthly Reporting']}
                bestFor="Local Businesses · Clinics · Stores"
                delay={0}
                ctaMessage={"Hi TrendZ Team 👋\n\nI'm interested in your Local SEO Package.\n\nPlease let me know how we can improve my website rankings.\n\nThank you."}
              />
              <PricingCard
                title="Business SEO"
                price="14,999"
                priceNum={14999}
                period="/month"
                popular
                features={['Full Technical SEO Audit', 'On-Page Optimization', 'Content Strategy', 'Backlink Building', 'Competitor Analysis', 'Monthly Reporting']}
                bestFor="Growing Businesses · Startups"
                delay={0.1}
                ctaMessage={"Hi TrendZ Team 👋\n\nI'm interested in your Business SEO Package.\n\nPlease let me know how we can improve my website rankings.\n\nThank you."}
              />
              <PricingCard
                title="Advanced SEO"
                price="24,999"
                priceNum={24999}
                period="/month"
                features={['Enterprise SEO Strategy', 'Advanced Technical SEO', 'Content Marketing', 'Authority Building', 'Schema Markup', 'Weekly Reporting']}
                bestFor="Enterprises · E-commerce · Portals"
                delay={0.2}
                ctaMessage={"Hi TrendZ Team 👋\n\nI'm interested in your Advanced SEO Package.\n\nPlease let me know how we can improve my website rankings.\n\nThank you."}
              />
            </div>
          </div>
        </Section>

        <div className="pricing-section-divider" />

        {/* ═══════════════════════════════════════════════════════════════════
            SECTION 10: GOOGLE BUSINESS PROFILE
        ═══════════════════════════════════════════════════════════════════ */}
        <Section>
          <div className="container mx-auto px-4 max-w-4xl">
            <SectionHeading
              badge="Google Business Profile"
              title={<>Google Business <span className="text-[#A3FF00]">Glow-Up</span></>}
              subtitle="Maximize your local presence on Google Maps & Search."
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <PricingCard
                title="Setup & Optimization"
                price="4,999"
                priceNum={4999}
                period=" (One-Time)"
                features={['Profile Setup', 'Full Optimization', 'Category Configuration', 'Business Information Enhancement']}
                delay={0}
                ctaMessage={"Hi TrendZ Team 👋\n\nI'm interested in your Google Business Profile Setup & Optimization package (₹4,999 One-Time).\n\nPlease let me know how we can get started.\n\nThank you."}
              />
              <PricingCard
                title="Monthly Management"
                price="2,999"
                priceNum={2999}
                period="/month"
                features={['Regular Profile Updates', 'Review Monitoring', 'Ongoing Optimization', 'Performance Tracking']}
                delay={0.1}
                ctaMessage={"Hi TrendZ Team 👋\n\nI'm interested in your Google Business Profile Monthly Management plan (₹2,999/month).\n\nPlease share how we can manage and optimize my profile.\n\nThank you."}
              />
            </div>
          </div>
        </Section>

        <div className="pricing-section-divider" />

        {/* ═══════════════════════════════════════════════════════════════════
            SECTION 11: BUNDLE PACKAGES
        ═══════════════════════════════════════════════════════════════════ */}
        <Section>
          <div className="container mx-auto px-4 max-w-6xl">
            <div className="absolute top-1/3 left-0 w-[500px] h-[500px] pricing-orb-green opacity-20 pointer-events-none" />

            <SectionHeading
              badge="Business Growth Packages"
              title={<>Bundle Up & <span className="text-[#A3FF00]">Save</span></>}
              subtitle="All-in-one growth packages for maximum impact."
            />

            <div className="pricing-cards-grid-3">
              {BUNDLE_ITEMS.map((item, i) => (
                <BundleCard key={i} item={item} index={i} />
              ))}
            </div>
          </div>
        </Section>

        <div className="pricing-section-divider" />

        {/* ═══════════════════════════════════════════════════════════════════
            SECTION 12: PROCESS TIMELINE
        ═══════════════════════════════════════════════════════════════════ */}
        <Section>
          <div className="container mx-auto px-4 max-w-7xl">
            <SectionHeading
              badge="Our Process"
              title={<>How We <span className="text-[#A3FF00]">Work</span></>}
              subtitle="A proven 6-step process from first call to sustained growth."
            />

            <div className="pricing-timeline-track">
              {PROCESS_ITEMS.map((item, i) => (
                <ProcessStep key={i} item={item} index={i} />
              ))}
            </div>
          </div>
        </Section>

        <div className="pricing-section-divider" />

        {/* ═══════════════════════════════════════════════════════════════════
            SECTION 13: PAYMENT TERMS
        ═══════════════════════════════════════════════════════════════════ */}
        <Section>
          <div className="container mx-auto px-4 max-w-4xl">
            <SectionHeading
              badge="Payment Terms"
              title={<>The <span className="text-[#A3FF00]">Easy</span> Part</>}
              subtitle="Simple, transparent payment structure."
            />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* One-Time Projects */}
              <motion.div
                className="pricing-card-glow pricing-card-inner-glow p-6 md:col-span-1"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <h3 className="text-white font-bold mb-4">One-Time Projects</h3>
                <div className="space-y-4">
                  {[
                    { pct: '60%', label: 'Advance Payment' },
                    { pct: '20%', label: 'Upon Key Deliverables Approval' },
                    { pct: '20%', label: 'Before Final Handover' },
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-[#A3FF00]/10 rounded-xl flex items-center justify-center flex-shrink-0">
                        <span className="text-[#A3FF00] font-black text-sm">{item.pct}</span>
                      </div>
                      <span className="text-gray-400 text-sm">{item.label}</span>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Monthly Services */}
              <motion.div
                className="pricing-card-glow pricing-card-inner-glow p-6"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
              >
                <h3 className="text-white font-bold mb-4">Monthly Services</h3>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-[#A3FF00]/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <span className="text-[#A3FF00] font-black text-sm">100%</span>
                  </div>
                  <span className="text-gray-400 text-sm">Advance Payment Prior to Service Commencement</span>
                </div>
              </motion.div>

              {/* Taxes */}
              <motion.div
                className="pricing-card-glow pricing-card-inner-glow p-6"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <h3 className="text-white font-bold mb-4">Taxes</h3>
                <p className="text-gray-400 text-sm">GST Extra As Applicable</p>
                <p className="text-gray-600 text-xs mt-2">All prices listed are exclusive of applicable taxes.</p>
              </motion.div>
            </div>
          </div>
        </Section>

        <div className="pricing-section-divider" />

        {/* ═══════════════════════════════════════════════════════════════════
            SECTION 14: FAQ
        ═══════════════════════════════════════════════════════════════════ */}
        <Section>
          <div className="container mx-auto px-4 max-w-3xl">
            <SectionHeading
              badge="Frequently Asked Questions"
              title={<>Got <span className="text-[#A3FF00]">Questions?</span></>}
            />

            <div>
              {faqs.map((faq, i) => (
                <FAQItem
                  key={i}
                  question={faq.q}
                  answer={faq.a}
                  isOpen={openFAQ === i}
                  onToggle={() => setOpenFAQ(openFAQ === i ? null : i)}
                />
              ))}
            </div>
          </div>
        </Section>

        <div className="pricing-section-divider" />

        {/* ═══════════════════════════════════════════════════════════════════
            SECTION 15: FINAL CTA
        ═══════════════════════════════════════════════════════════════════ */}
        <Section className="relative">
          <div className="container mx-auto px-4 max-w-4xl text-center relative z-10">
            {/* Background Z */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden">
              <motion.div
                className="pricing-hero-z !text-[20rem] md:!text-[30rem]"
                style={{ fontSize: 'clamp(16rem, 35vw, 35rem)' }}
                animate={{
                  opacity: [0.06, 0.12, 0.06],
                  scale: [0.95, 1.05, 0.95],
                }}
                transition={{ duration: 8, repeat: Infinity }}
              >
                Z
              </motion.div>
            </div>

            {/* Ambient glow */}
            <motion.div
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] pricing-orb-green opacity-30 pointer-events-none"
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 6, repeat: Infinity }}
            />

            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <motion.div
                className="inline-flex items-center gap-2 px-5 py-2 bg-[#A3FF00]/10 border border-[#A3FF00]/20 rounded-full mb-8"
                animate={{ scale: [1, 1.03, 1] }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                <Sparkles className="w-4 h-4 text-[#A3FF00]" />
                <span className="text-sm font-semibold text-white">Let's Build Something TrendZ</span>
              </motion.div>

              <h2 className="text-4xl md:text-6xl lg:text-7xl font-black text-white mb-6 leading-tight">
                Ready To{' '}
                <span className="relative inline-block">
                  <motion.span
                    className="bg-gradient-to-r from-[#A3FF00] via-[#c6ff00] to-[#A3FF00] bg-clip-text text-transparent"
                    style={{ backgroundSize: '200% auto' }}
                    animate={{ backgroundPosition: ['0% center', '200% center'] }}
                    transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
                  >
                    Glow Up?
                  </motion.span>
                  <motion.div
                    className="absolute -inset-4 bg-[#A3FF00] blur-3xl opacity-20 -z-10 rounded-full"
                    animate={{ opacity: [0.1, 0.3, 0.1] }}
                    transition={{ duration: 4, repeat: Infinity }}
                  />
                </span>
              </h2>

              <p className="text-gray-400 text-lg md:text-xl mb-10 max-w-2xl mx-auto">
                Don't just market. Make moves. Let's transform your brand into a movement.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <motion.a
                  href={getWhatsAppUrl("Hi TrendZ Team 👋\n\nI'd like to book a strategy call to discuss my brand's digital growth.\n\nPlease let me know your availability and the next steps.\n\nLooking forward to connecting.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pricing-btn-shine inline-flex items-center justify-center gap-2 px-10 py-5 bg-[#A3FF00] text-black font-bold rounded-full text-lg"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Book a Strategy Call
                  <ArrowRight className="w-5 h-5" />
                </motion.a>

                <motion.a
                  href={getWhatsAppUrl("Hi TrendZ Team 👋\n\nI'm interested in your services and would like to learn more.\n\nPlease get in touch.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-10 py-5 bg-green-500/10 border-2 border-green-500/30 text-green-400 font-bold rounded-full text-lg hover:bg-green-500 hover:text-white transition-all duration-300"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <MessageSquare className="w-5 h-5" />
                  WhatsApp Us
                </motion.a>
              </div>
            </motion.div>
          </div>
        </Section>

        <Footer />
      </div>
    </>
  );
};

export default PricingExperiencePage;
