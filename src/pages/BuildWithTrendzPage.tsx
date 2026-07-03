import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  ArrowRight, ArrowLeft, Check, ChevronDown, Target, Pencil,
  TrendingUp, Rocket, Sparkles, Zap, Eye, Users, BarChart3,
  Globe, Megaphone, Palette, Code2, Camera, Video, Bot,
  Search, Layers, Mail, MessageCircle, Star, Shield, Lightbulb,
  Building, GraduationCap, Cpu, Brain, Cloud, Home, Factory,
  Leaf, ShoppingBag, Landmark, CircleDot, Heart, Send,
  ChevronRight, AlertCircle
} from 'lucide-react';
import SEOHead from '../components/SEOHead';
import Footer from '../components/Footer';
import { sendEmailNotification } from '../lib/email';
import './BuildWithTrendZ.css';

// ─── Types ───────────────────────────────────────────────────
interface FormData {
  founderName: string;
  startupName: string;
  email: string;
  phone: string;
  location: string;
  startupStage: string;
  funding: string;
  industry: string;
  teamSize: string;
  services: string[];
  budget: number;
  timeline: string;
  dream: string;
}

const initialFormData: FormData = {
  founderName: '',
  startupName: '',
  email: '',
  phone: '',
  location: '',
  startupStage: '',
  funding: '',
  industry: '',
  teamSize: '',
  services: [],
  budget: 50000,
  timeline: '',
  dream: '',
};

// ─── Constants ───────────────────────────────────────────────
const WHATSAPP_NUMBER = '918008804248';

const timelineSteps = [
  { label: 'Idea', icon: Lightbulb },
  { label: 'Validation', icon: Search },
  { label: 'Brand', icon: Palette },
  { label: 'Website', icon: Code2 },
  { label: 'Marketing', icon: Megaphone },
  { label: 'Launch', icon: Rocket },
  { label: 'Growth', icon: TrendingUp },
  { label: 'Scale', icon: Globe },
];

const serviceCategories = [
  {
    title: 'Strategy',
    icon: Target,
    color: '#A3FF00',
    items: ['Business Strategy', 'Go-To-Market', 'Brand Positioning', 'Competitor Research', 'Business Consulting', 'Startup Planning'],
  },
  {
    title: 'Content',
    icon: Pencil,
    color: '#7C3AED',
    items: ['Photography', 'Videography', 'Social Media', 'Brand Identity', 'Copywriting', 'Creative Direction'],
  },
  {
    title: 'Growth',
    icon: TrendingUp,
    color: '#06B6D4',
    items: ['Meta Ads', 'Google Ads', 'SEO', 'Funnels', 'Lead Generation', 'Analytics'],
  },
  {
    title: 'Results',
    icon: Rocket,
    color: '#F59E0B',
    items: ['Brand Visibility', 'Leads', 'Sales', 'Automation', 'Scale', 'Business Growth'],
  },
];

const industries = [
  { label: 'Healthcare', icon: Heart },
  { label: 'Education', icon: GraduationCap },
  { label: 'Technology', icon: Cpu },
  { label: 'AI', icon: Brain },
  { label: 'SaaS', icon: Cloud },
  { label: 'Real Estate', icon: Home },
  { label: 'Hospitality', icon: Building },
  { label: 'Manufacturing', icon: Factory },
  { label: 'Agriculture', icon: Leaf },
  { label: 'Retail', icon: ShoppingBag },
  { label: 'Finance', icon: Landmark },
  { label: 'Other', icon: CircleDot },
];

const wizardServices = [
  { label: 'Brand Identity', icon: Palette },
  { label: 'Logo', icon: Sparkles },
  { label: 'Website', icon: Code2 },
  { label: 'Web App', icon: Layers },
  { label: 'Social Media', icon: MessageCircle },
  { label: 'SEO', icon: Search },
  { label: 'Google Ads', icon: Globe },
  { label: 'Meta Ads', icon: Megaphone },
  { label: 'Photography', icon: Camera },
  { label: 'Videography', icon: Video },
  { label: 'AI Automation', icon: Bot },
  { label: 'CRM', icon: Users },
  { label: 'Consultation', icon: Shield },
];

const budgetLabels = [
  { value: 10000, label: '₹10,000' },
  { value: 50000, label: '₹50,000' },
  { value: 100000, label: '₹1,00,000' },
  { value: 300000, label: '₹3,00,000' },
  { value: 500000, label: '₹5,00,000' },
  { value: 1000000, label: '₹10,00,000+' },
];

const timelineOptions = ['Immediately', '1 Month', '3 Months', '6 Months', 'Flexible'];

const stageOptions = ['Idea', 'Prototype', 'MVP', 'Revenue', 'Scaling'];
const fundingOptions = ['Bootstrapped', 'Angel', 'VC', 'Self-funded'];
const teamSizeOptions = ['1', '2–5', '5–20', '20+'];

// ─── Helper: format budget in Indian style ───────────────────
function formatBudget(val: number): string {
  if (val >= 1000000) return '₹10,00,000+';
  return '₹' + val.toLocaleString('en-IN');
}

// ─── Portal Doorway Component (Image-Based) ─────────────────
const GlowingDoorway: React.FC<{ opening?: boolean }> = ({ opening }) => {
  const portalParticles = useMemo(() =>
    Array.from({ length: 18 }, (_, i) => ({
      left: `${5 + Math.random() * 90}%`,
      startY: 60 + Math.random() * 40,
      delay: Math.random() * 6,
      duration: 3 + Math.random() * 4,
      size: 2 + Math.random() * 3,
      color: ['#A3FF00', '#7C3AED', '#06B6D4', '#F59E0B'][Math.floor(Math.random() * 4)],
    })), []);

  return (
    <div
      className="bwt-portal-image-wrap"
      style={{
        position: 'relative',
        width: 420,
        maxWidth: '90vw',
      }}
    >
      {/* ── Outer ambient bloom (behind the image) ── */}
      <motion.div
        style={{
          position: 'absolute',
          top: '20%',
          left: '50%',
          width: '130%',
          height: '80%',
          transform: 'translateX(-50%)',
          background: 'radial-gradient(ellipse at 50% 50%, rgba(163, 255, 0, 0.12) 0%, transparent 60%)',
          filter: 'blur(60px)',
          zIndex: 0,
        }}
        animate={{ opacity: [0.4, 0.8, 0.4], scale: [1, 1.08, 1] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        style={{
          position: 'absolute',
          top: '30%',
          left: '50%',
          width: '100%',
          height: '70%',
          transform: 'translateX(-50%)',
          background: 'radial-gradient(ellipse at 50% 60%, rgba(124, 58, 237, 0.08) 0%, transparent 60%)',
          filter: 'blur(50px)',
          zIndex: 0,
        }}
        animate={{ opacity: [0.3, 0.6, 0.3], scale: [1, 1.1, 1] }}
        transition={{ duration: 7, delay: 1, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* ── The actual image ── */}
      <motion.div
        style={{ position: 'relative', zIndex: 1 }}
        animate={opening ? {} : { y: [0, -4, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      >
        <img
          src="/portal-doorway.jpg"
          alt="A founder standing before a futuristic glowing doorway"
          style={{
            width: '100%',
            height: 'auto',
            display: 'block',
            borderRadius: '20px',
            boxShadow: `
              0 0 80px rgba(163, 255, 0, 0.15),
              0 0 160px rgba(163, 255, 0, 0.06),
              0 20px 60px rgba(0, 0, 0, 0.6)
            `,
          }}
        />

        {/* ── Holographic animated border shimmer ── */}
        <motion.div
          style={{
            position: 'absolute',
            inset: -2,
            borderRadius: '22px',
            background: 'linear-gradient(180deg, rgba(163,255,0,0.4), transparent 20%, transparent 80%, rgba(163,255,0,0.3))',
            backgroundSize: '100% 300%',
            pointerEvents: 'none',
            zIndex: 2,
          }}
          animate={{ backgroundPosition: ['0% 0%', '0% 300%'] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'linear' }}
        />

        {/* ── Light spill from the doorway opening (top area) ── */}
        <motion.div
          style={{
            position: 'absolute',
            top: '5%',
            left: '35%',
            width: '30%',
            height: '50%',
            background: 'radial-gradient(ellipse at 50% 30%, rgba(163, 255, 0, 0.18) 0%, transparent 70%)',
            filter: 'blur(20px)',
            pointerEvents: 'none',
            zIndex: 3,
          }}
          animate={{ opacity: [0.3, 0.7, 0.3], scale: [1, 1.15, 1] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        />

        {/* ── Volumetric light rays expanding from doorway ── */}
        <motion.div
          style={{
            position: 'absolute',
            top: '10%',
            left: '30%',
            width: '40%',
            height: '60%',
            background: `conic-gradient(
              from 180deg at 50% 30%,
              transparent 0deg,
              rgba(163, 255, 0, 0.06) 20deg,
              transparent 40deg,
              rgba(163, 255, 0, 0.04) 80deg,
              transparent 100deg,
              rgba(163, 255, 0, 0.07) 140deg,
              transparent 160deg,
              rgba(163, 255, 0, 0.05) 200deg,
              transparent 220deg,
              rgba(163, 255, 0, 0.06) 280deg,
              transparent 300deg,
              rgba(163, 255, 0, 0.04) 340deg,
              transparent 360deg
            )`,
            filter: 'blur(8px)',
            pointerEvents: 'none',
            zIndex: 3,
          }}
          animate={{ rotate: [0, 360], opacity: [0.4, 0.8, 0.4] }}
          transition={{ rotate: { duration: 30, repeat: Infinity, ease: 'linear' }, opacity: { duration: 4, repeat: Infinity, ease: 'easeInOut' } }}
        />

        {/* ── Floating energy particles rising from the image ── */}
        <div style={{ position: 'absolute', inset: 0, overflow: 'visible', pointerEvents: 'none', zIndex: 4 }}>
          {portalParticles.map((p, i) => (
            <motion.div
              key={i}
              style={{
                position: 'absolute',
                left: p.left,
                bottom: `${p.startY}%`,
                width: p.size,
                height: p.size,
                borderRadius: '50%',
                background: p.color,
                boxShadow: `0 0 ${p.size * 4}px ${p.color}`,
              }}
              animate={{
                y: [0, -80, -160],
                x: [0, (Math.random() - 0.5) * 30, (Math.random() - 0.5) * 50],
                opacity: [0, 0.9, 0],
                scale: [0.3, 1, 0.2],
              }}
              transition={{
                duration: p.duration,
                delay: p.delay,
                repeat: Infinity,
                ease: 'easeOut',
              }}
            />
          ))}
        </div>

        {/* ── Subtle vignette overlay for depth ── */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            borderRadius: '20px',
            background: 'radial-gradient(ellipse at 50% 50%, transparent 40%, rgba(0,0,0,0.3) 100%)',
            pointerEvents: 'none',
            zIndex: 2,
          }}
        />

        {/* ── Bottom edge glow (ground reflection) ── */}
        <motion.div
          style={{
            position: 'absolute',
            bottom: -20,
            left: '20%',
            width: '60%',
            height: 40,
            background: 'radial-gradient(ellipse, rgba(163, 255, 0, 0.2) 0%, transparent 70%)',
            filter: 'blur(15px)',
            pointerEvents: 'none',
            zIndex: 5,
          }}
          animate={{ opacity: [0.3, 0.8, 0.3], scaleX: [0.9, 1.15, 0.9] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        />
      </motion.div>

      {/* ── Opening light burst (for success screen) ── */}
      {opening && (
        <motion.div
          style={{
            position: 'absolute',
            inset: 0,
            borderRadius: '20px',
            background: 'radial-gradient(circle at 50% 40%, rgba(163,255,0,0.6), rgba(163,255,0,0.15) 50%, transparent 80%)',
            zIndex: 20,
            pointerEvents: 'none',
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 1, 0.4] }}
          transition={{ duration: 2.5, ease: 'easeOut' }}
        />
      )}
    </div>
  );
};

// ─── Confetti Component ──────────────────────────────────────
const Confetti: React.FC = () => {
  const pieces = useMemo(() =>
    Array.from({ length: 50 }, (_, i) => ({
      left: `${Math.random() * 100}%`,
      delay: Math.random() * 2,
      duration: 2 + Math.random() * 2,
      color: ['#A3FF00', '#7C3AED', '#06B6D4', '#F59E0B', '#fff'][Math.floor(Math.random() * 5)],
      size: 6 + Math.random() * 8,
      rotation: Math.random() * 360,
    })), []);

  return (
    <div className="fixed inset-0 pointer-events-none z-50">
      {pieces.map((p, i) => (
        <motion.div
          key={i}
          className="bwt-confetti-piece"
          style={{
            left: p.left,
            top: '-20px',
            width: p.size,
            height: p.size,
            background: p.color,
            borderRadius: Math.random() > 0.5 ? '50%' : '2px',
          }}
          initial={{ y: -50, rotate: 0, opacity: 1 }}
          animate={{
            y: window.innerHeight + 100,
            rotate: 720,
            opacity: [1, 1, 0],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            ease: 'easeIn',
          }}
        />
      ))}
    </div>
  );
};

// ─── Section Wrapper ─────────────────────────────────────────
const Section: React.FC<{
  children: React.ReactNode;
  className?: string;
  id?: string;
}> = ({ children, className = '', id }) => (
  <motion.section
    id={id}
    className={`bwt-section ${className}`}
    initial={{ opacity: 0 }}
    whileInView={{ opacity: 1 }}
    viewport={{ once: true, margin: '-100px' }}
    transition={{ duration: 0.8 }}
  >
    {children}
  </motion.section>
);

// ─── Main Page Component ─────────────────────────────────────
const BuildWithTrendzPage: React.FC = () => {
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [wizardStep, setWizardStep] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const [activeTimelineIndex, setActiveTimelineIndex] = useState(-1);
  const [mousePos, setMousePos] = useState({ x: 50, y: 50 });
  const [expandedCard, setExpandedCard] = useState<number | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const totalWizardSteps = 7; // 0-5 = steps, 6 = review

  const pageRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);

  // Mouse follow
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      setMousePos({
        x: (e.clientX / window.innerWidth) * 100,
        y: (e.clientY / window.innerHeight) * 100,
      });
    };
    window.addEventListener('mousemove', handler);
    return () => window.removeEventListener('mousemove', handler);
  }, []);

  // Scroll to top
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Timeline scroll observer
  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          if (timelineRef.current) {
            const rect = timelineRef.current.getBoundingClientRect();
            const vh = window.innerHeight;
            if (rect.top < vh && rect.bottom > 0) {
              const progress = Math.max(0, Math.min(1, (vh - rect.top) / (rect.height + vh)));
              const idx = Math.floor(progress * timelineSteps.length);
              setActiveTimelineIndex(Math.min(idx, timelineSteps.length - 1));
            }
          }
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Form handlers
  const updateField = useCallback((field: keyof FormData, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  }, []);

  const toggleService = useCallback((service: string) => {
    setFormData(prev => ({
      ...prev,
      services: prev.services.includes(service)
        ? prev.services.filter(s => s !== service)
        : [...prev.services, service],
    }));
  }, []);

  const handleSubmit = useCallback(async () => {
    setSubmitError(null);
    setIsSubmitting(true);

    const emailSubject = `New Startup Growth Application: ${formData.startupName}`;
    const emailData = {
      name: formData.founderName,
      email: formData.email,
      "Founder Name": formData.founderName,
      "Startup Name": formData.startupName,
      "Email": formData.email,
      "Phone": formData.phone,
      "Location": formData.location || 'Not provided',
      "Startup Stage": formData.startupStage || 'Not specified',
      "Funding Status": formData.funding || 'Not specified',
      "Industry": formData.industry || 'Not specified',
      "Team Size": formData.teamSize || 'Not specified',
      "Services Needed": formData.services.join(', '),
      "Estimated Budget": formData.budget >= 1000000 ? '₹10,00,000+' : `₹${formData.budget.toLocaleString('en-IN')}`,
      "Timeline": formData.timeline || 'Not specified',
      "Dream/Vision": formData.dream
    };

    try {
      const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY_STARTUP || '7897c1f8-ea89-484e-9975-799002c207eb';
      const response = await sendEmailNotification(accessKey, emailSubject, emailData);
      
      if (response.success) {
        setSubmitted(true);
        setShowConfetti(true);
        setTimeout(() => setShowConfetti(false), 4000);
      } else {
        setSubmitError(response.message || 'Failed to submit startup growth application.');
      }
    } catch (error: any) {
      console.error('Email trigger failed:', error);
      setSubmitError(error?.message || 'Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  }, [formData]);

  const handleWhatsAppFallback = useCallback(() => {
    const whatsappMessage = `Hi TrendZ Team!\n\nNew Startup Growth Application:\n\nFounder Name: ${formData.founderName}\nStartup Name: ${formData.startupName}\nEmail: ${formData.email}\nPhone: ${formData.phone}\nLocation: ${formData.location || 'Not provided'}\nStartup Stage: ${formData.startupStage || 'Not specified'}\nFunding Status: ${formData.funding || 'Not specified'}\nIndustry: ${formData.industry || 'Not specified'}\nTeam Size: ${formData.teamSize || 'Not specified'}\nServices Needed: ${formData.services.join(', ')}\nEstimated Budget: ${formData.budget >= 1000000 ? '₹10,00,000+' : `₹${formData.budget.toLocaleString('en-IN')}`}\nTimeline: ${formData.timeline || 'Not specified'}\n\nDream/Vision:\n${formData.dream}`;
    const encodedMessage = encodeURIComponent(whatsappMessage);
    window.open(`https://wa.me/918008804248?text=${encodedMessage}`, '_blank');
  }, [formData]);

  const nextStep = useCallback(() => {
    if (wizardStep < totalWizardSteps - 1) setWizardStep(s => s + 1);
  }, [wizardStep]);

  const prevStep = useCallback(() => {
    if (wizardStep > 0) setWizardStep(s => s - 1);
  }, [wizardStep]);

  // ─── SUBMITTED STATE ────────────────────────────────────
  if (submitted) {
    return (
      <div className="bwt-page" ref={pageRef}>
        <SEOHead
          title="Your Growth Journey | Build With TrendZ"
          description="Startup growth application received. Welcome to the TrendZ growth family. Our startup consultants will connect with you shortly to build your campaign."
          canonicalUrl="/build-with-trendz"
        />
        {showConfetti && <Confetti />}

        {/* Ambient */}
        <div
          className="fixed inset-0 pointer-events-none"
          style={{
            background: `
              radial-gradient(circle at 50% 50%, rgba(163, 255, 0, 0.1) 0%, transparent 60%),
              radial-gradient(circle at 30% 70%, rgba(124, 58, 237, 0.08) 0%, transparent 50%)
            `,
          }}
        />

        <div className="min-h-screen flex items-center justify-center relative z-10">
          <div className="max-w-3xl mx-auto text-center px-4">
            {/* Doorway Opening */}
            <motion.div
              className="flex justify-center mb-12"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1.5, ease: 'easeOut' }}
            >
              <GlowingDoorway opening={true} />
            </motion.div>

            {/* Light burst */}
            <motion.div
              className="absolute inset-0 pointer-events-none"
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 0.3, 0.1] }}
              transition={{ duration: 3, ease: 'easeOut' }}
              style={{
                background: 'radial-gradient(circle at 50% 40%, rgba(163, 255, 0, 0.2) 0%, transparent 60%)',
              }}
            />

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1, duration: 1 }}
            >
              <h1 className="text-5xl md:text-7xl font-black mb-4">
                <span className="text-white">Welcome To</span>
                <br />
                <span className="bg-gradient-to-r from-[#A3FF00] via-[#7ACC00] to-[#A3FF00] bg-clip-text text-transparent">
                  Your Growth Journey.
                </span>
              </h1>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.5, duration: 1 }}
              className="space-y-4 mb-12"
            >
              <p className="text-xl text-gray-400">
                Your application has been received.
              </p>
              <p className="text-lg text-gray-500">
                One of our startup consultants will connect with you shortly.
              </p>
              <div className="mt-8 pt-8 border-t border-gray-800">
                <p className="text-gray-500 italic text-lg">
                  Meanwhile... Keep building your dream.
                  <br />
                  <span className="text-[#A3FF00]">We'll help it grow.</span>
                </p>
              </div>
            </motion.div>

            <motion.div
              className="flex flex-col sm:flex-row gap-4 justify-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 2, duration: 0.8 }}
            >
              <Link to="/" className="bwt-btn-primary">
                Back to TrendZ <ArrowRight className="w-5 h-5" />
              </Link>
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
                className="bwt-btn-secondary"
              >
                <MessageCircle className="w-5 h-5" /> Chat on WhatsApp
              </a>
            </motion.div>
          </div>
        </div>
      </div>
    );
  }

  // ─── MAIN PAGE ──────────────────────────────────────────
  return (
    <div className="bwt-page bwt-gradient-bg" ref={pageRef}>
      <SEOHead
        title="Build With TrendZ | Startup Growth"
        description="Partner with TrendZ to scale your startup. We provide GTM strategy, brand design, custom web development, and digital marketing to drive real growth."
        canonicalUrl="/build-with-trendz"
        keywords="startup growth, build with trendz, startup marketing, startup branding, growth partner, digital marketing for startups, vizag startup marketing"
      />

      {/* Ambient mouse-follow glow */}
      <div
        className="fixed inset-0 pointer-events-none z-0"
        style={{
          background: `
            radial-gradient(circle at ${mousePos.x}% ${mousePos.y}%, rgba(163, 255, 0, 0.06) 0%, transparent 40%),
            radial-gradient(circle at ${100 - mousePos.x}% ${100 - mousePos.y}%, rgba(124, 58, 237, 0.04) 0%, transparent 40%)
          `,
        }}
      />

      {/* ═══════════════════ HEADER ═══════════════════ */}
      <motion.header
        className="fixed top-0 left-0 right-0 z-[9999] bg-black/80 backdrop-blur-xl border-b border-gray-800/50"
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link to="/" className="block cursor-pointer">
            <motion.div
              className="flex items-center justify-center overflow-hidden w-32 md:w-36 h-10 md:h-12"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <motion.img
                src="/trendz logo svg.svg"
                alt="TrendZ Marketers Logo"
                className="h-28 md:h-32 w-28 md:w-32 object-contain flex-shrink-0"
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            </motion.div>
          </Link>
          <Link
            to="/"
            className="flex items-center gap-2 px-4 py-2 text-[#A3FF00] hover:text-white transition-colors text-sm"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Link>
        </div>
      </motion.header>

      {/* ═══════════════════ HERO ═══════════════════ */}
      <section className="relative min-h-screen flex items-center overflow-hidden pt-20">
        {/* Background orbs */}
        <motion.div
          className="absolute top-1/4 left-1/6 w-[500px] h-[500px] bg-[#A3FF00] rounded-full blur-[180px] opacity-10"
          animate={{ scale: [1, 1.2, 1], x: [0, 30, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-purple-600 rounded-full blur-[160px] opacity-10"
          animate={{ scale: [1, 1.3, 1], x: [0, -30, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
        />

        {/* Dot grid */}
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: 'radial-gradient(circle, rgba(163, 255, 0, 0.3) 1px, transparent 1px)',
            backgroundSize: '50px 50px',
          }}
        />

        <div className="container mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">

            {/* Left: Typography */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, ease: 'easeOut' }}
            >
              <motion.div
                className="inline-flex items-center gap-2 px-5 py-2 bg-[#A3FF00]/10 border border-[#A3FF00]/30 rounded-full mb-8"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                <Sparkles className="w-4 h-4 text-[#A3FF00]" />
                <span className="text-sm font-semibold text-white">Startup Growth Program</span>
              </motion.div>

              <h1 className="text-5xl md:text-6xl lg:text-7xl font-black leading-tight mb-6">
                <span className="text-gray-400">We're Here To</span>
                <br />
                <motion.span
                  className="bg-gradient-to-r from-[#A3FF00] via-[#7ACC00] to-[#A3FF00] bg-clip-text text-transparent"
                  style={{ backgroundSize: '200% auto' }}
                  animate={{ backgroundPosition: ['0% center', '200% center'] }}
                  transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
                >
                  HELP.
                </motion.span>
              </h1>

              <motion.p
                className="text-xl md:text-2xl text-gray-500 max-w-lg mb-8 leading-relaxed"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
              >
                From Idea To Impact,
                <br />
                <span className="text-gray-400">We Grow Startups Together.</span>
              </motion.p>

              {/* Floating icons */}
              <motion.div
                className="flex flex-wrap gap-6 mb-10"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 }}
              >
                {[
                  { emoji: '🎯', label: 'Strategy', delay: 0 },
                  { emoji: '✏️', label: 'Content', delay: 0.5 },
                  { emoji: '📈', label: 'Growth', delay: 1 },
                  { emoji: '🚀', label: 'Results', delay: 1.5 },
                ].map((item) => (
                  <motion.div
                    key={item.label}
                    className="bwt-float-icon flex items-center gap-2 px-4 py-2 bwt-glass rounded-full"
                    style={{ animationDelay: `${item.delay}s` }}
                    whileHover={{ scale: 1.15, boxShadow: '0 0 25px rgba(163, 255, 0, 0.3)' }}
                  >
                    <span className="text-xl">{item.emoji}</span>
                    <span className="text-sm font-medium text-gray-300">{item.label}</span>
                  </motion.div>
                ))}
              </motion.div>

              {/* CTAs */}
              <motion.div
                className="flex flex-col sm:flex-row gap-4"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
              >
                <motion.button
                  className="bwt-btn-primary"
                  onClick={() => document.getElementById('bwt-wizard')?.scrollIntoView({ behavior: 'smooth' })}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Let's Build Your Success Story <ArrowRight className="w-5 h-5" />
                </motion.button>
                <motion.button
                  className="bwt-btn-secondary"
                  onClick={() => document.getElementById('bwt-timeline')?.scrollIntoView({ behavior: 'smooth' })}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Explore The Journey <ChevronDown className="w-5 h-5" />
                </motion.button>
              </motion.div>
            </motion.div>

            {/* Right: 3D Space Portal */}
            <motion.div
              className="flex justify-center items-center"
              initial={{ opacity: 0, scale: 0.85, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 1.5, delay: 0.3, ease: 'easeOut' }}
            >
              <div className="relative" style={{ perspective: '1000px' }}>
                {/* Outer ambient glow layers */}
                <motion.div
                  className="absolute rounded-full"
                  style={{
                    inset: -60,
                    background: 'radial-gradient(circle, rgba(163, 255, 0, 0.12) 0%, transparent 70%)',
                    filter: 'blur(40px)',
                  }}
                  animate={{ scale: [1, 1.15, 1], opacity: [0.5, 0.8, 0.5] }}
                  transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                />
                <motion.div
                  className="absolute rounded-full"
                  style={{
                    inset: -40,
                    background: 'radial-gradient(circle, rgba(124, 58, 237, 0.1) 0%, transparent 70%)',
                    filter: 'blur(30px)',
                  }}
                  animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
                  transition={{ duration: 6, delay: 1, repeat: Infinity, ease: 'easeInOut' }}
                />

                {/* Pulsing energy halo ring */}
                <motion.div
                  className="absolute"
                  style={{
                    top: '10%',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    width: 380,
                    height: 380,
                    marginLeft: -190,
                    border: '1px solid rgba(163, 255, 0, 0.08)',
                    borderRadius: '50%',
                  }}
                  animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.6, 0.3] }}
                  transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                />

                <GlowingDoorway />
              </div>
            </motion.div>
          </div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <div className="flex flex-col items-center gap-2 cursor-pointer"
            onClick={() => document.getElementById('bwt-timeline')?.scrollIntoView({ behavior: 'smooth' })}
          >
            <span className="text-xs text-gray-600">Scroll to explore</span>
            <div className="w-6 h-10 border-2 border-[#A3FF00]/40 rounded-full flex justify-center p-2">
              <motion.div
                className="w-1.5 h-3 bg-[#A3FF00] rounded-full"
                animate={{ y: [0, 12, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
              />
            </div>
          </div>
        </motion.div>
      </section>

      {/* ═══════════════════ SECTION 1: TIMELINE ═══════════════════ */}
      <Section id="bwt-timeline" className="!py-20 md:!py-32">
        <div className="container mx-auto px-4 max-w-5xl" ref={timelineRef}>
          <motion.div
            className="text-center mb-16 md:mb-24"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-6xl font-black mb-4">
              <span className="text-white">Every Startup</span>
              <br />
              <span className="bg-gradient-to-r from-[#A3FF00] to-[#7ACC00] bg-clip-text text-transparent">
                Starts Somewhere
              </span>
            </h2>
            <p className="text-gray-500 text-lg max-w-xl mx-auto">
              The journey from idea to scale — and where TrendZ meets you.
            </p>
          </motion.div>

          {/* Timeline */}
          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-1/2 top-0 bottom-0 w-0.5 -translate-x-1/2 hidden md:block"
              style={{
                background: 'linear-gradient(180deg, rgba(163,255,0,0.1), rgba(163,255,0,0.4), rgba(124,58,237,0.4), rgba(124,58,237,0.1))',
              }}
            />
            {/* Mobile line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 md:hidden"
              style={{
                background: 'linear-gradient(180deg, rgba(163,255,0,0.1), rgba(163,255,0,0.4), rgba(124,58,237,0.4), rgba(124,58,237,0.1))',
              }}
            />

            {timelineSteps.map((step, i) => {
              const isActive = i <= activeTimelineIndex;
              const Icon = step.icon;
              const isEven = i % 2 === 0;

              return (
                <motion.div
                  key={step.label}
                  className={`relative flex items-center mb-12 md:mb-16 ${isEven ? 'md:flex-row' : 'md:flex-row-reverse'}`}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.6 }}
                >
                  {/* Mobile layout */}
                  <div className="md:hidden flex items-center gap-4 ml-2">
                    <motion.div
                      className={`w-12 h-12 rounded-full flex items-center justify-center border-2 z-10 flex-shrink-0 ${
                        isActive
                          ? 'bg-[#A3FF00]/20 border-[#A3FF00] shadow-[0_0_20px_rgba(163,255,0,0.4)]'
                          : 'bg-gray-900 border-gray-700'
                      }`}
                      animate={isActive ? { scale: [1, 1.1, 1] } : {}}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      <Icon className={`w-5 h-5 ${isActive ? 'text-[#A3FF00]' : 'text-gray-500'}`} />
                    </motion.div>
                    <div>
                      <p className={`text-lg font-bold ${isActive ? 'text-white' : 'text-gray-600'}`}>
                        {step.label}
                      </p>
                    </div>
                  </div>

                  {/* Desktop layout */}
                  <div className={`hidden md:flex w-full items-center ${isEven ? '' : 'flex-row-reverse'}`}>
                    <div className={`w-5/12 ${isEven ? 'text-right pr-8' : 'text-left pl-8'}`}>
                      <motion.p
                        className={`text-2xl font-bold ${isActive ? 'text-white' : 'text-gray-600'}`}
                        animate={isActive ? { x: 0, opacity: 1 } : { opacity: 0.5 }}
                      >
                        {step.label}
                      </motion.p>
                    </div>

                    {/* Center node */}
                    <div className="w-2/12 flex justify-center">
                      <motion.div
                        className={`bwt-timeline-node w-14 h-14 rounded-full flex items-center justify-center border-2 z-10 ${
                          isActive
                            ? 'bg-[#A3FF00]/20 border-[#A3FF00] active'
                            : 'bg-gray-900 border-gray-700'
                        }`}
                        animate={isActive ? { scale: [1, 1.1, 1] } : {}}
                        transition={{ duration: 2, repeat: Infinity }}
                      >
                        <Icon className={`w-6 h-6 ${isActive ? 'text-[#A3FF00]' : 'text-gray-500'}`} />
                      </motion.div>
                    </div>

                    <div className="w-5/12" />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </Section>

      {/* ═══════════════════ SECTION 2: SERVICE CARDS ═══════════════════ */}
      <Section className="!py-20 md:!py-32">
        <div className="container mx-auto px-4 max-w-6xl">
          <motion.div
            className="text-center mb-16 md:mb-20"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-6xl font-black mb-4">
              <span className="text-white">This Is Where</span>
              <br />
              <span className="bg-gradient-to-r from-[#A3FF00] to-[#7C3AED] bg-clip-text text-transparent">
                TrendZ Comes In
              </span>
            </h2>
            <p className="text-gray-500 text-lg max-w-xl mx-auto">
              Four pillars that power every startup we partner with.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {serviceCategories.map((cat, i) => {
              const Icon = cat.icon;
              const isExpanded = expandedCard === i;

              return (
                <motion.div
                  key={cat.title}
                  className="bwt-service-card bwt-glass-strong p-6 cursor-pointer"
                  style={{ borderRadius: '24px' }}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15, duration: 0.6 }}
                  onClick={() => setExpandedCard(isExpanded ? null : i)}
                  onMouseEnter={() => setExpandedCard(i)}
                  onMouseLeave={() => setExpandedCard(null)}
                  layout
                >
                  {/* Glow orb */}
                  <motion.div
                    className="absolute -top-10 -right-10 w-32 h-32 rounded-full blur-[60px] opacity-0"
                    style={{ background: cat.color }}
                    animate={{ opacity: isExpanded ? 0.15 : 0 }}
                    transition={{ duration: 0.4 }}
                  />

                  <div className="relative z-10">
                    <motion.div
                      className="w-14 h-14 rounded-2xl flex items-center justify-center mb-4"
                      style={{
                        background: `${cat.color}20`,
                        boxShadow: isExpanded ? `0 0 30px ${cat.color}40` : 'none',
                      }}
                      animate={{ scale: isExpanded ? 1.1 : 1 }}
                    >
                      <Icon className="w-7 h-7" style={{ color: cat.color }} />
                    </motion.div>

                    <h3 className="text-xl font-bold text-white mb-3">{cat.title}</h3>

                    <AnimatePresence>
                      {isExpanded && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.3 }}
                        >
                          <ul className="space-y-2 mt-2">
                            {cat.items.map((item) => (
                              <li key={item} className="text-gray-400 text-sm flex items-center gap-2">
                                <div className="w-1.5 h-1.5 rounded-full" style={{ background: cat.color }} />
                                {item}
                              </li>
                            ))}
                          </ul>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {!isExpanded && (
                      <p className="text-gray-500 text-sm">{cat.items.length} capabilities</p>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </Section>

      {/* ═══════════════════ SECTION 3: INDUSTRY SELECTION ═══════════════════ */}
      <Section className="!py-20 md:!py-32">
        <div className="container mx-auto px-4 max-w-5xl">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-6xl font-black mb-4">
              <span className="text-white">Which Best Describes</span>
              <br />
              <span className="bg-gradient-to-r from-[#A3FF00] to-[#06B6D4] bg-clip-text text-transparent">
                Your Startup?
              </span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {industries.map((ind, i) => {
              const Icon = ind.icon;
              const isSelected = formData.industry === ind.label;

              return (
                <motion.div
                  key={ind.label}
                  className={`bwt-category-card bwt-glass p-5 rounded-2xl text-center ${isSelected ? 'selected' : ''}`}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05, duration: 0.4 }}
                  onClick={() => updateField('industry', ind.label)}
                  whileHover={{ y: -4 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <div className="relative">
                    <Icon className={`w-8 h-8 mx-auto mb-3 ${isSelected ? 'text-[#A3FF00]' : 'text-gray-400'}`} />
                    {isSelected && (
                      <motion.div
                        className="bwt-check-icon absolute -top-1 -right-1 w-5 h-5 bg-[#A3FF00] rounded-full flex items-center justify-center"
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: 'spring', stiffness: 500 }}
                      >
                        <Check className="w-3 h-3 text-black" />
                      </motion.div>
                    )}
                  </div>
                  <p className={`text-sm font-medium ${isSelected ? 'text-[#A3FF00]' : 'text-gray-300'}`}>
                    {ind.label}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </Section>

      {/* ═══════════════════ SECTION 4: STARTUP GROWTH WIZARD ═══════════════════ */}
      <Section id="bwt-wizard" className="!py-20 md:!py-32">
        <div className="container mx-auto px-4 max-w-3xl">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-6xl font-black mb-4">
              <span className="text-white">Startup Growth</span>
              <br />
              <span className="bg-gradient-to-r from-[#A3FF00] via-[#7C3AED] to-[#06B6D4] bg-clip-text text-transparent">
                Wizard
              </span>
            </h2>
            <p className="text-gray-500 text-lg">
              Tell us about your startup in a few simple steps.
            </p>
          </motion.div>

          {/* Progress bar */}
          <div className="mb-10">
            <div className="flex justify-between mb-3">
              <span className="text-xs text-gray-500">Step {wizardStep + 1} of {totalWizardSteps}</span>
              <span className="text-xs text-[#A3FF00]">{Math.round(((wizardStep + 1) / totalWizardSteps) * 100)}%</span>
            </div>
            <div className="bwt-wizard-progress">
              <div
                className="bwt-wizard-progress-fill"
                style={{ width: `${((wizardStep + 1) / totalWizardSteps) * 100}%` }}
              />
            </div>
          </div>

          {/* Wizard Card */}
          <div className="bwt-glass-strong p-8 md:p-10" style={{ minHeight: '400px' }}>
            {submitError && (
              <div className="mb-6 bg-red-950/20 border border-red-800/50 p-5 rounded-xl space-y-3">
                <div className="text-red-400 text-sm flex items-center gap-1.5 font-bold">
                  <AlertCircle className="w-4 h-4" />
                  <span>Submission Failed: {submitError}</span>
                </div>
                <p className="text-xs text-gray-400">
                  The email submission service is currently offline or the key limit was reached. You can submit your application details directly via WhatsApp so we can process it immediately!
                </p>
                <button
                  type="button"
                  onClick={handleWhatsAppFallback}
                  className="px-4 py-2 bg-[#A3FF00] hover:bg-[#7ACC00] text-black text-xs font-bold rounded-full transition-colors flex items-center gap-1.5"
                >
                  Submit via WhatsApp (Direct)
                </button>
              </div>
            )}

            <AnimatePresence mode="wait">
              {/* Step 1: Founder Info */}
              {wizardStep === 0 && (
                <motion.div
                  key="step1"
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -30 }}
                  transition={{ duration: 0.4 }}
                >
                  <h3 className="text-2xl font-bold text-white mb-6">Founder Information</h3>
                  <div className="space-y-4">
                    <input
                      className="bwt-input"
                      placeholder="Founder Name"
                      value={formData.founderName}
                      onChange={e => updateField('founderName', e.target.value)}
                    />
                    <input
                      className="bwt-input"
                      placeholder="Startup Name"
                      value={formData.startupName}
                      onChange={e => updateField('startupName', e.target.value)}
                    />
                    <input
                      className="bwt-input"
                      type="email"
                      placeholder="Email Address"
                      value={formData.email}
                      onChange={e => updateField('email', e.target.value)}
                    />
                    <input
                      className="bwt-input"
                      type="tel"
                      placeholder="Phone Number"
                      value={formData.phone}
                      onChange={e => updateField('phone', e.target.value)}
                    />
                    <input
                      className="bwt-input"
                      placeholder="Location / City"
                      value={formData.location}
                      onChange={e => updateField('location', e.target.value)}
                    />
                  </div>
                </motion.div>
              )}

              {/* Step 2: Startup Stage */}
              {wizardStep === 1 && (
                <motion.div
                  key="step2"
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -30 }}
                  transition={{ duration: 0.4 }}
                >
                  <h3 className="text-2xl font-bold text-white mb-6">Startup Stage</h3>
                  <div className="mb-8">
                    <p className="text-gray-400 text-sm mb-4">Where is your startup right now?</p>
                    <div className="flex flex-wrap gap-3">
                      {stageOptions.map(opt => (
                        <motion.button
                          key={opt}
                          className={`bwt-chip ${formData.startupStage === opt ? 'selected' : ''}`}
                          onClick={() => updateField('startupStage', opt)}
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                        >
                          {opt}
                        </motion.button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <p className="text-gray-400 text-sm mb-4">Funding</p>
                    <div className="flex flex-wrap gap-3">
                      {fundingOptions.map(opt => (
                        <motion.button
                          key={opt}
                          className={`bwt-chip ${formData.funding === opt ? 'selected' : ''}`}
                          onClick={() => updateField('funding', opt)}
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                        >
                          {opt}
                        </motion.button>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Step 3: Industry & Team */}
              {wizardStep === 2 && (
                <motion.div
                  key="step3"
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -30 }}
                  transition={{ duration: 0.4 }}
                >
                  <h3 className="text-2xl font-bold text-white mb-6">Industry & Team</h3>
                  <div className="mb-8">
                    <p className="text-gray-400 text-sm mb-4">
                      Industry: <span className="text-[#A3FF00]">{formData.industry || 'Select above ↑'}</span>
                    </p>
                  </div>

                  <div>
                    <p className="text-gray-400 text-sm mb-4">Team Size</p>
                    <div className="flex flex-wrap gap-3">
                      {teamSizeOptions.map(opt => (
                        <motion.button
                          key={opt}
                          className={`bwt-chip ${formData.teamSize === opt ? 'selected' : ''}`}
                          onClick={() => updateField('teamSize', opt)}
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                        >
                          {opt} {opt === '1' ? 'person' : opt === '20+' ? 'people' : 'people'}
                        </motion.button>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Step 4: Services */}
              {wizardStep === 3 && (
                <motion.div
                  key="step4"
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -30 }}
                  transition={{ duration: 0.4 }}
                >
                  <h3 className="text-2xl font-bold text-white mb-2">What Do You Need?</h3>
                  <p className="text-gray-500 text-sm mb-6">Select all that apply</p>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {wizardServices.map((svc) => {
                      const Icon = svc.icon;
                      const isSelected = formData.services.includes(svc.label);

                      return (
                        <motion.button
                          key={svc.label}
                          className={`bwt-category-card bwt-glass p-4 rounded-xl text-left flex items-center gap-3 ${
                            isSelected ? 'selected' : ''
                          }`}
                          onClick={() => toggleService(svc.label)}
                          whileHover={{ y: -2 }}
                          whileTap={{ scale: 0.97 }}
                        >
                          <Icon className={`w-5 h-5 flex-shrink-0 ${isSelected ? 'text-[#A3FF00]' : 'text-gray-500'}`} />
                          <span className={`text-sm font-medium ${isSelected ? 'text-[#A3FF00]' : 'text-gray-300'}`}>
                            {svc.label}
                          </span>
                          {isSelected && (
                            <motion.div
                              className="ml-auto w-4 h-4 bg-[#A3FF00] rounded-full flex items-center justify-center flex-shrink-0"
                              initial={{ scale: 0 }}
                              animate={{ scale: 1 }}
                              transition={{ type: 'spring', stiffness: 500 }}
                            >
                              <Check className="w-2.5 h-2.5 text-black" />
                            </motion.div>
                          )}
                        </motion.button>
                      );
                    })}
                  </div>
                </motion.div>
              )}

              {/* Step 5: Budget & Timeline */}
              {wizardStep === 4 && (
                <motion.div
                  key="step5"
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -30 }}
                  transition={{ duration: 0.4 }}
                >
                  <h3 className="text-2xl font-bold text-white mb-6">Budget & Timeline</h3>

                  <div className="mb-10">
                    <div className="flex justify-between items-center mb-4">
                      <p className="text-gray-400 text-sm">Project Budget</p>
                      <p className="text-2xl font-bold text-[#A3FF00]">{formatBudget(formData.budget)}</p>
                    </div>
                    <input
                      type="range"
                      className="bwt-slider"
                      min="10000"
                      max="1000000"
                      step="10000"
                      value={formData.budget}
                      onChange={e => updateField('budget', parseInt(e.target.value))}
                    />
                    <div className="flex justify-between mt-2">
                      <span className="text-xs text-gray-600">₹10,000</span>
                      <span className="text-xs text-gray-600">₹10,00,000+</span>
                    </div>
                  </div>

                  <div>
                    <p className="text-gray-400 text-sm mb-4">Timeline</p>
                    <div className="flex flex-wrap gap-3">
                      {timelineOptions.map(opt => (
                        <motion.button
                          key={opt}
                          className={`bwt-chip ${formData.timeline === opt ? 'selected' : ''}`}
                          onClick={() => updateField('timeline', opt)}
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                        >
                          {opt}
                        </motion.button>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Step 6: Dream */}
              {wizardStep === 5 && (
                <motion.div
                  key="step6"
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -30 }}
                  transition={{ duration: 0.4 }}
                >
                  <h3 className="text-2xl font-bold text-white mb-2">Tell Us About Your Dream</h3>
                  <p className="text-gray-500 text-sm mb-6">The more details you share, the better we can help.</p>
                  <textarea
                    className="bwt-textarea"
                    value={formData.dream}
                    onChange={e => updateField('dream', e.target.value)}
                    placeholder={"Tell us about your vision.\n\nWhat problem are you solving?\n\nWhere do you see your startup in the next few years?\n\nThe more we understand your dream, the better we can help build it."}
                  />
                </motion.div>
              )}

              {/* Review */}
              {wizardStep === 6 && (
                <motion.div
                  key="review"
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -30 }}
                  transition={{ duration: 0.4 }}
                >
                  <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                    <Eye className="w-6 h-6 text-[#A3FF00]" />
                    Review Your Application
                  </h3>

                  <div className="space-y-4">
                    {[
                      { label: 'Founder', value: formData.founderName, step: 0 },
                      { label: 'Startup', value: formData.startupName, step: 0 },
                      { label: 'Email', value: formData.email, step: 0 },
                      { label: 'Phone', value: formData.phone, step: 0 },
                      { label: 'Location', value: formData.location, step: 0 },
                      { label: 'Stage', value: formData.startupStage, step: 1 },
                      { label: 'Funding', value: formData.funding, step: 1 },
                      { label: 'Industry', value: formData.industry, step: 2 },
                      { label: 'Team Size', value: formData.teamSize, step: 2 },
                      { label: 'Services', value: formData.services.join(', '), step: 3 },
                      { label: 'Budget', value: formatBudget(formData.budget), step: 4 },
                      { label: 'Timeline', value: formData.timeline, step: 4 },
                    ].map((item) => (
                      <div key={item.label} className="flex items-center justify-between py-3 border-b border-gray-800/50">
                        <span className="text-gray-500 text-sm">{item.label}</span>
                        <div className="flex items-center gap-3">
                          <span className="text-white text-sm font-medium text-right max-w-[200px] truncate">
                            {item.value || '—'}
                          </span>
                          <button
                            className="text-[#A3FF00] text-xs hover:underline"
                            onClick={() => setWizardStep(item.step)}
                          >
                            Edit
                          </button>
                        </div>
                      </div>
                    ))}

                    {formData.dream && (
                      <div className="pt-2">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-gray-500 text-sm">Your Vision</span>
                          <button
                            className="text-[#A3FF00] text-xs hover:underline"
                            onClick={() => setWizardStep(5)}
                          >
                            Edit
                          </button>
                        </div>
                        <p className="text-gray-300 text-sm bg-gray-900/50 rounded-xl p-4 leading-relaxed">
                          {formData.dream}
                        </p>
                      </div>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Navigation */}
            <div className="flex items-center justify-between mt-8 pt-6 border-t border-gray-800/50">
              <motion.button
                className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
                onClick={prevStep}
                disabled={wizardStep === 0}
                whileHover={{ x: -4 }}
              >
                <ArrowLeft className="w-5 h-5" /> Previous
              </motion.button>

              {wizardStep < totalWizardSteps - 1 ? (
                <motion.button
                  className="bwt-btn-primary !py-3 !px-8"
                  onClick={nextStep}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Next <ArrowRight className="w-5 h-5" />
                </motion.button>
              ) : (
                <motion.button
                  className="bwt-btn-primary !py-3 !px-8 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                  onClick={handleSubmit}
                  disabled={isSubmitting}
                  whileHover={isSubmitting ? {} : { scale: 1.05 }}
                  whileTap={isSubmitting ? {} : { scale: 0.95 }}
                >
                  <Send className="w-5 h-5" /> {isSubmitting ? 'Submitting...' : 'Submit Application'}
                </motion.button>
              )}
            </div>
          </div>
        </div>
      </Section>

      {/* ═══════════════════ STARTUP SUCCESS WALL ═══════════════════ */}
      <Section className="!py-20 md:!py-32">
        <div className="container mx-auto px-4 max-w-6xl">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-6xl font-black mb-4">
              <span className="text-white">Next</span>
              {' '}
              <span className="bg-gradient-to-r from-[#A3FF00] to-[#F59E0B] bg-clip-text text-transparent">
                Success Stories
              </span>
            </h2>
            <p className="text-gray-500 text-lg max-w-xl mx-auto">
              As startups succeed, these become case studies. Your story could be next.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[1, 2, 3].map((_, i) => (
              <motion.div
                key={i}
                className="bwt-blur-card bwt-glass-strong p-8 rounded-3xl text-center relative overflow-hidden"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
              >
                <div className="w-16 h-16 rounded-2xl bg-gray-800 mx-auto mb-4 flex items-center justify-center">
                  <Rocket className="w-8 h-8 text-gray-600" />
                </div>
                <div className="h-4 w-3/4 bg-gray-800 rounded mx-auto mb-3" />
                <div className="h-3 w-1/2 bg-gray-800/60 rounded mx-auto mb-6" />
                <div className="h-20 w-full bg-gray-800/40 rounded-xl" />

                {/* Coming Soon overlay */}
                <div className="absolute inset-0 flex items-center justify-center z-10">
                  <div className="px-6 py-3 bg-[#A3FF00]/10 border border-[#A3FF00]/30 rounded-full">
                    <span className="text-[#A3FF00] font-bold text-sm tracking-widest uppercase">
                      Coming Soon
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      {/* ═══════════════════ FINAL CTA ═══════════════════ */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden py-20">
        {/* Giant Z in background */}
        <motion.div
          className="absolute text-[40rem] font-black text-[#A3FF00] opacity-[0.03] select-none pointer-events-none leading-none"
          animate={{
            scale: [1, 1.05, 1],
            opacity: [0.02, 0.05, 0.02],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        >
          Z
        </motion.div>

        {/* Ambient particles */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {Array.from({ length: 15 }).map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-[#A3FF00] rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [0, -60, 0],
                opacity: [0, 1, 0],
                scale: [0.5, 1.5, 0.5],
              }}
              transition={{
                duration: 4 + Math.random() * 4,
                delay: Math.random() * 5,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
          ))}
        </div>

        {/* Glow orbs */}
        <motion.div
          className="absolute top-1/3 left-1/4 w-[400px] h-[400px] bg-[#A3FF00] rounded-full blur-[150px] opacity-[0.06]"
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 6, repeat: Infinity }}
        />
        <motion.div
          className="absolute bottom-1/3 right-1/4 w-[300px] h-[300px] bg-purple-600 rounded-full blur-[120px] opacity-[0.05]"
          animate={{ scale: [1, 1.3, 1] }}
          transition={{ duration: 8, repeat: Infinity }}
        />

        <div className="relative z-10 text-center max-w-4xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
          >
            <h2 className="text-5xl md:text-7xl lg:text-8xl font-black mb-8 leading-tight">
              <span className="text-white">READY TO BUILD</span>
              <br />
              <motion.span
                className="bg-gradient-to-r from-[#A3FF00] via-[#7ACC00] to-[#A3FF00] bg-clip-text text-transparent"
                style={{ backgroundSize: '200% auto' }}
                animate={{ backgroundPosition: ['0% center', '200% center'] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
              >
                SOMETHING BIGGER?
              </motion.span>
            </h2>

            <p className="text-xl text-gray-500 max-w-2xl mx-auto mb-12">
              You're not hiring a marketing agency.
              <br />
              <span className="text-gray-400">You're joining a growth partner.</span>
            </p>

            <motion.div
              className="flex flex-col sm:flex-row gap-5 justify-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              <motion.button
                className="bwt-btn-primary text-lg !px-10 !py-5"
                onClick={() => document.getElementById('bwt-wizard')?.scrollIntoView({ behavior: 'smooth' })}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Apply To The TrendZ Startup Program <ChevronRight className="w-6 h-6" />
              </motion.button>
              <motion.a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
                className="bwt-btn-secondary text-lg !px-10 !py-5"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <MessageCircle className="w-5 h-5" /> Chat On WhatsApp
              </motion.a>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default BuildWithTrendzPage;
