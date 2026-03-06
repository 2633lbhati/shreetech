import { motion } from 'framer-motion';
import { HelpCircle, MessageCircle, Book, Mail, Phone, Clock, ChevronDown } from 'lucide-react';
import { useState } from 'react';
import Navbar from './Navbar';
import Footer from './Footer';

export default function SupportPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const supportOptions = [
    {
      icon: MessageCircle,
      title: 'Live Chat',
      description: 'Chat with our support team in real-time',
      action: 'Start Chat',
      color: 'from-purple-600 to-purple-700',
    },
    {
      icon: Mail,
      title: 'Email Support',
      description: 'Send us an email and we\'ll respond within 24 hours',
      action: 'Send Email',
      color: 'from-cyan-600 to-cyan-700',
    },
    {
      icon: Phone,
      title: 'Phone Support',
      description: 'Speak directly with our support team',
      action: 'Call Now',
      color: 'from-green-600 to-green-700',
    },
    {
      icon: Book,
      title: 'Documentation',
      description: 'Browse our comprehensive knowledge base',
      action: 'View Docs',
      color: 'from-orange-600 to-orange-700',
    },
  ];

  const faqs = [
    {
      question: 'What services does ShreeDigital offer?',
      answer: 'We offer a comprehensive range of digital services including Web Development, Mobile App Development, Custom Software Solutions, Cloud & DevOps, Data Analytics, Cybersecurity, UI/UX Design, and IT Consulting.',
    },
    {
      question: 'How long does a typical project take?',
      answer: 'Project timelines vary based on complexity and scope. A simple website might take 2-4 weeks, while complex applications can take 3-6 months. We provide detailed timelines during the consultation phase.',
    },
    {
      question: 'What is your pricing model?',
      answer: 'We offer flexible pricing models including fixed-price projects, hourly rates, and retainer agreements. Pricing depends on project scope, complexity, and timeline. Contact us for a custom quote.',
    },
    {
      question: 'Do you provide ongoing support and maintenance?',
      answer: 'Yes! We offer comprehensive support and maintenance packages to ensure your digital solutions continue to perform optimally. This includes bug fixes, updates, security patches, and feature enhancements.',
    },
    {
      question: 'Can you work with existing systems?',
      answer: 'Absolutely! We specialize in integrating with existing systems, modernizing legacy applications, and ensuring seamless data migration. Our team has experience with a wide range of technologies and platforms.',
    },
    {
      question: 'What industries do you serve?',
      answer: 'We work with clients across various industries including healthcare, finance, e-commerce, education, real estate, and more. Our solutions are tailored to meet industry-specific requirements and regulations.',
    },
    {
      question: 'How do you ensure project security?',
      answer: 'Security is our top priority. We follow industry best practices, implement robust security measures, conduct regular security audits, and ensure compliance with relevant standards like GDPR, HIPAA, and PCI-DSS.',
    },
    {
      question: 'What is your development process?',
      answer: 'We follow an agile development methodology with regular sprints, continuous feedback, and iterative improvements. This ensures transparency, flexibility, and alignment with your business goals throughout the project.',
    },
  ];

  const supportHours = [
    { day: 'Monday - Friday', hours: '9:00 AM - 6:00 PM EST' },
    { day: 'Saturday', hours: '10:00 AM - 4:00 PM EST' },
    { day: 'Sunday', hours: 'Closed' },
  ];

  return (
    <div className="min-h-screen bg-[#0A0F24]">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0A0F24] via-[#1a1f3a] to-[#0A0F24]" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:100px_100px]" />
        
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 backdrop-blur-sm border border-white/10 mb-6">
              <HelpCircle className="w-4 h-4 text-[#00FFA3]" />
              <span className="text-sm text-gray-300">We're Here to Help</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold mb-6">
              <span className="bg-gradient-to-r from-white via-gray-200 to-white bg-clip-text text-transparent">
                Support Center
              </span>
            </h1>
            
            <p className="text-xl text-gray-400 mb-8">
              Get the help you need, when you need it. Our dedicated support team is ready to assist you.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Support Options */}
      <section className="py-20 relative">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              How Can We Help?
            </h2>
            <p className="text-gray-400 text-lg">
              Choose the support option that works best for you
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
            {supportOptions.map((option, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="group relative"
              >
                <div className="relative p-8 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:border-white/20 transition-all duration-300 h-full">
                  <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${option.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    <option.icon className="w-8 h-8 text-white" />
                  </div>
                  
                  <h3 className="text-xl font-bold text-white mb-3">{option.title}</h3>
                  <p className="text-gray-400 mb-6">{option.description}</p>
                  
                  <button className="text-white font-medium hover:text-[#00E8FF] transition-colors">
                    {option.action} →
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Support Hours */}
      <section className="py-20 relative">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl mx-auto"
          >
            <div className="p-8 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10">
              <div className="flex items-center gap-3 mb-6">
                <Clock className="w-6 h-6 text-[#00E8FF]" />
                <h3 className="text-2xl font-bold text-white">Support Hours</h3>
              </div>
              
              <div className="space-y-4">
                {supportHours.map((schedule, index) => (
                  <div key={index} className="flex justify-between items-center py-3 border-b border-white/10 last:border-0">
                    <span className="text-gray-300 font-medium">{schedule.day}</span>
                    <span className="text-gray-400">{schedule.hours}</span>
                  </div>
                ))}
              </div>
              
              <div className="mt-6 p-4 rounded-xl bg-[#00FFA3]/10 border border-[#00FFA3]/20">
                <p className="text-sm text-gray-300">
                  <span className="text-[#00FFA3] font-medium">Emergency Support:</span> Available 24/7 for critical issues
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 relative">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-gray-400 text-lg">
              Find quick answers to common questions
            </p>
          </motion.div>

          <div className="max-w-4xl mx-auto space-y-4">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className="rounded-xl bg-white/5 backdrop-blur-sm border border-white/10 overflow-hidden"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="w-full p-6 flex items-center justify-between text-left hover:bg-white/5 transition-colors"
                >
                  <span className="text-lg font-medium text-white pr-4">{faq.question}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-gray-400 transition-transform duration-300 flex-shrink-0 ${
                      openFaq === index ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                
                <motion.div
                  initial={false}
                  animate={{
                    height: openFaq === index ? 'auto' : 0,
                    opacity: openFaq === index ? 1 : 0,
                  }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden"
                >
                  <div className="px-6 pb-6 text-gray-400 leading-relaxed">
                    {faq.answer}
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-20 relative">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto text-center"
          >
            <div className="p-12 rounded-2xl bg-gradient-to-br from-[#6A5AF9]/20 to-[#00E8FF]/20 backdrop-blur-sm border border-white/10">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Still Need Help?
              </h2>
              <p className="text-gray-300 text-lg mb-8">
                Can't find what you're looking for? Our team is ready to assist you.
              </p>
              <button
                onClick={() => window.location.href = '/contact'}
                className="px-8 py-4 bg-white text-black rounded-full font-medium hover:bg-white/90 transition-all duration-300 hover:scale-105"
              >
                Contact Support Team
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
