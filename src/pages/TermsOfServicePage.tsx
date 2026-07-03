import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowLeft, Scale, FileText, CreditCard, Shield, AlertTriangle, Users, Gavel } from 'lucide-react';
import CursorTrail from '../components/CursorTrail';
import ParticleSystem from '../components/ParticleSystem';
import SEOHead from '../components/SEOHead';

const TermsOfServicePage: React.FC = () => {
  const sections = [
    {
      icon: FileText,
      title: 'Services Description',
      content: [
        'Digital Marketing: SEO, PPC, social media marketing, and online advertising',
        'Brand Development: Logo design, brand identity, and visual communication',
        'Content Creation: Website content, social media posts, and marketing materials',
        'Web Development: Website design, development, and maintenance services',
        'Consulting: Strategic marketing advice and business consultation',
        'Event Management: Planning and execution of marketing events and campaigns'
      ]
    },
    {
      icon: CreditCard,
      title: 'Payment Terms',
      content: [
        'All payments must be made in Indian Rupees (INR)',
        'Payment terms are Net 30 days unless otherwise specified in the contract',
        'Late payments may incur interest charges of 2% per month',
        'GST will be added to all invoices as per Indian tax regulations',
        'Refunds are subject to our refund policy and project completion status',
        'Payment methods: Bank transfer, UPI, credit/debit cards, and digital wallets'
      ]
    },
    {
      icon: Shield,
      title: 'Intellectual Property',
      content: [
        'Client retains ownership of their original content and brand materials',
        'TrendZ Marketers retains rights to our methodologies, tools, and processes',
        'Work product created for clients becomes client property upon full payment',
        'We reserve the right to use project results for portfolio and marketing purposes',
        'Third-party materials are licensed according to their respective terms',
        'Any disputes regarding IP rights will be resolved under Indian copyright law'
      ]
    },
    {
      icon: AlertTriangle,
      title: 'Limitation of Liability',
      content: [
        'Our liability is limited to the total amount paid for services in the past 12 months',
        'We are not liable for indirect, consequential, or punitive damages',
        'Force majeure events excuse performance delays or failures',
        'Client is responsible for providing accurate information and timely feedback',
        'We do not guarantee specific results or outcomes from marketing campaigns',
        'Liability limitations comply with Indian Contract Act, 1872 provisions'
      ]
    },
    {
      icon: Users,
      title: 'Client Responsibilities',
      content: [
        'Provide accurate and complete information about your business',
        'Respond to requests for feedback and approvals within agreed timeframes',
        'Ensure all provided content complies with applicable laws and regulations',
        'Maintain confidentiality of any proprietary information shared',
        'Pay invoices according to agreed payment terms',
        'Notify us immediately of any changes that may affect the project'
      ]
    },
    {
      icon: Gavel,
      title: 'Termination',
      content: [
        'Either party may terminate services with 30 days written notice',
        'Immediate termination is allowed for material breach of contract',
        'Upon termination, client pays for all work completed to date',
        'We will provide all completed work and transfer relevant assets',
        'Confidentiality obligations survive termination of the agreement',
        'Termination procedures follow Indian Contract Act, 1872 guidelines'
      ]
    }
  ];

  return (
    <>
      <SEOHead
        title="Terms of Service - TrendZ Marketers Global"
        description="Terms of Service for TrendZ Marketers - Legal terms and conditions for our global digital marketing services across India, UK, and Europe."
        canonicalUrl="/terms-of-service"
        keywords="terms of service, legal terms, TrendZ Marketers terms, service agreement, global business law"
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
                <Scale className="w-8 h-8 text-[#A3FF00]" />
              </motion.div>

              <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
                Terms of Service
              </h1>
              <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                These terms and conditions govern your use of TrendZ Marketers' services.
                By engaging our services, you agree to be bound by these terms.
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
              <h2 className="text-2xl font-bold text-white mb-4">Service Provider Information</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-gray-300">
                <div>
                  <p><strong>Business Name:</strong> TrendZ Marketers</p>
                  <p><strong>Co-Founder & Creative Head:</strong> Raviteja Erram</p>
                  <p><strong>Co-Founder & Business Head:</strong> Aditya Varma</p>
                  <p><strong>Business Type:</strong> Digital Marketing Agency</p>
                  <p><strong>Registration:</strong> India</p>
                </div>
                <div>
                  <p><strong>Contact Email:</strong> info@trendzmarketers.com</p>
                  <p><strong>Phone:</strong> +91-8008804248</p>
                  <p><strong>Global Operations:</strong> India, UK, Europe</p>
                  <p><strong>Tax Compliance:</strong> As per respective country regulations</p>
                </div>
              </div>
            </motion.div>

            {/* Legal Framework */}
            <motion.div
              className="bg-gradient-to-br from-[#A3FF00]/10 to-transparent border border-[#A3FF00]/30 rounded-2xl p-8 mb-8"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              <h2 className="text-2xl font-bold text-white mb-4">Legal Framework</h2>
              <p className="text-gray-300 mb-4">
                These Terms of Service are governed by and construed in accordance with:
              </p>
              <ul className="space-y-2 text-gray-300">
                <li>• <strong>Indian Contract Act, 1872</strong> - Governing contractual relationships</li>
                <li>• <strong>Consumer Protection Act, 2019</strong> - Protecting consumer rights</li>
                <li>• <strong>Goods and Services Tax Act, 2017</strong> - Tax compliance and invoicing</li>
                <li>• <strong>Foreign Exchange Management Act (FEMA), 1999</strong> - For international clients</li>
                <li>• <strong>Arbitration and Conciliation Act, 2015</strong> - Dispute resolution</li>
              </ul>
            </motion.div>

            {/* Terms Sections */}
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

            {/* Dispute Resolution */}
            <motion.div
              className="bg-gray-900/50 backdrop-blur-md border border-gray-800 rounded-2xl p-8 mt-8"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.0 }}
            >
              <h2 className="text-2xl font-bold text-white mb-4">Dispute Resolution</h2>
              <div className="space-y-4 text-gray-300">
                <p>In case of any disputes arising from these terms or our services:</p>
                <ol className="space-y-2 list-decimal list-inside">
                  <li><strong>Negotiation:</strong> Parties will first attempt to resolve disputes through good faith negotiation</li>
                  <li><strong>Mediation:</strong> If negotiation fails, disputes will be referred to mediation</li>
                  <li><strong>Arbitration:</strong> Unresolved disputes will be settled through arbitration under the Arbitration and Conciliation Act, 2015</li>
                  <li><strong>Jurisdiction:</strong> Courts of Visakhapatnam, Andhra Pradesh, India shall have exclusive jurisdiction</li>
                  <li><strong>Governing Law:</strong> These terms are governed by Indian law</li>
                </ol>
              </div>
            </motion.div>

            {/* Consumer Rights */}
            <motion.div
              className="bg-gradient-to-br from-[#A3FF00]/10 to-transparent border border-[#A3FF00]/30 rounded-2xl p-8 mt-8"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.1 }}
            >
              <h2 className="text-2xl font-bold text-white mb-4">Consumer Rights</h2>
              <p className="text-gray-300 mb-4">
                Under the Consumer Protection Act, 2019, you have the right to:
              </p>
              <ul className="space-y-2 text-gray-300">
                <li>• Receive services that meet the agreed specifications and quality standards</li>
                <li>• Be informed about service details, costs, and timelines</li>
                <li>• Seek redressal for deficient services or unfair trade practices</li>
                <li>• File complaints with consumer forums for dispute resolution</li>
                <li>• Receive compensation for proven damages due to service deficiency</li>
              </ul>
            </motion.div>

            {/* Contact Information */}
            <motion.div
              className="bg-gray-900/50 backdrop-blur-md border border-gray-800 rounded-2xl p-8 mt-8"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.2 }}
            >
              <h2 className="text-2xl font-bold text-white mb-4">Contact Information</h2>
              <p className="text-gray-300 mb-4">
                For questions about these Terms of Service or to discuss your project requirements:
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <p className="text-white font-semibold mb-2">Business Inquiries:</p>
                  <p className="text-gray-300">Email: info@trendzmarketers.com</p>
                  <p className="text-gray-300">Phone: +91-8008804248</p>
                  <p className="text-gray-300">Response Time: 24-48 hours</p>
                </div>
                <div>
                  <p className="text-white font-semibold mb-2">Legal & Compliance:</p>
                  <p className="text-gray-300">Email: legal@trendzmarketers.com</p>
                  <p className="text-gray-300">Global Operations: India, UK, US</p>
                  <p className="text-gray-300">Business Hours: 9 AM - 6 PM IST</p>
                </div>
              </div>
            </motion.div>

            {/* Acceptance Notice */}
            <motion.div
              className="text-center mt-8 p-6 bg-gray-800/30 rounded-xl"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.3 }}
            >
              <p className="text-gray-400 text-sm">
                By using our services, you acknowledge that you have read, understood, and agree to be bound by these Terms of Service.
                We reserve the right to modify these terms at any time, with notice provided to existing clients.
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </>
  );
};

export default TermsOfServicePage;