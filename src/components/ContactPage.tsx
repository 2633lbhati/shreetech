import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, MessageSquare, Linkedin, Calendar, ChevronDown } from 'lucide-react';
import Navbar from './Navbar';
import Footer from './Footer';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    company: '',
    service: '',
    budget: '',
    timeline: '',
    details: '',
  });

  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const contactInfo = [
    {
      icon: Mail,
      title: 'Email',
      value: 'info@shreetech.com',
      subtitle: "We'll respond within 24 hours",
    },
    {
      icon: Phone,
      title: 'Phone',
      value: '+1 (555) 123-4567',
      subtitle: 'Mon-Fri, 9 AM - 6 PM EST',
    },
    {
      icon: MapPin,
      title: 'Office',
      value: '123 Tech Street',
      subtitle: 'Innovation District\nSan Francisco, CA 94105',
    },
  ];

  const quickConnect = [
    {
      icon: MessageSquare,
      title: 'WhatsApp',
      subtitle: 'Quick chat support',
      color: 'from-green-600 to-green-700',
      href: 'https://wa.me/15551234567',
    },
    {
      icon: Linkedin,
      title: 'LinkedIn',
      subtitle: 'Professional network',
      color: 'from-blue-600 to-blue-700',
      href: 'https://linkedin.com/company/shreetech',
    },
    {
      icon: Calendar,
      title: 'Schedule Call',
      subtitle: 'Free consultation',
      color: 'from-teal-600 to-teal-700',
      href: '#',
    },
  ];

  const faqs = [
    {
      question: 'How long does a typical project take?',
      answer: 'Project timelines vary based on complexity and scope. A simple website typically takes 4-6 weeks, while complex applications can take 3-6 months. We provide detailed timelines during our initial consultation.',
    },
    {
      question: 'What is your development process?',
      answer: 'We follow an agile methodology with regular sprints and client feedback loops. Our process includes discovery, design, development, testing, and deployment phases with continuous communication throughout.',
    },
    {
      question: 'Do you provide ongoing support after launch?',
      answer: 'Yes! We offer comprehensive maintenance and support packages including bug fixes, updates, security patches, and feature enhancements. Emergency support is available 24/7 for existing clients.',
    },
    {
      question: 'What technologies do you work with?',
      answer: 'We specialize in modern tech stacks including React, Next.js, Node.js, Python, AWS, and more. We choose technologies based on your specific needs and project requirements.',
    },
    {
      question: 'Can you work with our existing systems?',
      answer: 'Absolutely! We have extensive experience integrating with existing systems, APIs, and databases. We can modernize legacy systems or build new solutions that work seamlessly with your current infrastructure.',
    },
  ];

  return (
    <div className="min-h-screen bg-[#0A0F24]">
      <Navbar />
      
      <section className="pt-32 pb-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#6A5AF9]/5 to-transparent" />
        
        <div className="container mx-auto px-4 relative z-10">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              <span className="bg-gradient-to-r from-[#6A5AF9] to-[#00E8FF] bg-clip-text text-transparent">
                Get In Touch
              </span>
            </h1>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Ready to transform your business? Let's discuss your project and create something amazing together.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-7xl mx-auto mb-20">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="bg-[#1a1f3a]/50 backdrop-blur-sm border border-white/10 rounded-2xl p-8"
            >
              <h2 className="text-2xl font-bold text-[#00E8FF] mb-6">Start Your Project</h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm text-gray-400 mb-2">First Name *</label>
                    <input
                      type="text"
                      name="firstName"
                      placeholder="John"
                      value={formData.firstName}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-lg bg-[#0A0F24] border border-white/10 focus:border-[#00E8FF] focus:outline-none text-white placeholder:text-gray-600 transition-all duration-300"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-400 mb-2">Last Name *</label>
                    <input
                      type="text"
                      name="lastName"
                      placeholder="Doe"
                      value={formData.lastName}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-lg bg-[#0A0F24] border border-white/10 focus:border-[#00E8FF] focus:outline-none text-white placeholder:text-gray-600 transition-all duration-300"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm text-gray-400 mb-2">Email Address *</label>
                  <input
                    type="email"
                    name="email"
                    placeholder="john@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg bg-[#0A0F24] border border-white/10 focus:border-[#00E8FF] focus:outline-none text-white placeholder:text-gray-600 transition-all duration-300"
                  />
                </div>

                <div>
                  <label className="block text-sm text-gray-400 mb-2">Phone Number</label>
                  <input
                    type="tel"
                    name="phone"
                    placeholder="+1 (555) 123-4567"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg bg-[#0A0F24] border border-white/10 focus:border-[#00E8FF] focus:outline-none text-white placeholder:text-gray-600 transition-all duration-300"
                  />
                </div>

                <div>
                  <label className="block text-sm text-gray-400 mb-2">Company Name</label>
                  <input
                    type="text"
                    name="company"
                    placeholder="Your Company"
                    value={formData.company}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg bg-[#0A0F24] border border-white/10 focus:border-[#00E8FF] focus:outline-none text-white placeholder:text-gray-600 transition-all duration-300"
                  />
                </div>

                <div>
                  <label className="block text-sm text-gray-400 mb-2">Service Interested In *</label>
                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg bg-[#0A0F24] border border-white/10 focus:border-[#00E8FF] focus:outline-none text-white transition-all duration-300"
                  >
                    <option value="">Select a service</option>
                    <option value="web">Web Development</option>
                    <option value="mobile">Mobile Development</option>
                    <option value="software">Software Solutions</option>
                    <option value="cloud">Cloud & DevOps</option>
                    <option value="data">Data Analytics</option>
                    <option value="security">Cybersecurity</option>
                    <option value="uiux">UI/UX Design</option>
                    <option value="consulting">IT Consulting</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm text-gray-400 mb-2">Project Budget</label>
                  <select
                    name="budget"
                    value={formData.budget}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg bg-[#0A0F24] border border-white/10 focus:border-[#00E8FF] focus:outline-none text-white transition-all duration-300"
                  >
                    <option value="">Select budget range</option>
                    <option value="5k-10k">$5,000 - $10,000</option>
                    <option value="10k-25k">$10,000 - $25,000</option>
                    <option value="25k-50k">$25,000 - $50,000</option>
                    <option value="50k+">$50,000+</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm text-gray-400 mb-2">Project Timeline</label>
                  <select
                    name="timeline"
                    value={formData.timeline}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg bg-[#0A0F24] border border-white/10 focus:border-[#00E8FF] focus:outline-none text-white transition-all duration-300"
                  >
                    <option value="">Select timeline</option>
                    <option value="urgent">Urgent (1-2 months)</option>
                    <option value="normal">Normal (3-4 months)</option>
                    <option value="flexible">Flexible (5+ months)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm text-gray-400 mb-2">Project Details *</label>
                  <textarea
                    name="details"
                    placeholder="Tell us about your project requirements, goals, and any specific features you need..."
                    value={formData.details}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full px-4 py-3 rounded-lg bg-[#0A0F24] border border-white/10 focus:border-[#00E8FF] focus:outline-none text-white placeholder:text-gray-600 resize-none transition-all duration-300"
                  />
                  <p className="text-xs text-gray-500 mt-1">Maximum 500 characters</p>
                </div>

                <button
                  type="submit"
                  className="w-full px-8 py-4 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-semibold transition-all duration-300 flex items-center justify-center gap-2"
                >
                  Send Message
                  <Send size={18} />
                </button>
              </form>
            </motion.div>

            {/* Contact Info & Quick Connect */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              {/* Contact Information */}
              <div className="bg-[#1a1f3a]/50 backdrop-blur-sm border border-white/10 rounded-2xl p-8">
                <h2 className="text-2xl font-bold text-[#00E8FF] mb-6">Contact Information</h2>
                <div className="space-y-6">
                  {contactInfo.map((item, index) => (
                    <div key={index} className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-lg bg-[#00E8FF]/10 flex items-center justify-center flex-shrink-0">
                        <item.icon className="text-[#00E8FF]" size={24} />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-white mb-1">{item.title}</h3>
                        <p className="text-gray-300">{item.value}</p>
                        <p className="text-sm text-gray-500 whitespace-pre-line">{item.subtitle}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Quick Connect */}
              <div className="bg-[#1a1f3a]/50 backdrop-blur-sm border border-white/10 rounded-2xl p-8">
                <h2 className="text-2xl font-bold text-[#00E8FF] mb-6">Quick Connect</h2>
                <div className="space-y-4">
                  {quickConnect.map((item, index) => (
                    <a
                      key={index}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`flex items-center gap-4 p-4 rounded-lg bg-gradient-to-r ${item.color} hover:opacity-90 transition-all duration-300`}
                    >
                      <div className="w-10 h-10 rounded-lg bg-white/20 flex items-center justify-center">
                        <item.icon className="text-white" size={20} />
                      </div>
                      <div>
                        <h3 className="text-white font-semibold">{item.title}</h3>
                        <p className="text-sm text-white/80">{item.subtitle}</p>
                      </div>
                    </a>
                  ))}
                </div>
              </div>

              {/* Business Hours */}
              <div className="bg-[#1a1f3a]/50 backdrop-blur-sm border border-white/10 rounded-2xl p-8">
                <h2 className="text-2xl font-bold text-[#00E8FF] mb-6">Business Hours</h2>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-300">Monday - Friday</span>
                    <span className="text-white font-semibold">9:00 AM - 6:00 PM</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-300">Saturday</span>
                    <span className="text-white font-semibold">10:00 AM - 4:00 PM</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-300">Sunday</span>
                    <span className="text-white font-semibold">Closed</span>
                  </div>
                  <div className="mt-4 pt-4 border-t border-white/10">
                    <p className="text-sm text-[#00E8FF] flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-[#00E8FF] animate-pulse" />
                      Emergency support available 24/7 for existing clients
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Map Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="max-w-7xl mx-auto mb-20"
          >
            <div className="text-center mb-8">
              <h2 className="text-4xl font-bold text-white mb-4">Visit Our Office</h2>
              <p className="text-gray-400">Located in the heart of San Francisco's Innovation District</p>
            </div>
            <div className="rounded-2xl overflow-hidden border border-white/10">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.0977736788845!2d-122.39868668468208!3d37.78825797975771!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8085807c4b0e3c3b%3A0x4b0e3c3b0e3c3b0e!2sSan%20Francisco%2C%20CA!5e0!3m2!1sen!2sus!4v1234567890123!5m2!1sen!2sus"
                width="100%"
                height="400"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </motion.div>

          {/* FAQs */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="max-w-4xl mx-auto"
          >
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-white mb-4">
                <span className="bg-gradient-to-r from-[#6A5AF9] to-[#00E8FF] bg-clip-text text-transparent">
                  Frequently Asked Questions
                </span>
              </h2>
              <p className="text-gray-400">Quick answers to common questions</p>
            </div>

            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <div
                  key={index}
                  className="bg-[#1a1f3a]/50 backdrop-blur-sm border border-white/10 rounded-xl overflow-hidden"
                >
                  <button
                    onClick={() => setOpenFaq(openFaq === index ? null : index)}
                    className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-white/5 transition-colors"
                  >
                    <span className="text-lg font-semibold text-white">{faq.question}</span>
                    <ChevronDown
                      className={`text-[#00E8FF] transition-transform duration-300 ${
                        openFaq === index ? 'rotate-180' : ''
                      }`}
                      size={20}
                    />
                  </button>
                  {openFaq === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="px-6 pb-4"
                    >
                      <p className="text-gray-400 leading-relaxed">{faq.answer}</p>
                    </motion.div>
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
