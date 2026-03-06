import { motion } from 'framer-motion';
import { Target, Eye, Award, Users, Zap, Shield } from 'lucide-react';
import Navbar from './Navbar';
import Footer from './Footer';
import Founder from './Founder';

export default function AboutPage() {
  const values = [
    {
      icon: Target,
      title: 'Innovation First',
      description: 'We constantly push boundaries to deliver cutting-edge solutions that drive real business value.',
      color: 'from-purple-600 to-purple-700',
    },
    {
      icon: Shield,
      title: 'Quality Assurance',
      description: 'Every project undergoes rigorous testing to ensure the highest standards of performance and security.',
      color: 'from-cyan-600 to-cyan-700',
    },
    {
      icon: Users,
      title: 'Client-Centric',
      description: 'Your success is our success. We build lasting partnerships through transparent communication and dedication.',
      color: 'from-green-600 to-green-700',
    },
    {
      icon: Zap,
      title: 'Agile Delivery',
      description: 'Fast, flexible, and efficient. We adapt quickly to changes while maintaining exceptional quality.',
      color: 'from-orange-600 to-orange-700',
    },
  ];

  const stats = [
    { value: '100+', label: 'Projects Completed' },
    { value: '50+', label: 'Happy Clients' },
    { value: '8+', label: 'Years Experience' },
    { value: '99%', label: 'Client Satisfaction' },
  ];

  const timeline = [
    {
      year: '2016',
      title: 'The Beginning',
      description: 'ShreeDigital was founded with a vision to transform businesses through innovative digital solutions.',
    },
    {
      year: '2018',
      title: 'Rapid Growth',
      description: 'Expanded our service offerings and team, delivering solutions to clients across multiple industries.',
    },
    {
      year: '2020',
      title: 'Global Reach',
      description: 'Established partnerships worldwide and launched our cloud infrastructure services.',
    },
    {
      year: '2023',
      title: 'Innovation Hub',
      description: 'Became a leading provider of AI-powered solutions and advanced cybersecurity services.',
    },
  ];

  return (
    <div className="min-h-screen bg-[#0A0F24]">
      <Navbar />
      
      {/* Hero Section with Building Image */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1920&q=80"
            alt="ShreeTech building"
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0A0F24]/90 via-[#0A0F24]/80 to-[#0A0F24]" />
        </div>
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:100px_100px]" />
        
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            {/* ShreeTech Building Sign */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.2 }}
              className="mb-8"
            >
              <div className="relative inline-block">
                {/* Building sign effect */}
                <div className="px-12 py-6 rounded-2xl bg-gradient-to-r from-[#6A5AF9]/20 via-[#00E8FF]/20 to-[#00FFA3]/20 backdrop-blur-md border-2 border-white/20 shadow-2xl">
                  <h1 className="text-6xl md:text-8xl font-bold">
                    <span className="bg-gradient-to-r from-[#6A5AF9] via-[#00E8FF] to-[#00FFA3] bg-clip-text text-transparent">
                      ShreeTech
                    </span>
                  </h1>
                  {/* Glow effects */}
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-[#6A5AF9] via-[#00E8FF] to-[#00FFA3] blur-2xl opacity-30 -z-10" />
                </div>
                <p className="text-gray-300 mt-4 text-lg font-medium tracking-wide">
                  Digital Innovation Headquarters
                </p>
              </div>
            </motion.div>
            
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 backdrop-blur-sm border border-white/10 mb-6">
              <div className="w-2 h-2 rounded-full bg-[#00FFA3] animate-pulse" />
              <span className="text-sm text-gray-300">Building the Future Today</span>
            </div>
            
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-white">
              About Us
            </h2>
            
            <p className="text-xl text-gray-400 mb-8">
              We're a team of passionate innovators dedicated to transforming businesses through cutting-edge digital solutions and smart automation.
            </p>

            {/* Trust badges */}
            <div className="flex flex-wrap justify-center gap-6 mt-8">
              <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 backdrop-blur-sm border border-white/10">
                <div className="w-8 h-8 rounded-full bg-gradient-to-r from-[#6A5AF9] to-[#00E8FF] flex items-center justify-center">
                  <span className="text-white text-xs font-bold">✓</span>
                </div>
                <span className="text-sm text-gray-300">Trusted Partner</span>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 backdrop-blur-sm border border-white/10">
                <div className="w-8 h-8 rounded-full bg-gradient-to-r from-[#00E8FF] to-[#00FFA3] flex items-center justify-center">
                  <span className="text-white text-xs font-bold">✓</span>
                </div>
                <span className="text-sm text-gray-300">Innovation Leaders</span>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 backdrop-blur-sm border border-white/10">
                <div className="w-8 h-8 rounded-full bg-gradient-to-r from-[#00FFA3] to-[#6A5AF9] flex items-center justify-center">
                  <span className="text-white text-xs font-bold">✓</span>
                </div>
                <span className="text-sm text-gray-300">Future-Ready Solutions</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 relative">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="p-8 rounded-2xl bg-gradient-to-br from-[#6A5AF9]/20 to-[#6A5AF9]/5 backdrop-blur-sm border border-white/10"
            >
              <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-purple-600 to-purple-700 flex items-center justify-center mb-6">
                <Target className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-3xl font-bold text-white mb-4">Our Mission</h2>
              <p className="text-gray-400 leading-relaxed">
                To empower businesses worldwide with intelligent, scalable, and innovative digital solutions that drive growth, efficiency, and competitive advantage in the modern digital landscape.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="p-8 rounded-2xl bg-gradient-to-br from-[#00E8FF]/20 to-[#00E8FF]/5 backdrop-blur-sm border border-white/10"
            >
              <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-cyan-600 to-cyan-700 flex items-center justify-center mb-6">
                <Eye className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-3xl font-bold text-white mb-4">Our Vision</h2>
              <p className="text-gray-400 leading-relaxed">
                To be the global leader in digital transformation, recognized for our innovation, excellence, and commitment to creating technology solutions that make a meaningful impact on businesses and society.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 relative">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-[#6A5AF9] via-[#00E8FF] to-[#00FFA3] bg-clip-text text-transparent mb-2">
                  {stat.value}
                </div>
                <div className="text-gray-400">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Values */}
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
              Our Core Values
            </h2>
            <p className="text-gray-400 text-lg">
              The principles that guide everything we do
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="group"
              >
                <div className="p-6 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:border-white/20 transition-all duration-300 h-full">
                  <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${value.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                    <value.icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">{value.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{value.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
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
              Our Journey
            </h2>
            <p className="text-gray-400 text-lg">
              Milestones that shaped our story
            </p>
          </motion.div>

          <div className="max-w-4xl mx-auto">
            {timeline.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                className="relative pl-8 pb-12 border-l-2 border-white/10 last:pb-0"
              >
                <div className="absolute left-[-9px] top-0 w-4 h-4 rounded-full bg-gradient-to-r from-[#6A5AF9] to-[#00E8FF]" />
                <div className="text-[#00E8FF] font-bold text-xl mb-2">{item.year}</div>
                <h3 className="text-2xl font-bold text-white mb-2">{item.title}</h3>
                <p className="text-gray-400 leading-relaxed">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Founder Section */}
      <Founder />

      {/* CTA */}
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
                Ready to Transform Your Business?
              </h2>
              <p className="text-gray-300 text-lg mb-8">
                Let's discuss how we can help you achieve your digital goals.
              </p>
              <button
                onClick={() => window.location.href = '/contact'}
                className="px-8 py-4 bg-white text-black rounded-full font-medium hover:bg-white/90 transition-all duration-300 hover:scale-105"
              >
                Get Started Today
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
