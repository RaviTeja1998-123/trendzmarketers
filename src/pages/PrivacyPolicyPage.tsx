import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowLeft, Shield, Eye, Lock, FileText, Users, Globe, Clock } from 'lucide-react';
import CursorTrail from '../components/CursorTrail';
import ParticleSystem from '../components/ParticleSystem';
import SEOHead from '../components/SEOHead';

const PrivacyPolicyPage: React.FC = () => {
  const sections = [
    {
      icon: FileText,
      title: 'Information We Collect',
      content: [
        'Personal Information: Name, email address, phone number, company details',
        'Usage Data: How you interact with our website and services',
        'Device Information: Browser type, IP address, operating system',
        'Cookies and Tracking: Website preferences and analytics data'
      ]
    },
    {
      icon: Eye,
      title: 'How We Use Your Information',
      content: [
        'Provide and improve our marketing services',
        'Communicate with you about projects and updates',
        'Process payments and manage client accounts',
        'Send marketing communications (with your consent)',
        'Comply with legal obligations and protect our rights',
        'Analyze website usage to improve user experience'
      ]
    },
    {
      icon: Users,
      title: 'Information Sharing',
      content: [
        'We do not sell, trade, or rent your personal information to third parties',
        'Service Providers: Trusted partners who assist in our operations',
        'Legal Requirements: When required by Indian law or court orders',
        'Business Transfers: In case of merger, acquisition, or asset sale',
        'Consent: When you explicitly authorize us to share information'
      ]
    },
    {
      icon: Lock,
      title: 'Data Security',
      content: [
        'Industry-standard encryption for data transmission and storage',
        'Regular security audits and vulnerability assessments',
        'Access controls and authentication measures',
        'Secure data centers with physical and digital protection',
        'Employee training on data protection and privacy practices',
        'Incident response procedures for potential breaches'
      ]
    },
    {
      icon: Globe,
      title: 'Your Rights Under Indian Law',
      content: [
        'Right to Access: Request copies of your personal data',
        'Right to Correction: Update or correct inaccurate information',
        'Right to Erasure: Request deletion of your personal data',
        'Right to Portability: Receive your data in a structured format',
        'Right to Withdraw Consent: Opt-out of marketing communications',
        'Right to Grievance Redressal: File complaints with our Data Protection Officer'
      ]
    },
    {
      icon: Clock,
      title: 'Data Retention',
      content: [
        'Client Data: Retained for the duration of our business relationship plus 7 years',
        'Marketing Data: Retained until you withdraw consent or 3 years of inactivity',
        'Legal Compliance: As required by Indian tax and business laws',
        'Security Logs: Retained for 1 year for security and audit purposes',
        'Anonymized Data: May be retained indefinitely for analytics and research'
      ]
    }
  ];

  return (
    <>
      <SEOHead
        title="Privacy Policy - TrendZ Marketers Global"
        description="Privacy Policy for TrendZ Marketers - Learn how we collect, use, and protect your personal information in compliance with global data protection laws across India, UK, and Europe."
        canonicalUrl="/privacy-policy"
        keywords="privacy policy, data protection, TrendZ Marketers privacy, GDPR compliance, global data protection laws"
      />

      <div className="min-h-screen bg-black relative overflow-hidden">
        <CursorTrail />
        <ParticleSystem />

        {/* Header */}
        <motion.header
          className="fixed top-0 left-0 right-0 z-[9999] bg-black/90 backdrop-blur-md border-b border-gray-800"
          initial={{ y: -100 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="container mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              <Link to="/" className="flex items-center space-x-2">
                <img
                  src="/trendz logo svg.svg"
                  alt="TrendZ Marketers Logo"
                  className="h-12 w-auto"
                />
              </Link>

              <Link
                to="/"
                className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                Back to Home
              </Link>
            </div>
          </div>
        </motion.header>

        {/* Main Content */}
        <div className="pt-24 px-4 pb-8">
          <div className="container mx-auto max-w-4xl">
            {/* Hero Section */}
            <motion.div
              className="text-center mb-16"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <motion.div
                className="inline-flex items-center justify-center w-16 h-16 bg-[#A3FF00]/20 rounded-full mb-6"
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              >
                <Shield className="w-8 h-8 text-[#A3FF00]" />
              </motion.div>

              <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
                Privacy Policy
              </h1>
              <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                Your privacy is important to us. This policy explains how TrendZ Marketers collects,
                uses, and protects your personal information in compliance with Indian data protection laws.
              </p>
              <p className="text-[#A3FF00] text-sm mt-4">
                Last Updated: January 2025 | Effective Date: January 1, 2025
              </p>
            </motion.div>

            {/* Company Information */}
            <motion.div
              className="bg-gray-900/50 backdrop-blur-md border border-gray-800 rounded-2xl p-8 mb-8"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <h2 className="text-2xl font-bold text-white mb-4">About TrendZ Marketers</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-gray-300">
                <div>
                  <p><strong>Company:</strong> TrendZ Marketers</p>
                  <p><strong>Co-Founder & Creative Head:</strong> Raviteja Erram</p>
                  <p><strong>Co-Founder & Business Head:</strong> Aditya Varma</p>
                  <p><strong>Business Type:</strong> Digital Marketing Agency</p>
                  <p><strong>Registration:</strong> India</p>
                </div>
                <div>
                  <p><strong>Contact:</strong> info@trendzmarketers.com</p>
                  <p><strong>Phone:</strong> +91-8008804248</p>
                  <p><strong>Data Protection Officer:</strong> privacy@trendzmarketers.com</p>
                  <p><strong>Global Operations:</strong> India, UK, and Europe</p>
                </div>
              </div>
            </motion.div>

            {/* Legal Compliance */}
            <motion.div
              className="bg-gradient-to-br from-[#A3FF00]/10 to-transparent border border-[#A3FF00]/30 rounded-2xl p-8 mb-8"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              <h2 className="text-2xl font-bold text-white mb-4">Legal Compliance</h2>
              <p className="text-gray-300 mb-4">
                This Privacy Policy is designed to comply with:
              </p>
              <ul className="space-y-2 text-gray-300">
                <li>• <strong>Digital Personal Data Protection Act, 2023</strong> - India's comprehensive data protection law</li>
                <li>• <strong>Information Technology Act, 2000</strong> - Governing electronic transactions and data</li>
                <li>• <strong>Information Technology (Reasonable Security Practices) Rules, 2011</strong></li>
                <li>• <strong>Consumer Protection Act, 2019</strong> - Protecting consumer rights and data</li>
              </ul>
            </motion.div>

            {/* Privacy Sections */}
            <div className="space-y-8">
              {sections.map((section, index) => (
                <motion.div
                  key={index}
                  className="bg-gray-900/50 backdrop-blur-md border border-gray-800 rounded-2xl p-8"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.4 + index * 0.1 }}
                >
                  <div className="flex items-center mb-6">
                    <div className="w-12 h-12 bg-[#A3FF00]/20 rounded-full flex items-center justify-center mr-4">
                      <section.icon className="w-6 h-6 text-[#A3FF00]" />
                    </div>
                    <h2 className="text-2xl font-bold text-white">{section.title}</h2>
                  </div>
                  <ul className="space-y-3">
                    {section.content.map((item, itemIndex) => (
                      <li key={itemIndex} className="text-gray-300 flex items-start">
                        <span className="text-[#A3FF00] mr-2 mt-2">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>

            {/* Cookies Policy */}
            <motion.div
              className="bg-gray-900/50 backdrop-blur-md border border-gray-800 rounded-2xl p-8 mt-8"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.0 }}
            >
              <h2 className="text-2xl font-bold text-white mb-4">Cookies and Tracking Technologies</h2>
              <div className="space-y-4 text-gray-300">
                <p>We use cookies and similar technologies to enhance your experience:</p>
                <ul className="space-y-2">
                  <li>• <strong>Essential Cookies:</strong> Required for website functionality</li>
                  <li>• <strong>Analytics Cookies:</strong> Help us understand website usage</li>
                  <li>• <strong>Marketing Cookies:</strong> Used for targeted advertising (with consent)</li>
                  <li>• <strong>Preference Cookies:</strong> Remember your settings and preferences</li>
                </ul>
                <p>You can control cookies through your browser settings or our cookie preference center.</p>
              </div>
            </motion.div>

            {/* Contact Information */}
            <motion.div
              className="bg-gradient-to-br from-[#A3FF00]/10 to-transparent border border-[#A3FF00]/30 rounded-2xl p-8 mt-8"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.1 }}
            >
              <h2 className="text-2xl font-bold text-white mb-4">Contact Us</h2>
              <p className="text-gray-300 mb-4">
                If you have any questions about this Privacy Policy or wish to exercise your rights, please contact us:
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <p className="text-white font-semibold mb-2">General Inquiries:</p>
                  <p className="text-gray-300">Email: info@trendzmarketers.com</p>
                  <p className="text-gray-300">Phone: +91-8008804248</p>
                </div>
                <div>
                  <p className="text-white font-semibold mb-2">Data Protection Officer:</p>
                  <p className="text-gray-300">Email: privacy@trendzmarketers.com</p>
                  <p className="text-gray-300">Response Time: 30 days</p>
                </div>
              </div>
            </motion.div>

            {/* Updates Notice */}
            <motion.div
              className="text-center mt-8 p-6 bg-gray-800/30 rounded-xl"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.2 }}
            >
              <p className="text-gray-400 text-sm">
                We may update this Privacy Policy from time to time. We will notify you of any material changes
                by posting the new Privacy Policy on this page and updating the "Last Updated" date.
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </>
  );
};

export default PrivacyPolicyPage;