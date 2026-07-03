import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  Sparkles, Award, Shield, CheckCircle, ChevronDown, Calendar,
  DollarSign, Laptop, Check, ArrowRight, ArrowLeft, Search,
  QrCode, Download, Share2, AlertCircle, Play, Users, Trash2,
  FileSpreadsheet, Mail, Phone, MapPin, ExternalLink, HelpCircle,
  Briefcase, Star, Compass, Zap, BookOpen, Layers, Send
} from 'lucide-react';
import SEOHead from '../components/SEOHead';
import Footer from '../components/Footer';
import Header from '../components/Header';
import { sendEmailNotification } from '../lib/email';
import './TrendzAcademy.css';

// ─── Interfaces & Mock Data ─────────────────────────────────

interface CertificateRecord {
  id: string;
  studentName: string;
  email: string;
  course: string;
  track: string;
  duration: string;
  issueDate: string;
  status: 'Completed' | 'In Progress' | 'Graduated';
  mentorName: string;
  verificationUrl: string;
}

interface ApplicationData {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  college: string;
  degree: string;
  year: string;
  city: string;
  track: string;
  experience: 'Beginner' | 'Intermediate' | 'Advanced';
  resumeName: string;
  linkedIn: string;
  portfolio: string;
  behance: string;
  github: string;
  goals: string;
  status: 'Pending' | 'Approved' | 'Rejected';
  appliedDate: string;
}

const initialCertificates: CertificateRecord[] = [
  {
    id: 'TZDM-2026-0008979',
    studentName: 'Dasari Sushma',
    email: 'dasari.sushma@example.com',
    course: 'Digital Marketing Internship',
    track: 'Digital Marketing',
    duration: '3 Months',
    issueDate: '2026-06-29',
    status: 'Completed',
    mentorName: 'Raviteja Erram',
    verificationUrl: 'https://trendzmarketers.com/trendz-academy?verify=TZDM-2026-0008979'
  },
  {
    id: 'TZDM-2026-000154',
    studentName: 'Ananya Sharma',
    email: 'ananya.sharma@example.com',
    course: 'Advanced Digital Marketing Masterclass',
    track: 'Digital Marketing',
    duration: '3 Months',
    issueDate: '2026-05-10',
    status: 'Completed',
    mentorName: 'Raviteja Erram',
    verificationUrl: 'https://trendzmarketers.com/trendz-academy?verify=TZDM-2026-000154'
  },
  {
    id: 'TZDM-2026-000001',
    studentName: 'Sai Kiran Yadav',
    email: 'saikiran.y@example.com',
    course: 'Search Engine Optimization Specialist',
    track: 'SEO',
    duration: '3 Months',
    issueDate: '2026-01-15',
    status: 'Completed',
    mentorName: 'Aditya Varma',
    verificationUrl: 'https://trendzmarketers.com/trendz-academy?verify=TZDM-2026-000001'
  },
  {
    id: 'TZDM-2026-000002',
    studentName: 'Priya Patel',
    email: 'priya.patel@example.com',
    course: 'Social Media Strategy & Content Ops',
    track: 'Social Media Marketing',
    duration: '2 Months',
    issueDate: '2026-02-28',
    status: 'Completed',
    mentorName: 'Raviteja Erram',
    verificationUrl: 'https://trendzmarketers.com/trendz-academy?verify=TZDM-2026-000002'
  },
  {
    id: 'TZDM-2026-000003',
    studentName: 'Rohan Sen',
    email: 'rohan.sen@example.com',
    course: 'Full-Stack Performance Marketing & Automation',
    track: 'Performance Marketing',
    duration: '6 Months',
    issueDate: '2026-06-01',
    status: 'Graduated',
    mentorName: 'Aditya Varma',
    verificationUrl: 'https://trendzmarketers.com/trendz-academy?verify=TZDM-2026-000003'
  }
];

const initialApplications: ApplicationData[] = [
  {
    id: 'APP-1042',
    fullName: 'Rahul Verma',
    email: 'rahul.v@gmail.com',
    phone: '9876543210',
    college: 'GITAM University',
    degree: 'B.Tech CSE',
    year: '3rd Year',
    city: 'Visakhapatnam',
    track: 'Website Development',
    experience: 'Intermediate',
    resumeName: 'Rahul_Verma_Resume.pdf',
    linkedIn: 'linkedin.com/in/rahulverma',
    portfolio: 'rahulv.dev',
    behance: '',
    github: 'github.com/rahulv',
    goals: 'I want to build highly interactive react websites for global clients.',
    status: 'Pending',
    appliedDate: '2026-07-01'
  },
  {
    id: 'APP-1041',
    fullName: 'Kavya Sree',
    email: 'kavya.s@outlook.com',
    phone: '9988776655',
    college: 'Andhra University',
    degree: 'MBA Marketing',
    year: 'Final Year',
    city: 'Vizag',
    track: 'Digital Marketing',
    experience: 'Beginner',
    resumeName: 'Kavya_Marketing_CV.pdf',
    linkedIn: 'linkedin.com/in/kavyasree',
    portfolio: '',
    behance: '',
    github: '',
    goals: 'Learn the secrets of organic growth and Google Ads funnel setups.',
    status: 'Approved',
    appliedDate: '2026-06-28'
  }
];

const roadmapSteps = [
  { step: '1', title: 'Application', desc: 'Apply online through our onboarding wizard.' },
  { step: '2', title: 'Selection', desc: 'Candidate review & screening call with mentors.' },
  { step: '3', title: 'Orientation', desc: 'Welcome session & alignment of personal growth goals.' },
  { step: '4', title: 'Learning Hub', desc: 'Weekly masterclasses covering real-world mechanics.' },
  { step: '5', title: 'Assignments', desc: 'Practical milestone assessments with review loops.' },
  { step: '6', title: 'Live Client Work', desc: 'Work directly on active TrendZ global client campaigns.' },
  { step: '7', title: 'Assessment', desc: 'Final review and mock client presentation.' },
  { step: '8', title: 'Certification', desc: 'Receive your unique, QR-verified certificate.' },
  { step: '9', title: 'Placement', desc: 'Get recommendations, references, and interview preps.' }
];

const faqItems = [
  {
    q: "Is this internship paid or free?",
    a: "We offer both select merit-based paid internships for advanced students, and structured training-based internships with deep mentorship depending on your experience stage. Detail pricing or stipends will be shared post-screening."
  },
  {
    q: "Can I do this internship remotely?",
    a: "Yes. We offer fully remote, hybrid, and offline operations at our Visakhapatnam offices, allowing switchers and students from all locations to join."
  },
  {
    q: "What is the duration of the tracks?",
    a: "Internship tracks range from 1 to 6 months depending on selected track depth and your available weekly hours."
  },
  {
    q: "Will I work on real clients?",
    a: "Absolutely. TrendZ works with brands across India, the UK, and Europe. You will gain actual experience under direct supervision of our specialists."
  },
  {
    q: "How does the QR verification work?",
    a: "Every certificate has a unique ID and a live QR code. Anyone (like potential recruiters) can scan the QR code to load the verification page on trendzmarketers.com to authenticate the candidate records instantly."
  }
];

const hallOfFame = [
  {
    name: "Vikram Malhotra",
    track: "Performance Marketing",
    award: "Highest Campaign ROI",
    achievement: "Generated 4.8x ROAS for a UK e-commerce client during Black Friday campaign.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200",
    color: "#A3FF00"
  },
  {
    name: "Sneha Reddy",
    track: "Brand Strategy & Copy",
    award: "Best Creative Concept",
    achievement: "Authored social campaigns that went viral with over 200k organic impressions.",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200",
    color: "#7C3AED"
  },
  {
    name: "Tariq Mahmood",
    track: "SEO & Growth",
    award: "Search Domination award",
    achievement: "Ranked 12 difficult target keywords on page 1 of Google in less than 90 days.",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200",
    color: "#06B6D4"
  }
];

const internshipTracks = [
  {
    title: 'Digital Marketing',
    duration: '3 Months',
    projects: 'Lead Generation, Funnels',
    skills: 'Strategy, Performance, Funnels',
    desc: 'Master full-funnel digital strategy, audience research, and strategic marketing layouts.'
  },
  {
    title: 'Social Media Marketing',
    duration: '2 Months',
    projects: 'Viral growth calendars, reels',
    skills: 'Framer Motion, Copy, Editing',
    desc: 'Plan, produce, and manage social channels with high-performance hooks and copy.'
  },
  {
    title: 'Performance Marketing',
    duration: '3 Months',
    projects: 'Meta Ads, Budget scaling',
    skills: 'Ads Manager, Tag manager, ROI',
    desc: 'Scale high-converting campaigns with meta ads, google ads, and pixel automation.'
  },
  {
    title: 'SEO Specialist',
    duration: '3 Months',
    projects: 'Rank 1 strategies, Audit checklists',
    skills: 'Semrush, Technical SEO, Schema',
    desc: 'Dominate organic search result pages, implement semantic structures, and run site speed audits.'
  },
  {
    title: 'Content Marketing',
    duration: '2 Months',
    projects: 'Brand storytelling, Email flows',
    skills: 'Blogs, Newsletters, Copywriting',
    desc: 'Draft high-retention content that hooks readers, feeds SEO bots, and converts leads.'
  },
  {
    title: 'Graphic Design',
    duration: '3 Months',
    projects: 'Brand Kits, Ads mockups',
    skills: 'Photoshop, Figma, Illustrator',
    desc: 'Create gorgeous visual systems, typography guidelines, and digital marketing materials.'
  },
  {
    title: 'Video Editing & Motion',
    duration: '3 Months',
    projects: 'Reels, YouTube edits, B-Rolls',
    skills: 'Premiere Pro, After Effects',
    desc: 'Produce high-tempo video formats, transitions, color grading, and dynamic overlays.'
  },
  {
    title: 'Website Development',
    duration: '6 Months',
    projects: 'React portfolios, Page builders',
    skills: 'React, Tailwind CSS, Vite, Git',
    desc: 'Develop responsive, highly interactive frontends matching industry web specifications.'
  },
  {
    title: 'AI Marketing',
    duration: '2 Months',
    projects: 'AI prompts, Content automations',
    skills: 'ChatGPT API, Zapier, Make',
    desc: 'Leverage AI engines and workflow builders to automate content generation and lead scoring.'
  },
  {
    title: 'Brand Strategy',
    duration: '3 Months',
    projects: 'GTM pitch, Corporate guidelines',
    skills: 'Market Research, Brand Voice',
    desc: 'Synthesize competitor studies, define corporate tone, and orchestrate brand launch blueprints.'
  }
];

const floatingTooltips: { [key: string]: string } = {
  'SEO': 'Search Engine Optimization, technical site audit, and keyword strategy.',
  'Google Ads': 'PPC Search and Display Ads campaigns configuration and budget optimizations.',
  'Meta Ads': 'Scaling conversions using Facebook, Instagram, and pixel custom tracking.',
  'Analytics': 'Google Analytics 4 event configurations, funnels mapping, and traffic reporting.',
  'Content': 'Visual and editorial templates creation matching corporate design systems.',
  'Copywriting': 'High-converting landing page hooks and social media description blueprints.',
  'Photoshop': 'Advanced photo manipulation and composite creative assets production.',
  'Illustrator': 'Vector brand design, typography mapping, and packaging outlines.',
  'Premiere Pro': 'Timeline storytelling, audio mixing, pacing, and color grading.',
  'Canva': 'Fast social templates preparation for quick-response marketing loops.',
  'AI Tools': 'ChatGPT API automation, prompt engineering, and automated asset generation.',
  'ChatGPT': 'Prompt architecture, scripts generation, and customer profile templates.',
  'Automation': 'CRM triggers, automated lead notifications, and workflow scaling via Zapier.',
  'Website Development': 'High-performance interactive web pages built in React and Tailwind.',
  'WordPress': 'Custom element builders, theme customization, and performance caching.',
  'Lead Generation': 'Funnels, forms, tracking, and pixel event parameters setup.',
  'Email Marketing': 'Auto-responder flows, retention emails, and layout designs.',
  'CRM': 'HubSpot tracking setups, lead lifecycle pipelines, and customer tagging.'
};

// ─── Floating Energy Particles Helper ────────────────────────
const FloatingParticles: React.FC = () => {
  const pieces = useMemo(() =>
    Array.from({ length: 22 }, (_, i) => ({
      left: `${2 + Math.random() * 96}%`,
      delay: Math.random() * 5,
      duration: 4 + Math.random() * 5,
      size: 2 + Math.random() * 4,
      color: ['#A3FF00', '#7C3AED', '#06B6D4', '#FFF'][Math.floor(Math.random() * 4)]
    })), []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {pieces.map((p, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full"
          style={{
            left: p.left,
            bottom: '0%',
            width: p.size,
            height: p.size,
            background: p.color,
            boxShadow: `0 0 ${p.size * 3}px ${p.color}`,
            opacity: 0.3
          }}
          animate={{
            y: [-20, -500, -900],
            x: [0, (Math.random() - 0.5) * 60, (Math.random() - 0.5) * 100],
            opacity: [0, 0.7, 0],
            scale: [0.6, 1.2, 0.4]
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: 'easeOut'
          }}
        />
      ))}
    </div>
  );
};

// ─── Success Confetti ────────────────────────────────────────
const Confetti: React.FC = () => {
  const pieces = useMemo(() =>
    Array.from({ length: 45 }, (_, i) => ({
      left: `${Math.random() * 100}%`,
      delay: Math.random() * 1.5,
      duration: 2 + Math.random() * 2,
      color: ['#A3FF00', '#7C3AED', '#06B6D4', '#fff'][Math.floor(Math.random() * 4)],
      size: 5 + Math.random() * 6
    })), []);

  return (
    <div className="fixed inset-0 pointer-events-none z-50">
      {pieces.map((p, i) => (
        <motion.div
          key={i}
          className="absolute"
          style={{
            left: p.left,
            top: '-20px',
            width: p.size,
            height: p.size,
            background: p.color,
            borderRadius: Math.random() > 0.5 ? '50%' : '2px',
            opacity: 0.8
          }}
          initial={{ y: -50, rotate: 0 }}
          animate={{
            y: window.innerHeight + 100,
            rotate: 720,
            opacity: [0.8, 0.8, 0]
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            ease: 'easeIn'
          }}
        />
      ))}
    </div>
  );
};

// ─── Component ───────────────────────────────────────────────

const TrendzAcademyPage: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();

  // Route verify parameter prefill
  const queryParams = new URLSearchParams(location.search);
  const verifyParam = queryParams.get('verify');

  // Core databases (using local state)
  const [certificates, setCertificates] = useState<CertificateRecord[]>(initialCertificates);
  const [applications, setApplications] = useState<ApplicationData[]>(initialApplications);

  // States
  const [searchId, setSearchId] = useState(verifyParam || '');
  const [verifyResult, setVerifyResult] = useState<CertificateRecord | null | 'NOT_FOUND'>(null);
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const [activeTrackCard, setActiveTrackCard] = useState<number | null>(null);
  const [activeRoadmap, setActiveRoadmap] = useState(-1);
  const [hoveredLearnIcon, setHoveredLearnIcon] = useState<string | null>(null);

  // Wizard state
  const [wizardStep, setWizardStep] = useState(0);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const [wizardErrors, setWizardErrors] = useState<string[]>([]);
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  // Admin section state
  const [adminMode, setAdminMode] = useState(false);
  const [adminNewName, setAdminNewName] = useState('');
  const [adminNewEmail, setAdminNewEmail] = useState('');
  const [adminNewTrack, setAdminNewTrack] = useState('Digital Marketing');
  const [adminNewDuration, setAdminNewDuration] = useState('3 Months');
  const [adminNewMentor, setAdminNewMentor] = useState('Raviteja Erram');

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    college: '',
    degree: '',
    year: '1st Year',
    city: '',
    track: '',
    experience: 'Beginner' as 'Beginner' | 'Intermediate' | 'Advanced',
    linkedIn: '',
    portfolio: '',
    behance: '',
    github: '',
    goals: ''
  });

  // Reference hooks for timeline
  const roadmapRef = useRef<HTMLDivElement>(null);
  const pageRef = useRef<HTMLDivElement>(null);

  // Auto-verify query parameter on load
  useEffect(() => {
    if (verifyParam) {
      const match = certificates.find(c => c.id.trim().toUpperCase() === verifyParam.trim().toUpperCase());
      if (match) {
        setVerifyResult(match);
        setTimeout(() => {
          document.getElementById('verification-results')?.scrollIntoView({ behavior: 'smooth' });
        }, 300);
      } else {
        setVerifyResult('NOT_FOUND');
      }
    }
  }, [verifyParam, certificates]);

  // Roadmap scroll monitor
  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          if (roadmapRef.current) {
            const rect = roadmapRef.current.getBoundingClientRect();
            const vh = window.innerHeight;
            if (rect.top < vh && rect.bottom > 0) {
              const progress = Math.max(0, Math.min(1, (vh - rect.top) / (rect.height + vh)));
              const idx = Math.floor(progress * roadmapSteps.length);
              setActiveRoadmap(Math.min(idx, roadmapSteps.length - 1));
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

  // Onboarding wizard handlers
  const updateField = useCallback((field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  }, []);

  const handleVerify = useCallback(() => {
    const match = certificates.find(c => c.id.trim().toUpperCase() === searchId.trim().toUpperCase());
    if (match) {
      setVerifyResult(match);
    } else {
      setVerifyResult('NOT_FOUND');
    }
  }, [searchId, certificates]);

  const handlePrevStep = useCallback(() => {
    if (wizardStep > 0) setWizardStep(s => s - 1);
  }, [wizardStep]);

  const validateStep = useCallback((step: number): boolean => {
    const errors: string[] = [];
    if (step === 0) {
      if (!formData.fullName.trim()) errors.push('Full Name is required');
      if (!formData.email.trim()) errors.push('Email is required');
      if (!formData.phone.trim()) errors.push('Phone is required');
      if (!formData.college.trim()) errors.push('College name is required');
    } else if (step === 1) {
      if (!formData.track) errors.push('Please select at least one internship track');
    }
    setWizardErrors(errors);
    return errors.length === 0;
  }, [formData]);

  const handleNextStep = useCallback(() => {
    if (validateStep(wizardStep)) {
      if (wizardStep < 5) setWizardStep(s => s + 1);
    }
  }, [wizardStep, validateStep]);

  const submitApplication = useCallback(async () => {
    setSubmitError(null);
    setIsSubmitting(true);

    const newApp: ApplicationData = {
      id: 'APP-' + Math.floor(1000 + Math.random() * 9000),
      fullName: formData.fullName,
      email: formData.email,
      phone: formData.phone,
      college: formData.college,
      degree: formData.degree,
      year: formData.year,
      city: formData.city,
      track: formData.track,
      experience: formData.experience,
      resumeName: resumeFile ? resumeFile.name : 'resume_upload_mock.pdf',
      linkedIn: formData.linkedIn,
      portfolio: formData.portfolio,
      behance: formData.behance,
      github: formData.github,
      goals: formData.goals,
      status: 'Pending',
      appliedDate: new Date().toISOString().split('T')[0]
    };

    const emailSubject = `New TrendZ Academy Application: ${formData.fullName}`;
    const emailData = {
      name: formData.fullName,
      email: formData.email,
      "Application ID": newApp.id,
      "Full Name": formData.fullName,
      "Email Address": formData.email,
      "Phone Number": formData.phone,
      "College Name": formData.college,
      "Degree/Specialization": formData.degree || 'Not provided',
      "Year of Study": formData.year,
      "City": formData.city || 'Not provided',
      "Selected Track": formData.track,
      "Experience Level": formData.experience,
      "Uploaded Resume": newApp.resumeName,
      "LinkedIn Profile": formData.linkedIn || 'Not provided',
      "Portfolio URL": formData.portfolio || 'Not provided',
      "Behance Profile": formData.behance || 'Not provided',
      "GitHub Username": formData.github || 'Not provided',
      "Career Goals/Vision": formData.goals
    };

    try {
      const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY_ACADEMY || 'dfb5d10c-8525-4a25-9113-cbaa71edb86f';
      const response = await sendEmailNotification(accessKey, emailSubject, emailData);
      
      if (response.success) {
        setApplications(prev => [newApp, ...prev]);
        setFormSubmitted(true);
        setShowConfetti(true);
        setTimeout(() => setShowConfetti(false), 5000);
      } else {
        setSubmitError(response.message || 'Failed to submit application email notification.');
      }
    } catch (error: any) {
      console.error('Email trigger failed:', error);
      setSubmitError(error?.message || 'Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  }, [formData, resumeFile]);

  const handleWhatsAppFallback = useCallback(() => {
    const whatsappMessage = `Hi TrendZ Team!\n\nNew TrendZ Academy Application:\n\nFull Name: ${formData.fullName}\nEmail: ${formData.email}\nPhone: ${formData.phone}\nCollege: ${formData.college}\nDegree/Specialization: ${formData.degree || 'Not provided'}\nYear: ${formData.year}\nCity: ${formData.city || 'Not provided'}\nSelected Track: ${formData.track}\nExperience: ${formData.experience}\nResume Name: ${resumeFile ? resumeFile.name : 'resume_upload_mock.pdf'}\nLinkedIn: ${formData.linkedIn || 'Not provided'}\nPortfolio: ${formData.portfolio || 'Not provided'}\nBehance: ${formData.behance || 'Not provided'}\nGitHub: ${formData.github || 'Not provided'}\n\nCareer Goals/Vision:\n${formData.goals}`;
    const encodedMessage = encodeURIComponent(whatsappMessage);
    window.open(`https://wa.me/918008804248?text=${encodedMessage}`, '_blank');
  }, [formData, resumeFile]);

  // Admin helpers
  const handleApproveApp = useCallback((appId: string) => {
    setApplications(prev =>
      prev.map(app => (app.id === appId ? { ...app, status: 'Approved' } : app))
    );
    // Generate cert mock database automatically
    const targetApp = applications.find(a => a.id === appId);
    if (targetApp) {
      const generatedId = `TZDM-2026-000${Math.floor(100 + Math.random() * 899)}`;
      const newCert: CertificateRecord = {
        id: generatedId,
        studentName: targetApp.fullName,
        email: targetApp.email,
        course: `${targetApp.track} Professional Program`,
        track: targetApp.track,
        duration: '3 Months',
        issueDate: new Date().toISOString().split('T')[0],
        status: 'Completed',
        mentorName: 'Raviteja Erram',
        verificationUrl: `https://trendzmarketers.com/trendz-academy?verify=${generatedId}`
      };
      setCertificates(prev => [newCert, ...prev]);
    }
  }, [applications]);

  const handleRejectApp = useCallback((appId: string) => {
    setApplications(prev =>
      prev.map(app => (app.id === appId ? { ...app, status: 'Rejected' } : app))
    );
  }, []);

  const handleCreateCertificate = useCallback((e: React.FormEvent) => {
    e.preventDefault();
    if (!adminNewName || !adminNewEmail) return;

    const code = Math.floor(100 + Math.random() * 900);
    const newCertId = `TZDM-2026-000${code}`;
    const record: CertificateRecord = {
      id: newCertId,
      studentName: adminNewName,
      email: adminNewEmail,
      course: `${adminNewTrack} Professional Program`,
      track: adminNewTrack,
      duration: adminNewDuration,
      issueDate: new Date().toISOString().split('T')[0],
      status: 'Completed',
      mentorName: adminNewMentor,
      verificationUrl: `https://trendzmarketers.com/trendz-academy?verify=${newCertId}`
    };

    setCertificates(prev => [record, ...prev]);
    setAdminNewName('');
    setAdminNewEmail('');
    alert(`Certificate generated: ${newCertId} for ${adminNewName}`);
  }, [adminNewName, adminNewEmail, adminNewTrack, adminNewDuration, adminNewMentor]);

  const handleDeleteCertificate = useCallback((certId: string) => {
    setCertificates(prev => prev.filter(c => c.id !== certId));
  }, []);

  const exportCSV = useCallback(() => {
    let csvContent = "data:text/csv;charset=utf-8,";
    csvContent += "Certificate ID,Student Name,Email,Track,Duration,Issue Date,Mentor\r\n";
    certificates.forEach(c => {
      csvContent += `${c.id},"${c.studentName}",${c.email},${c.track},${c.duration},${c.issueDate},${c.mentorName}\r\n`;
    });
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `trendz_academy_certificates_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }, [certificates]);

  return (
    <div className="bg-black text-white min-h-screen overflow-x-hidden" ref={pageRef}>
      <SEOHead
        title="TrendZ Academy | Premium Digital Marketing Internship"
        description="Accelerate your career in digital marketing, design, and website development. Earn certified master credentials, build portfolios, and work on real client campaigns."
        canonicalUrl="/trendz-academy"
        keywords="marketing internship, digital marketing certificate, vizag marketing academy, seo training, social media projects"
      />

      <Header activeSection="services" />

      {/* ── SECTION 1: HERO SECTION ───────────────────────────── */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-32 pb-20">
        {/* Glow Spheres */}
        <div className="absolute top-1/4 left-1/10 w-[500px] h-[500px] bg-[#A3FF00]/5 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/10 w-[450px] h-[450px] bg-purple-600/5 rounded-full blur-[160px] pointer-events-none" />

        {/* Floating Particles */}
        <FloatingParticles />

        {/* Matrix dot grid */}
        <div
          className="absolute inset-0 opacity-10 pointer-events-none"
          style={{
            backgroundImage: 'radial-gradient(circle, rgba(163, 255, 0, 0.2) 1.5px, transparent 1.5px)',
            backgroundSize: '45px 45px'
          }}
        />

        <div className="container mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Typography column */}
            <div className="lg:col-span-7 space-y-8">
              <motion.div
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#A3FF00]/10 border border-[#A3FF00]/30 rounded-full"
                initial={{ opacity: 0, y: -25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
              >
                <Sparkles className="w-4 h-4 text-[#A3FF00]" />
                <span className="text-xs uppercase tracking-widest font-black text-white">TrendZ Academy Accelerator</span>
              </motion.div>

              <motion.h1
                className="text-5xl md:text-7xl font-black leading-[1.08] tracking-tight text-white"
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 1, delay: 0.2 }}
              >
                Build Your <br />
                Digital Marketing <br />
                <span className="bg-gradient-to-r from-[#A3FF00] via-[#7ACC00] to-[#A3FF00] bg-clip-text text-transparent filter drop-shadow-[0_0_15px_rgba(163,255,0,0.35)]">
                  Career.
                </span>
              </motion.h1>

              <motion.div
                className="grid grid-cols-1 md:grid-cols-2 gap-4 text-gray-400 text-base md:text-lg max-w-2xl"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1, delay: 0.4 }}
              >
                <div className="flex items-start gap-2.5">
                  <CheckCircle className="w-5 h-5 text-[#A3FF00] flex-shrink-0 mt-1" />
                  <span>Work directly on active global client campaigns.</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <CheckCircle className="w-5 h-5 text-[#A3FF00] flex-shrink-0 mt-1" />
                  <span>Personal weekly feedback sessions from professionals.</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <CheckCircle className="w-5 h-5 text-[#A3FF00] flex-shrink-0 mt-1" />
                  <span>Construct a gorgeous, recruiter-ready portfolio.</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <CheckCircle className="w-5 h-5 text-[#A3FF00] flex-shrink-0 mt-1" />
                  <span>Secure a unique QR-verified digital certificate.</span>
                </div>
              </motion.div>

              <motion.div
                className="flex flex-wrap gap-4 pt-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
              >
                <button
                  onClick={() => document.getElementById('apply-wizard')?.scrollIntoView({ behavior: 'smooth' })}
                  className="px-8 py-4 bg-gradient-to-r from-[#A3FF00] to-[#7ACC00] hover:shadow-[0_0_30px_rgba(163,255,0,0.4)] text-black font-black uppercase text-sm tracking-wider rounded-full flex items-center gap-2 transition-all transform hover:-translate-y-0.5"
                >
                  Apply For Internship <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  onClick={() => document.getElementById('verification-section')?.scrollIntoView({ behavior: 'smooth' })}
                  className="px-8 py-4 bg-transparent border border-gray-700 hover:border-[#A3FF00] hover:text-[#A3FF00] text-white font-black uppercase text-sm tracking-wider rounded-full flex items-center gap-2 transition-all"
                >
                  Verify Certificate <QrCode className="w-4 h-4" />
                </button>
              </motion.div>
            </div>

            {/* Laptop Animation Space */}
            <div className="lg:col-span-5 relative flex justify-center items-center h-[500px]">
              {/* Laptop Perspective Wrapper */}
              <div className="tza-laptop-perspective relative z-10">
                <div className="tza-laptop-mockup w-[320px] md:w-[420px]">
                  {/* Screen Frame */}
                  <div className="tza-laptop-screen aspect-[16/10] p-4 flex flex-col justify-between">
                    {/* Screen reflection & code overlay */}
                    <div className="absolute inset-0 bg-gradient-to-tr from-[#A3FF00]/5 via-transparent to-purple-600/5 pointer-events-none" />
                    <div className="flex justify-between items-center text-[10px] text-gray-500 font-mono">
                      <span>trendz_academy.sh</span>
                      <div className="flex gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-red-500/60" />
                        <span className="w-2 h-2 rounded-full bg-yellow-500/60" />
                        <span className="w-2 h-2 rounded-full bg-green-500/60" />
                      </div>
                    </div>
                    {/* Inner glowing code screen */}
                    <div className="flex-1 flex flex-col justify-center items-center font-mono text-center space-y-3">
                      <motion.div
                        animate={{ scale: [1, 1.05, 1], opacity: [0.8, 1, 0.8] }}
                        transition={{ duration: 3, repeat: Infinity }}
                        className="text-[#A3FF00]"
                      >
                        <Award className="w-10 h-10 mx-auto" />
                      </motion.div>
                      <p className="text-white text-xs md:text-sm font-bold">TrendZ Academy Certificate v2</p>
                      <p className="text-[10px] text-[#A3FF00] uppercase tracking-widest font-black bg-[#A3FF00]/10 px-2 py-0.5 rounded">QR VERIFIED SYSTEM</p>
                    </div>
                    {/* Console footer */}
                    <div className="text-[9px] text-gray-600 font-mono flex justify-between">
                      <span>Lines: 2026</span>
                      <span>UTF-8</span>
                    </div>
                  </div>
                  {/* Keyboard Base */}
                  <div className="tza-laptop-keyboard aspect-[16/1] w-full" />
                </div>
              </div>

              {/* Orbiting Icons */}
              {[
                { label: 'Instagram', color: 'from-[#FF007F] to-[#7C3AED]', anim: 'tza-orbiting-icon-1', text: '📸' },
                { label: 'Google Ads', color: 'from-[#4285F4] to-[#0F9D58]', anim: 'tza-orbiting-icon-2', text: '📈' },
                { label: 'Analytics', color: 'from-[#F4B400] to-[#DB4437]', anim: 'tza-orbiting-icon-3', text: '📊' },
                { label: 'SEO', color: 'from-[#00F2FE] to-[#4FACFE]', anim: 'tza-orbiting-icon-4', text: '🔍' },
                { label: 'AI Strategy', color: 'from-[#A3FF00] to-[#7ACC00]', anim: 'tza-orbiting-icon-5', text: '🤖' },
                { label: 'Camera Ops', color: 'from-purple-600 to-indigo-800', anim: 'tza-orbiting-icon-6', text: '🎥' },
                { label: 'Meta Ads', color: 'from-[#3b5998] to-[#8b9dc3]', anim: 'tza-orbiting-icon-7', text: '🎯' },
                { label: 'ChatGPT', color: 'from-emerald-400 to-teal-700', anim: 'tza-orbiting-icon-8', text: '🧠' }
              ].map((item, i) => (
                <div
                  key={i}
                  className={`absolute w-12 h-12 rounded-2xl bg-gray-900 border border-gray-800 shadow-xl flex items-center justify-center pointer-events-auto ${item.anim}`}
                  style={{ zIndex: 12 }}
                >
                  <span className="text-xl" title={item.label}>{item.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 2: WHY TRENDZ ACADEMY ───────────────────────── */}
      <section className="py-24 border-t border-gray-900 relative">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <h2 className="text-4xl md:text-5xl font-black">Why TrendZ Academy?</h2>
            <p className="text-gray-400 text-lg">
              We bridges the gap between college curricula and high-performance digital marketing agencies.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: 'Learn', icon: BookOpen, desc: 'Receive dedicated mentorship from agency directors and senior experts.', glow: 'rgba(163, 255, 0, 0.15)' },
              { title: 'Practice', icon: Briefcase, desc: 'Deliver actual metrics and lead growth scripts for high-value brands.', glow: 'rgba(124, 58, 237, 0.15)' },
              { title: 'Build', icon: Layers, desc: 'Create deep portfolio presentations showcasing structured audits and mock designs.', glow: 'rgba(6, 182, 212, 0.15)' },
              { title: 'Certified', icon: Shield, desc: 'Earn verified digital credentials with permanent, unique verification credentials.', glow: 'rgba(245, 158, 11, 0.15)' }
            ].map((card, i) => (
              <motion.div
                key={i}
                className="tza-glass p-8 relative overflow-hidden flex flex-col justify-between min-h-[250px]"
                whileHover={{ y: -8, scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                {/* Radial ambient hover glow */}
                <div
                  className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{
                    background: `radial-gradient(circle at 50% 50%, ${card.glow} 0%, transparent 60%)`
                  }}
                />
                <div className="w-12 h-12 bg-white/5 rounded-xl border border-white/10 flex items-center justify-center mb-6">
                  <card.icon className="w-6 h-6 text-[#A3FF00]" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold mb-2 text-white">{card.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{card.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION 3: INTERNSHIP TRACKS ───────────────────────── */}
      <section className="py-24 bg-gray-950/40 relative">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <h2 className="text-4xl md:text-5xl font-black">Choose Your Path</h2>
            <p className="text-gray-400 text-lg">
              Select one of our highly specialized internship paths. Hover over a card to expand details.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {internshipTracks.map((track, i) => (
              <div
                key={i}
                className={`tza-glass p-6 cursor-pointer border ${
                  activeTrackCard === i ? 'tza-glass-active border-[#A3FF00]' : 'border-gray-800'
                }`}
                onClick={() => setActiveTrackCard(activeTrackCard === i ? null : i)}
                onMouseEnter={() => setActiveTrackCard(i)}
                onMouseLeave={() => setActiveTrackCard(null)}
              >
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-xl font-bold text-white pr-4">{track.title}</h3>
                  <span className="text-xs font-black uppercase text-[#A3FF00] bg-[#A3FF00]/10 px-2 py-1 rounded">
                    {track.duration}
                  </span>
                </div>
                <p className="text-gray-400 text-sm leading-relaxed mb-4">{track.desc}</p>

                {/* Animated expandable content */}
                <AnimatePresence>
                  {activeTrackCard === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden pt-4 border-t border-white/5 space-y-3"
                    >
                      <div className="flex justify-between text-xs">
                        <span className="text-gray-500 font-semibold uppercase">Projects:</span>
                        <span className="text-gray-300 text-right">{track.projects}</span>
                      </div>
                      <div className="flex justify-between text-xs">
                        <span className="text-gray-500 font-semibold uppercase">Skills Trained:</span>
                        <span className="text-gray-300 text-right">{track.skills}</span>
                      </div>
                      <div className="flex justify-between text-xs">
                        <span className="text-gray-500 font-semibold uppercase">Certification:</span>
                        <span className="text-[#A3FF00] font-bold">QR Verified Digital PDF</span>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION 4: WHAT YOU'LL LEARN ───────────────────────── */}
      <section className="py-24 relative overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <h2 className="text-4xl md:text-5xl font-black">Modern Technology Stack</h2>
            <p className="text-gray-400 text-lg">
              Get hands-on experience using the tools standard among top global digital agencies.
            </p>
          </div>

          {/* Grid of learn tags */}
          <div className="flex flex-wrap justify-center gap-4 max-w-4xl mx-auto">
            {Object.keys(floatingTooltips).map((iconLabel, i) => (
              <div
                key={i}
                className="tza-learn-icon-item px-5 py-3 rounded-full bg-gray-900 border border-gray-800 text-gray-400 text-sm font-semibold cursor-default select-none relative"
                onMouseEnter={() => setHoveredLearnIcon(iconLabel)}
                onMouseLeave={() => setHoveredLearnIcon(null)}
              >
                <span>{iconLabel}</span>
                {/* Micro tooltip */}
                <AnimatePresence>
                  {hoveredLearnIcon === iconLabel && (
                    <motion.div
                      className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-3 w-48 bg-gray-950 border border-gray-850 p-2.5 rounded-xl shadow-2xl z-40 text-center pointer-events-none"
                      initial={{ scale: 0.8, opacity: 0, y: 10 }}
                      animate={{ scale: 1, opacity: 1, y: 0 }}
                      exit={{ scale: 0.8, opacity: 0, y: 10 }}
                    >
                      <p className="text-xs text-gray-300 leading-normal">{floatingTooltips[iconLabel]}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION 5: TIMELINE ROADMAP ────────────────────────── */}
      <section className="py-24 bg-gray-950/40 relative" ref={roadmapRef}>
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <h2 className="text-4xl md:text-5xl font-black">Internship Roadmap</h2>
            <p className="text-gray-400 text-lg">
              Your structural path from onboarding to credentials validation.
            </p>
          </div>

          <div className="max-w-xl mx-auto relative pl-8 border-l-2 border-gray-800">
            {/* Scroll Glow indicator */}
            <div
              className="absolute left-[-2.5px] top-0 w-[3px] tza-timeline-flow-line"
              style={{
                height: `${((activeRoadmap + 1) / roadmapSteps.length) * 100}%`
              }}
            />

            <div className="space-y-12">
              {roadmapSteps.map((step, i) => (
                <div key={i} className="relative group">
                  {/* Glowing Node */}
                  <div
                    className={`absolute left-[-42px] top-1.5 w-7 h-7 rounded-full border-2 flex items-center justify-center text-xs font-black transition-all duration-300 ${
                      activeRoadmap >= i
                        ? 'bg-[#A3FF00] border-[#A3FF00] text-black shadow-[0_0_20px_rgba(163,255,0,0.5)]'
                        : 'bg-black border-gray-800 text-gray-500'
                    }`}
                  >
                    {step.step}
                  </div>
                  <div>
                    <h3
                      className={`text-xl font-bold transition-colors duration-300 ${
                        activeRoadmap >= i ? 'text-white' : 'text-gray-500'
                      }`}
                    >
                      {step.title}
                    </h3>
                    <p
                      className={`text-sm mt-1 transition-colors duration-300 ${
                        activeRoadmap >= i ? 'text-gray-400' : 'text-gray-650'
                      }`}
                    >
                      {step.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 6: INTERNSHIP DETAILS HIGHLIGHTS ────────────── */}
      <section className="py-24 relative">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <h2 className="text-4xl md:text-5xl font-black">Internship Structure</h2>
            <p className="text-gray-400 text-lg">
              Everything you need to know about program terms and criteria.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { label: 'Duration', val: '1, 2, 3, or 6 Months options' },
              { label: 'Operational Mode', val: 'Online, Offline (Vizag Office), or Hybrid' },
              { label: 'Eligibility', val: 'Graduates, Students, Freshers, Career Switchers' },
              { label: 'Expert Mentorship', val: 'Weekly Masterclasses, Assignments, Live Feedback' },
              { label: 'Verified Certificates', val: 'QR Verified Search Database, Unique Digital ID' },
              { label: 'Core Projects', val: 'Real Client Campaigns, Comprehensive Audit Portfolios' }
            ].map((detail, i) => (
              <div key={i} className="tza-glass p-6 border border-gray-850 flex flex-col justify-between">
                <span className="text-xs text-[#A3FF00] font-black uppercase tracking-widest">{detail.label}</span>
                <p className="text-lg font-bold text-white mt-3">{detail.val}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION 7: WIZARD FORM & SUCCESS SCREEN ────────────── */}
      <section id="apply-wizard" className="py-24 bg-gray-950/40 relative">
        <div className="container mx-auto px-4 max-w-3xl">
          {formSubmitted ? (
            /* SUCCESS CONTAINER */
            <div className="text-center py-12 space-y-8">
              {showConfetti && <Confetti />}
              <div className="flex justify-center">
                {/* Doors Open Effect */}
                <div className="tza-portal-door w-[240px] h-[340px] relative">
                  <div className="absolute inset-0 bg-[#A3FF00]/10 flex items-center justify-center tza-door-reveal">
                    <Award className="w-16 h-16 text-[#A3FF00] drop-shadow-[0_0_20px_#A3FF00]" />
                  </div>
                </div>
              </div>
              <h3 className="text-4xl md:text-5xl font-black text-white">
                Welcome To <br />
                <span className="bg-gradient-to-r from-[#A3FF00] to-[#7ACC00] bg-clip-text text-transparent">
                  TrendZ Academy.
                </span>
              </h3>
              <div className="text-gray-400 text-base max-w-lg mx-auto space-y-3">
                <p>Your internship application has been submitted successfully.</p>
                <p className="text-sm text-gray-500">Our mentors will review your credentials and get back to you shortly.</p>
              </div>
              <button
                onClick={() => setFormSubmitted(false)}
                className="px-6 py-3 bg-gray-900 border border-gray-800 hover:border-[#A3FF00] hover:text-[#A3FF00] text-sm font-semibold rounded-full transition-colors"
              >
                Submit Another Application
              </button>
            </div>
          ) : (
            /* WIZARD CONTAINER */
            <div className="tza-glass p-8 md:p-12 border border-gray-850 shadow-2xl relative">
              <div className="absolute top-4 right-6 text-xs text-gray-500 font-bold">
                Step {wizardStep + 1} of 6
              </div>

              {/* Progress bar */}
              <div className="w-full bg-white/5 h-1.5 rounded-full mb-8 overflow-hidden">
                <div
                  className="bg-[#A3FF00] h-full rounded-full transition-all duration-500"
                  style={{ width: `${((wizardStep + 1) / 6) * 100}%` }}
                />
              </div>

              <h3 className="text-3xl font-black text-white mb-6">Internship Application</h3>

              {wizardErrors.length > 0 && (
                <div className="mb-6 bg-red-950/20 border border-red-800/50 p-4 rounded-xl space-y-1">
                  {wizardErrors.map((err, idx) => (
                    <div key={idx} className="text-red-400 text-xs flex items-center gap-1.5">
                      <AlertCircle className="w-3.5 h-3.5" />
                      <span>{err}</span>
                    </div>
                  ))}
                </div>
              )}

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

              {/* STEP 1: Personal Details */}
              {wizardStep === 0 && (
                <div className="space-y-4">
                  <h4 className="text-lg font-bold text-gray-300">Personal Details</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <input
                      type="text"
                      placeholder="Full Name *"
                      value={formData.fullName}
                      onChange={e => updateField('fullName', e.target.value)}
                      className="px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:border-[#A3FF00] focus:outline-none"
                    />
                    <input
                      type="email"
                      placeholder="Email Address *"
                      value={formData.email}
                      onChange={e => updateField('email', e.target.value)}
                      className="px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:border-[#A3FF00] focus:outline-none"
                    />
                    <input
                      type="tel"
                      placeholder="Phone Number *"
                      value={formData.phone}
                      onChange={e => updateField('phone', e.target.value)}
                      className="px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:border-[#A3FF00] focus:outline-none"
                    />
                    <input
                      type="text"
                      placeholder="College / University Name *"
                      value={formData.college}
                      onChange={e => updateField('college', e.target.value)}
                      className="px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:border-[#A3FF00] focus:outline-none"
                    />
                    <input
                      type="text"
                      placeholder="Degree / Course"
                      value={formData.degree}
                      onChange={e => updateField('degree', e.target.value)}
                      className="px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:border-[#A3FF00] focus:outline-none"
                    />
                    <select
                      value={formData.year}
                      onChange={e => updateField('year', e.target.value)}
                      className="px-4 py-3 bg-[#0d0d0d] border border-white/10 rounded-xl focus:border-[#A3FF00] focus:outline-none"
                    >
                      <option value="1st Year">1st Year</option>
                      <option value="2nd Year">2nd Year</option>
                      <option value="3rd Year">3rd Year</option>
                      <option value="Final Year">Final Year</option>
                      <option value="Graduated">Graduated / Switcher</option>
                    </select>
                    <input
                      type="text"
                      placeholder="City *"
                      value={formData.city}
                      onChange={e => updateField('city', e.target.value)}
                      className="px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:border-[#A3FF00] focus:outline-none md:col-span-2"
                    />
                  </div>
                </div>
              )}

              {/* STEP 2: Choose Internship */}
              {wizardStep === 1 && (
                <div className="space-y-4">
                  <h4 className="text-lg font-bold text-gray-300">Choose Track</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {[
                      'Digital Marketing', 'SEO', 'Social Media Marketing',
                      'Performance Marketing', 'Graphic Design', 'Video Editing',
                      'AI Marketing', 'Website Development'
                    ].map(trackName => (
                      <div
                        key={trackName}
                        onClick={() => updateField('track', trackName)}
                        className={`p-4 rounded-xl border text-sm font-semibold cursor-pointer transition-all ${
                          formData.track === trackName
                            ? 'bg-[#A3FF00]/10 border-[#A3FF00] text-[#A3FF00]'
                            : 'bg-white/5 border-white/10 text-white'
                        }`}
                      >
                        {trackName}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* STEP 3: Experience */}
              {wizardStep === 2 && (
                <div className="space-y-4">
                  <h4 className="text-lg font-bold text-gray-300">Experience Stage</h4>
                  <div className="grid grid-cols-1 gap-3">
                    {[
                      { id: 'Beginner', title: 'Beginner', desc: 'No practical experience, hoping to learn core frameworks.' },
                      { id: 'Intermediate', title: 'Intermediate', desc: 'Know basics, worked on simple personal/mock campaigns.' },
                      { id: 'Advanced', title: 'Advanced', desc: 'Built campaigns before, looking to master advanced agency tools.' }
                    ].map(stage => (
                      <div
                        key={stage.id}
                        onClick={() => updateField('experience', stage.id)}
                        className={`p-5 rounded-xl border cursor-pointer transition-all ${
                          formData.experience === stage.id
                            ? 'bg-[#A3FF00]/10 border-[#A3FF00]'
                            : 'bg-white/5 border-white/10'
                        }`}
                      >
                        <h5 className="font-bold text-white">{stage.title}</h5>
                        <p className="text-xs text-gray-400 mt-1">{stage.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* STEP 4: Portfolio */}
              {wizardStep === 3 && (
                <div className="space-y-4">
                  <h4 className="text-lg font-bold text-gray-300">Portfolio & Resume Links</h4>
                  <div className="space-y-3">
                    <div className="p-6 border border-dashed border-white/20 rounded-xl text-center cursor-pointer hover:border-[#A3FF00] transition-colors relative">
                      <input
                        type="file"
                        onChange={e => {
                          if (e.target.files) setResumeFile(e.target.files[0]);
                        }}
                        className="absolute inset-0 opacity-0 cursor-pointer"
                      />
                      <p className="text-sm font-semibold text-gray-300">
                        {resumeFile ? `Selected: ${resumeFile.name}` : 'Drop Resume PDF or Click to Select File'}
                      </p>
                      <p className="text-xs text-gray-500 mt-1">PDF format preferred, max 5MB</p>
                    </div>

                    <input
                      type="text"
                      placeholder="LinkedIn URL"
                      value={formData.linkedIn}
                      onChange={e => updateField('linkedIn', e.target.value)}
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:border-[#A3FF00] focus:outline-none text-sm"
                    />
                    <input
                      type="text"
                      placeholder="Portfolio Website / Link"
                      value={formData.portfolio}
                      onChange={e => updateField('portfolio', e.target.value)}
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:border-[#A3FF00] focus:outline-none text-sm"
                    />
                    <input
                      type="text"
                      placeholder="Behance / Dribbble Link (Design Tracks)"
                      value={formData.behance}
                      onChange={e => updateField('behance', e.target.value)}
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:border-[#A3FF00] focus:outline-none text-sm"
                    />
                    <input
                      type="text"
                      placeholder="GitHub Link (Web Tracks)"
                      value={formData.github}
                      onChange={e => updateField('github', e.target.value)}
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:border-[#A3FF00] focus:outline-none text-sm"
                    />
                  </div>
                </div>
              )}

              {/* STEP 5: Goals */}
              {wizardStep === 4 && (
                <div className="space-y-4">
                  <h4 className="text-lg font-bold text-gray-300">Career Goals</h4>
                  <textarea
                    placeholder="Tell us about yourself. Why do you want to join TrendZ? What are your career goals?"
                    value={formData.goals}
                    onChange={e => updateField('goals', e.target.value)}
                    className="w-full p-4 bg-white/5 border border-white/10 rounded-xl focus:border-[#A3FF00] focus:outline-none h-44 text-sm"
                  />
                </div>
              )}

              {/* STEP 6: Review */}
              {wizardStep === 5 && (
                <div className="space-y-4 text-sm">
                  <h4 className="text-lg font-bold text-gray-300">Review Application</h4>
                  <div className="p-4 bg-white/5 rounded-xl border border-white/10 space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-500">Name:</span>
                      <span className="text-white font-bold">{formData.fullName}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">Email:</span>
                      <span className="text-white">{formData.email}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">Track Chosen:</span>
                      <span className="text-[#A3FF00] font-bold">{formData.track}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">Experience:</span>
                      <span className="text-white">{formData.experience}</span>
                    </div>
                    {resumeFile && (
                      <div className="flex justify-between">
                        <span className="text-gray-500">Resume:</span>
                        <span className="text-white">{resumeFile.name}</span>
                      </div>
                    )}
                  </div>
                  <p className="text-xs text-gray-500 italic">
                    By submitting, you certify that all information supplied is accurate.
                  </p>
                </div>
              )}

              {/* Navigation Controls */}
              <div className="flex justify-between items-center mt-8 pt-6 border-t border-white/5">
                {wizardStep > 0 ? (
                  <button
                    onClick={handlePrevStep}
                    className="px-5 py-2.5 bg-transparent border border-white/10 text-white rounded-full flex items-center gap-1.5 text-xs font-semibold hover:border-white transition-colors"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" /> Back
                  </button>
                ) : (
                  <div />
                )}

                {wizardStep < 5 ? (
                  <button
                    onClick={handleNextStep}
                    className="px-6 py-2.5 bg-[#A3FF00] text-black rounded-full flex items-center gap-1.5 text-xs font-black uppercase tracking-wider hover:bg-[#7ACC00] transition-colors"
                  >
                    Next <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                ) : (
                  <button
                    onClick={submitApplication}
                    disabled={isSubmitting}
                    className="px-8 py-3 bg-[#A3FF00] disabled:bg-[#A3FF00]/50 text-black font-black uppercase text-sm tracking-wider rounded-full shadow-[0_0_20px_rgba(163,255,0,0.3)] hover:bg-[#7ACC00] transition-colors disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? 'Submitting...' : 'Apply to TrendZ Academy'}
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* ── SECTION 8: CERTIFICATE PREVIEW ───────────────────────── */}
      <section className="py-24 relative overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <h2 className="text-4xl md:text-5xl font-black">Digital Certificate Preview</h2>
            <p className="text-gray-400 text-lg">
              Earn an industry-respected corporate certificate complete with a unique identification system and QR code verification links.
            </p>
          </div>

          <div className="max-w-4xl mx-auto bg-black border border-gray-800 rounded-3xl p-8 md:p-12 tza-cert-shadow relative">
            {/* Cert frame elements */}
            <div className="absolute top-6 left-6 right-6 bottom-6 border border-[#A3FF00]/15 pointer-events-none rounded-2xl" />

            <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-b border-gray-900 pb-8 mb-8 gap-6">
              <div className="flex items-center gap-3">
                <img src="/trendz logo svg.svg" alt="TrendZ Logo" className="h-12 w-auto" />
                <div>
                  <h4 className="text-lg font-bold tracking-wider text-white">TRENDZ MARKETERS</h4>
                  <p className="text-[10px] text-gray-500 font-mono">GLOBAL DIGITAL AGENCY</p>
                </div>
              </div>
              <div className="text-right">
                <span className="px-3 py-1 bg-white/5 border border-white/10 rounded text-[10px] font-mono text-[#A3FF00]">
                  VERIFICATION ID: TZDM-2026-000154
                </span>
              </div>
            </div>

            <div className="text-center space-y-6 py-6">
              <span className="text-[#A3FF00] uppercase tracking-widest text-xs font-black">CERTIFICATE OF COMPLETION</span>
              <h3 className="text-3xl md:text-5xl font-serif italic text-white font-medium">Ananya Sharma</h3>
              <p className="text-gray-400 text-sm max-w-xl mx-auto leading-relaxed">
                has successfully fulfilled all academic criteria and professional milestones for the advanced program of
              </p>
              <h4 className="text-2xl md:text-3xl font-black text-white">Advanced Digital Marketing Masterclass</h4>
              <p className="text-gray-500 text-xs">
                Duration: 3 Months (Completed: May 10, 2026)
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-8 border-t border-gray-900 items-end">
              <div className="text-center md:text-left space-y-2">
                <div className="tza-cert-signature text-[#A3FF00] text-3xl font-medium">Raviteja Erram</div>
                <p className="text-[10px] text-gray-500 font-mono border-t border-gray-900 pt-2">RAVITEJA ERRAM <br />CO-FOUNDER & CREATIVE DIRECTOR</p>
              </div>

              <div className="flex justify-center">
                <div className="p-3 bg-white rounded-xl">
                  {/* Dynamic mini SVG QR mockup */}
                  <svg className="w-20 h-20" viewBox="0 0 100 100">
                    <rect width="100" height="100" fill="white" />
                    <rect x="10" y="10" width="20" height="20" fill="black" />
                    <rect x="15" y="15" width="10" height="10" fill="white" />
                    <rect x="70" y="10" width="20" height="20" fill="black" />
                    <rect x="75" y="15" width="10" height="10" fill="white" />
                    <rect x="10" y="70" width="20" height="20" fill="black" />
                    <rect x="15" y="75" width="10" height="10" fill="white" />
                    <rect x="40" y="40" width="20" height="20" fill="black" />
                    {/* Random noise path */}
                    <path d="M 40,10 H 50 V 20 H 40 Z M 70,70 H 80 V 85 H 90 V 90 H 70 Z" fill="black" />
                  </svg>
                </div>
              </div>

              <div className="text-center md:text-right space-y-2">
                <div className="tza-cert-signature text-purple-400 text-3xl font-medium">Aditya Varma</div>
                <p className="text-[10px] text-gray-500 font-mono border-t border-gray-900 pt-2">ADITYA VARMA <br />CO-FOUNDER & BUSINESS HEAD</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 9: CERTIFICATE VERIFICATION ─────────────────── */}
      <section id="verification-section" className="py-24 bg-gray-950/40 relative">
        <div className="container mx-auto px-4 max-w-3xl">
          <div className="text-center max-w-xl mx-auto mb-12 space-y-4">
            <h2 className="text-3xl md:text-4xl font-black">Verify Internship Credentials</h2>
            <p className="text-gray-400 text-sm">
              Enter the unique Certificate ID (found on the top-right of your certificate) to verify candidate transcripts.
            </p>
          </div>

          <div className="tza-glass p-6 md:p-8 border border-gray-850 flex flex-col md:flex-row gap-4 items-center">
            <div className="flex-1 w-full relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-500 w-5 h-5" />
              <input
                type="text"
                placeholder="Enter Certificate ID (e.g. TZDM-2026-000154)"
                value={searchId}
                onChange={e => setSearchId(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handleVerify()}
                className="w-full pl-12 pr-4 py-4 bg-white/5 border border-white/10 rounded-full text-white placeholder-gray-500 focus:border-[#A3FF00] focus:outline-none"
              />
            </div>
            <button
              onClick={handleVerify}
              className="w-full md:w-auto px-8 py-4 bg-[#A3FF00] hover:bg-[#7ACC00] text-black font-black uppercase text-sm tracking-wider rounded-full transition-all"
            >
              Verify Certificate
            </button>
          </div>

          {/* Verification Results Panel */}
          <div id="verification-results" className="mt-8">
            <AnimatePresence mode="wait">
              {verifyResult && verifyResult !== 'NOT_FOUND' && (
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="tza-glass p-6 md:p-8 border border-green-500/20 bg-green-950/5 rounded-2xl space-y-6"
                >
                  <div className="flex items-center gap-3 border-b border-white/5 pb-4">
                    <CheckCircle className="w-8 h-8 text-[#A3FF00]" />
                    <div>
                      <h4 className="text-xl font-bold text-white">Certificate Verified</h4>
                      <p className="text-xs text-gray-500">Record found in the TrendZ Academy Directory</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                    <div className="flex justify-between p-2.5 bg-white/5 rounded-lg">
                      <span className="text-gray-500">Intern Name:</span>
                      <span className="text-white font-bold">{verifyResult.studentName}</span>
                    </div>
                    <div className="flex justify-between p-2.5 bg-white/5 rounded-lg">
                      <span className="text-gray-500">Internship Track:</span>
                      <span className="text-[#A3FF00] font-bold">{verifyResult.track}</span>
                    </div>
                    <div className="flex justify-between p-2.5 bg-white/5 rounded-lg col-span-1 md:col-span-2">
                      <span className="text-gray-500">Completed Program:</span>
                      <span className="text-white font-semibold">{verifyResult.course}</span>
                    </div>
                    <div className="flex justify-between p-2.5 bg-white/5 rounded-lg">
                      <span className="text-gray-500">Duration:</span>
                      <span className="text-white">{verifyResult.duration}</span>
                    </div>
                    <div className="flex justify-between p-2.5 bg-white/5 rounded-lg">
                      <span className="text-gray-500">Issue Date:</span>
                      <span className="text-white font-mono">{verifyResult.issueDate}</span>
                    </div>
                    <div className="flex justify-between p-2.5 bg-white/5 rounded-lg">
                      <span className="text-gray-500">Certificate ID:</span>
                      <span className="text-[#A3FF00] font-mono">{verifyResult.id}</span>
                    </div>
                    <div className="flex justify-between p-2.5 bg-white/5 rounded-lg">
                      <span className="text-gray-500">Mentor:</span>
                      <span className="text-white">{verifyResult.mentorName}</span>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-4 pt-4 border-t border-white/5">
                    <button
                      onClick={() => alert('Mock PDF Download Triggered')}
                      className="px-5 py-2.5 bg-white/5 hover:bg-white/10 border border-white/10 text-white text-xs font-bold rounded-full flex items-center gap-1.5 transition-all"
                    >
                      <Download className="w-3.5 h-3.5" /> Download PDF
                    </button>
                    <a
                      href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(verifyResult.verificationUrl)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-5 py-2.5 bg-[#0077b5] text-white text-xs font-bold rounded-full flex items-center gap-1.5 transition-all"
                    >
                      <Share2 className="w-3.5 h-3.5" /> Share on LinkedIn
                    </a>
                  </div>
                </motion.div>
              )}

              {verifyResult === 'NOT_FOUND' && (
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="tza-glass p-6 md:p-8 border border-red-500/20 bg-red-950/5 rounded-2xl text-center space-y-4"
                >
                  <AlertCircle className="w-12 h-12 text-red-500 mx-auto" />
                  <div>
                    <h4 className="text-xl font-bold text-white">Certificate Not Found</h4>
                    <p className="text-sm text-gray-400 mt-1">
                      No candidate record matches the ID: <span className="text-red-400 font-mono font-bold">{searchId}</span>.
                    </p>
                  </div>
                  <button
                    onClick={() => {
                      setVerifyResult(null);
                      setSearchId('');
                    }}
                    className="px-6 py-2 bg-white/5 border border-white/10 hover:border-white text-xs font-semibold rounded-full transition-colors"
                  >
                    Try Again
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* ── BONUS SECTION: HALL OF FAME ───────────────────────── */}
      <section className="py-24 relative">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <h2 className="text-4xl md:text-5xl font-black">Student Hall of Fame</h2>
            <p className="text-gray-400 text-lg">
              Recognizing our top performing alumni interns who drove significant impact during their terms.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {hallOfFame.map((student, i) => (
              <div key={i} className="tza-glass p-6 border border-gray-850 relative overflow-hidden flex flex-col justify-between">
                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    <img
                      src={student.image}
                      alt={student.name}
                      className="w-14 h-14 rounded-full object-cover border border-white/10"
                    />
                    <div>
                      <h4 className="text-lg font-bold text-white">{student.name}</h4>
                      <span className="text-xs text-gray-500">{student.track}</span>
                    </div>
                  </div>
                  <span
                    className="inline-block text-[10px] font-black uppercase px-2 py-0.5 rounded"
                    style={{ background: `${student.color}15`, color: student.color }}
                  >
                    {student.award}
                  </span>
                  <p className="text-gray-400 text-sm leading-relaxed italic mt-2">
                    "{student.achievement}"
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION 12: FAQ ACCORDION ─────────────────────────── */}
      <section className="py-24 bg-gray-950/40 relative">
        <div className="container mx-auto px-4 max-w-3xl">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <h2 className="text-4xl md:text-5xl font-black">Frequently Asked Questions</h2>
            <p className="text-gray-400 text-lg">
              Everything you need to know to get started.
            </p>
          </div>

          <div className="space-y-4">
            {faqItems.map((item, idx) => (
              <div key={idx} className="tza-glass border border-gray-850 overflow-hidden">
                <button
                  onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
                  className="w-full px-6 py-5 text-left flex justify-between items-center hover:bg-white/5 transition-colors"
                >
                  <span className="font-bold text-white text-base md:text-lg">{item.q}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-gray-500 transition-transform ${activeFaq === idx ? 'rotate-180' : ''}`}
                  />
                </button>
                <AnimatePresence>
                  {activeFaq === idx && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <p className="px-6 pb-6 text-gray-400 text-sm leading-relaxed">{item.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION 10: ADMIN FEATURES CONTROL DESK ────────────── */}
      <section className="py-12 border-t border-gray-900 bg-gray-950/90 relative">
        <div className="container mx-auto px-4 max-w-4xl text-center space-y-6">
          <div className="flex flex-col items-center gap-3">
            <Shield className="w-10 h-10 text-[#A3FF00]" />
            <h3 className="text-2xl font-black text-white">TrendZ Academy Administrative Suite</h3>
            <p className="text-gray-500 text-xs max-w-lg">
              Authorized personnel only. Turn on Admin Mode to review applicant logs, manually register certificates, and export directories.
            </p>
          </div>

          <button
            onClick={() => setAdminMode(!adminMode)}
            className="px-6 py-2.5 bg-gray-900 border border-gray-850 hover:border-[#A3FF00] hover:text-[#A3FF00] text-xs font-bold uppercase tracking-wider rounded-full transition-all"
          >
            {adminMode ? 'Hide Admin Desk' : 'Open Admin Desk'}
          </button>

          <AnimatePresence>
            {adminMode && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.4 }}
                className="overflow-hidden text-left space-y-8 pt-8 border-t border-white/5 mt-6"
              >
                {/* Certificates Generator */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                  <div className="lg:col-span-5 bg-white/5 border border-white/10 p-6 rounded-2xl space-y-4">
                    <h4 className="text-lg font-bold text-white flex items-center gap-2">
                      <Award className="w-4 h-4 text-[#A3FF00]" />
                      Manual Cert Generator
                    </h4>
                    <form onSubmit={handleCreateCertificate} className="space-y-3 text-xs">
                      <input
                        type="text"
                        placeholder="Student Name"
                        value={adminNewName}
                        onChange={e => setAdminNewName(e.target.value)}
                        className="w-full px-3 py-2.5 bg-[#000] border border-white/10 rounded-lg text-white"
                        required
                      />
                      <input
                        type="email"
                        placeholder="Email Address"
                        value={adminNewEmail}
                        onChange={e => setAdminNewEmail(e.target.value)}
                        className="w-full px-3 py-2.5 bg-[#000] border border-white/10 rounded-lg text-white"
                        required
                      />
                      <select
                        value={adminNewTrack}
                        onChange={e => setAdminNewTrack(e.target.value)}
                        className="w-full px-3 py-2.5 bg-[#000] border border-white/10 rounded-lg text-white"
                      >
                        <option value="Digital Marketing">Digital Marketing</option>
                        <option value="SEO">SEO</option>
                        <option value="Social Media Marketing">Social Media Marketing</option>
                        <option value="Performance Marketing">Performance Marketing</option>
                        <option value="Website Development">Website Development</option>
                      </select>
                      <button
                        type="submit"
                        className="w-full py-2.5 bg-[#A3FF00] hover:bg-[#7ACC00] text-black font-black uppercase rounded-lg transition-colors"
                      >
                        Generate Verified Certificate
                      </button>
                    </form>
                  </div>

                  {/* Applicants Log */}
                  <div className="lg:col-span-7 bg-white/5 border border-white/10 p-6 rounded-2xl space-y-4 flex flex-col justify-between">
                    <div className="space-y-4">
                      <h4 className="text-lg font-bold text-white flex items-center gap-2">
                        <Users className="w-4 h-4 text-[#A3FF00]" />
                        Applicant Screening Queue ({applications.length})
                      </h4>
                      <div className="space-y-3 max-h-[220px] overflow-y-auto pr-2 tza-scrollbar">
                        {applications.map(app => (
                          <div key={app.id} className="p-3 bg-black/40 border border-white/5 rounded-xl space-y-2 text-xs">
                            <div className="flex justify-between">
                              <span className="font-bold text-white">{app.fullName} ({app.id})</span>
                              <span className={`px-2 py-0.5 rounded text-[10px] ${
                                app.status === 'Approved' ? 'bg-green-950/60 text-green-400' :
                                app.status === 'Rejected' ? 'bg-red-950/60 text-red-400' : 'bg-yellow-950/60 text-yellow-400'
                              }`}>{app.status}</span>
                            </div>
                            <div className="flex justify-between text-gray-500">
                              <span>Track: {app.track}</span>
                              <span>Date: {app.appliedDate}</span>
                            </div>
                            {app.status === 'Pending' && (
                              <div className="flex gap-2 pt-1.5 border-t border-white/5">
                                <button
                                  onClick={() => handleApproveApp(app.id)}
                                  className="px-3 py-1 bg-green-800 hover:bg-green-700 text-white rounded text-[10px] font-bold"
                                >
                                  Approve & Certify
                                </button>
                                <button
                                  onClick={() => handleRejectApp(app.id)}
                                  className="px-3 py-1 bg-red-800 hover:bg-red-700 text-white rounded text-[10px] font-bold"
                                >
                                  Reject
                                </button>
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Certificates records directory */}
                <div className="bg-white/5 border border-white/10 p-6 rounded-2xl space-y-4">
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                    <h4 className="text-lg font-bold text-white flex items-center gap-2">
                      <FileSpreadsheet className="w-4 h-4 text-[#A3FF00]" />
                      Certificate Register Logs ({certificates.length})
                    </h4>
                    <button
                      onClick={exportCSV}
                      className="px-4 py-1.5 bg-[#A3FF00]/10 border border-[#A3FF00]/30 hover:bg-[#A3FF00]/20 text-[#A3FF00] rounded-full text-xs font-bold flex items-center gap-1.5"
                    >
                      <FileSpreadsheet className="w-3.5 h-3.5" /> Export CSV Directory
                    </button>
                  </div>

                  <div className="overflow-x-auto tza-scrollbar">
                    <table className="w-full text-xs text-gray-400 text-left border-collapse">
                      <thead>
                        <tr className="border-b border-white/10 text-white font-bold">
                          <th className="py-2.5 pr-4">Certificate ID</th>
                          <th className="py-2.5 pr-4">Student Name</th>
                          <th className="py-2.5 pr-4">Internship Track</th>
                          <th className="py-2.5 pr-4">Mentor</th>
                          <th className="py-2.5 pr-4">Issue Date</th>
                          <th className="py-2.5 pr-4 text-center">Action</th>
                        </tr>
                      </thead>
                      <tbody>
                        {certificates.map(c => (
                          <tr key={c.id} className="border-b border-white/5 hover:bg-white/5">
                            <td className="py-2.5 pr-4 font-mono text-[#A3FF00]">{c.id}</td>
                            <td className="py-2.5 pr-4 text-white font-semibold">{c.studentName}</td>
                            <td className="py-2.5 pr-4">{c.track}</td>
                            <td className="py-2.5 pr-4">{c.mentorName}</td>
                            <td className="py-2.5 pr-4 font-mono">{c.issueDate}</td>
                            <td className="py-2.5 pr-4 text-center">
                              <button
                                onClick={() => handleDeleteCertificate(c.id)}
                                className="text-red-400 hover:text-red-500 p-1"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* ── SECTION 13: FINAL CTA SECTION ─────────────────────── */}
      <section className="py-28 relative overflow-hidden bg-black text-center">
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#A3FF00]/5 rounded-full blur-[200px] pointer-events-none" />
        <div className="container mx-auto px-4 max-w-4xl relative z-10 space-y-8">
          <motion.div
            className="flex justify-center mb-6 tza-pulse-z-glow"
            animate={{ scale: [1, 1.06, 1] }}
            transition={{ duration: 4, repeat: Infinity }}
          >
            <img src="/trendz logo svg.svg" alt="TrendZ Z Logo" className="h-28 w-auto" />
          </motion.div>
          <h2 className="text-5xl md:text-7xl font-black text-white leading-tight">
            Ready To Build <br />
            Your Career?
          </h2>
          <p className="text-gray-400 text-lg md:text-xl max-w-xl mx-auto leading-relaxed">
            Applications for the 2026 cohort are now open. Spaces in direct mentorship tracks are strictly limited.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <button
              onClick={() => document.getElementById('apply-wizard')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-8 py-4 bg-gradient-to-r from-[#A3FF00] to-[#7ACC00] hover:shadow-[0_0_35px_rgba(163,255,0,0.45)] text-black font-black uppercase text-sm tracking-wider rounded-full transition-all"
            >
              Apply Now
            </button>
            <a
              href="https://wa.me/918008804248"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 bg-transparent border border-gray-700 hover:border-[#A3FF00] hover:text-[#A3FF00] text-white font-black uppercase text-sm tracking-wider rounded-full flex items-center gap-2 justify-center transition-all"
            >
              Chat On WhatsApp
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default TrendzAcademyPage;
