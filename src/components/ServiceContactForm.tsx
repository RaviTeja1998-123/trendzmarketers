import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, CheckCircle, AlertCircle } from 'lucide-react';
import { sendEmailNotification } from '../lib/email';

interface ServiceContactFormProps {
  serviceName: string;
  serviceColor: string;
}

const ServiceContactForm: React.FC<ServiceContactFormProps> = ({ serviceName, serviceColor }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    budget: '',
    timeline: '',
    message: '',
    projectType: ''
  });
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const budgetRanges = [
    '$5K - $10K',
    '$10K - $25K',
    '$25K - $50K',
    '$50K - $100K',
    '$100K+'
  ];

  const timelineOptions = [
    'ASAP (Rush Job)',
    '1-2 weeks',
    '1 month',
    '2-3 months',
    '3+ months'
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitStatus('idle');
    setErrorMessage('');
    setIsSubmitting(true);

    const emailSubject = `New Service Inquiry: ${serviceName}`;
    const emailData = {
      service: serviceName,
      name: formData.name,
      email: formData.email,
      company: formData.company || 'Not provided',
      phone: formData.phone || 'Not provided',
      budget: formData.budget || 'Not specified',
      timeline: formData.timeline || 'Not specified',
      projectType: formData.projectType || 'Not specified',
      message: formData.message
    };

    try {
      const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY_SERVICES || import.meta.env.VITE_WEB3FORMS_ACCESS_KEY_STARTUP || '2ce344ed-fb97-4d63-aca0-f5556be6a12a';
      const response = await sendEmailNotification(accessKey, emailSubject, emailData);
      
      if (response.success) {
        setSubmitStatus('success');
        setFormData({
          name: '',
          email: '',
          company: '',
          phone: '',
          budget: '',
          timeline: '',
          message: '',
          projectType: ''
        });
      } else {
        setSubmitStatus('error');
        setErrorMessage(response.message || 'Failed to submit email inquiry.');
      }
    } catch (error: any) {
      console.error('Submission error:', error);
      setSubmitStatus('error');
      setErrorMessage(error?.message || 'Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleWhatsAppSubmit = () => {
    const whatsappMessage = `Hi TrendZ Team!\n\nNew Service Inquiry for: *${serviceName}*\n\nName: ${formData.name}\nEmail: ${formData.email}\nCompany: ${formData.company || 'Not provided'}\nPhone: ${formData.phone || 'Not provided'}\nBudget: ${formData.budget || 'Not specified'}\nTimeline: ${formData.timeline || 'Not specified'}\nProject Type: ${formData.projectType || 'Not specified'}\n\nMessage: ${formData.message}`;
    const encodedMessage = encodeURIComponent(whatsappMessage);
    window.open(`https://wa.me/918008804248?text=${encodedMessage}`, '_blank');
  };

  return (
    <section className="py-20 px-4 bg-gradient-to-b from-gray-900 to-black">
      <div className="container mx-auto max-w-4xl">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Ready for Your <span style={{ color: serviceColor }}>{serviceName}</span>?
          </h2>
          <p className="text-gray-400 text-lg">
            Let's discuss your project and create something amazing together.
          </p>
        </motion.div>

        <motion.div
          className="bg-gray-900/50 backdrop-blur-md border border-gray-800 rounded-2xl p-8"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
        >
          {submitStatus === 'success' && (
            <motion.div
              className="mb-6 p-4 bg-green-500/10 border border-green-500/30 rounded-xl flex items-center gap-3"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
            >
              <CheckCircle className="w-5 h-5 text-green-500" />
              <span className="text-green-400">
                Inquiry submitted successfully! Our team will send you a custom proposal quickly.
              </span>
            </motion.div>
          )}

          {submitStatus === 'error' && (
            <motion.div
              className="mb-6 p-5 bg-red-500/10 border border-red-500/30 rounded-xl space-y-3"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
            >
              <div className="flex items-center gap-3">
                <AlertCircle className="w-5 h-5 text-red-500" />
                <span className="text-red-400 font-semibold">
                  Submission Failed: {errorMessage}
                </span>
              </div>
              <p className="text-xs text-gray-400">
                Web3Forms email service is temporarily unavailable or key limit reached. Don't worry, you can submit your details directly via WhatsApp!
              </p>
              <button
                type="button"
                onClick={handleWhatsAppSubmit}
                className="px-4 py-2 bg-[#A3FF00] hover:bg-[#7ACC00] text-black text-xs font-bold rounded-lg transition-colors flex items-center gap-1.5"
              >
                Send via WhatsApp (Direct)
              </button>
            </motion.div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Basic Info */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="name" className="block text-white font-semibold mb-2">
                  Your Name *
                </label>
                <input
                  type="text"
                  name="name"
                  id="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-xl text-white placeholder-gray-400 focus:outline-none transition-colors duration-300"
                  placeholder="John Doe"
                  required
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-white font-semibold mb-2">
                  Email Address *
                </label>
                <input
                  type="email"
                  name="email"
                  id="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-xl text-white placeholder-gray-400 focus:outline-none transition-colors duration-300"
                  placeholder="john@company.com"
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="company" className="block text-white font-semibold mb-2">
                  Company Name
                </label>
                <input
                  type="text"
                  name="company"
                  id="company"
                  value={formData.company}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-xl text-white placeholder-gray-400 focus:outline-none transition-colors duration-300"
                  placeholder="Your Company"
                />
              </div>
              <div>
                <label htmlFor="phone" className="block text-white font-semibold mb-2">
                  Phone Number
                </label>
                <input
                  type="tel"
                  name="phone"
                  id="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-xl text-white placeholder-gray-400 focus:outline-none transition-colors duration-300"
                  placeholder="+91 98765 43210"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <label htmlFor="projectType" className="block text-white font-semibold mb-2">
                  Project Type
                </label>
                <select
                  name="projectType"
                  id="projectType"
                  value={formData.projectType}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-[#0d0d0d] border border-gray-700 rounded-xl text-white focus:outline-none transition-colors duration-300"
                >
                  <option value="">Select Type</option>
                  <option value="New Project">New Project</option>
                  <option value="Redesign / Revamp">Redesign / Revamp</option>
                  <option value="Ongoing Support">Ongoing Support</option>
                  <option value="Consulting">Consulting</option>
                </select>
              </div>
              <div>
                <label htmlFor="budget" className="block text-white font-semibold mb-2">
                  Estimated Budget
                </label>
                <select
                  name="budget"
                  id="budget"
                  value={formData.budget}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-[#0d0d0d] border border-gray-700 rounded-xl text-white focus:outline-none transition-colors duration-300"
                >
                  <option value="">Select Budget</option>
                  {budgetRanges.map((range) => (
                    <option key={range} value={range}>{range}</option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="timeline" className="block text-white font-semibold mb-2">
                  Expected Timeline
                </label>
                <select
                  name="timeline"
                  id="timeline"
                  value={formData.timeline}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-[#0d0d0d] border border-gray-700 rounded-xl text-white focus:outline-none transition-colors duration-300"
                >
                  <option value="">Select Timeline</option>
                  {timelineOptions.map((option) => (
                    <option key={option} value={option}>{option}</option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="message" className="block text-white font-semibold mb-2">
                Project Details *
              </label>
              <textarea
                name="message"
                id="message"
                value={formData.message}
                onChange={handleInputChange}
                rows={5}
                className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-xl text-white placeholder-gray-400 focus:outline-none transition-colors duration-300 resize-none"
                placeholder={`Tell us about your ${serviceName.toLowerCase()} project. What are your goals, challenges, and vision?`}
                required
              />
            </div>

            <motion.button
              type="submit"
              disabled={isSubmitting}
              className="w-full px-8 py-4 font-bold rounded-xl transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              style={{ 
                backgroundColor: serviceColor,
                color: '#000'
              }}
              whileHover={isSubmitting ? {} : { scale: 1.02 }}
              whileTap={isSubmitting ? {} : { scale: 0.98 }}
            >
              <Send className="w-5 h-5" />
              {isSubmitting ? 'Sending Inquiry...' : 'Send Inquiry'}
            </motion.button>
          </form>

          <div className="mt-8 pt-6 border-t border-gray-700 text-center">
            <p className="text-gray-400 text-sm mb-2">
              Prefer to talk directly?
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="mailto:info@trendzmarketers.com"
                className="text-[#A3FF00] hover:text-white transition-colors"
              >
                info@trendzmarketers.com
              </a>
              <span className="hidden sm:block text-gray-600">|</span>
              <a
                href="tel:+918008804248"
                className="text-[#A3FF00] hover:text-white transition-colors"
              >
                +91-8008804248
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ServiceContactForm;