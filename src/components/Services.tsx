import { motion } from 'framer-motion';
import { Rocket, ShoppingCart, Heart, Briefcase, GraduationCap, Utensils, Home, Zap } from 'lucide-react';
import { Card } from './ui/card';

const services = [
  {
    icon: ShoppingCart,
    title: 'E-Commerce Platforms',
    description: 'Built a fashion marketplace processing $2M+ monthly with AI-powered recommendations',
    realExample: 'StyleHub - 50K+ active users',
    color: '#6A5AF9',
    stats: '2M+ transactions',
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&q=80',
  },
  {
    icon: Heart,
    title: 'Healthcare Solutions',
    description: 'Telemedicine app connecting 10K+ patients with doctors for virtual consultations',
    realExample: 'MediConnect - HIPAA compliant',
    color: '#00E8FF',
    stats: '10K+ consultations',
    image: 'https://images.unsplash.com/photo-1538108149393-fbbd81895907?w=600&q=80',
  },
  {
    icon: Briefcase,
    title: 'FinTech Applications',
    description: 'Digital wallet and payment gateway handling secure transactions for 100K+ users',
    realExample: 'PayFlow - Bank-grade security',
    color: '#00FFA3',
    stats: '$5M+ processed',
    image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=600&q=80',
  },
  {
    icon: GraduationCap,
    title: 'EdTech Platforms',
    description: 'Interactive learning platform with live classes, quizzes, and progress tracking',
    realExample: 'LearnSphere - 25K+ students',
    color: '#6A5AF9',
    stats: '1M+ lessons completed',
    image: 'https://images.unsplash.com/photo-1501504905252-473c47e087f8?w=600&q=80',
  },
  {
    icon: Utensils,
    title: 'Food Delivery Systems',
    description: 'Restaurant ordering app with real-time tracking and smart delivery routing',
    realExample: 'QuickBite - 500+ restaurants',
    color: '#00E8FF',
    stats: '50K+ daily orders',
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&q=80',
  },
  {
    icon: Home,
    title: 'Real Estate Tech',
    description: 'Property marketplace with virtual tours, mortgage calculators, and AI valuations',
    realExample: 'HomeVista - 10K+ listings',
    color: '#00FFA3',
    stats: '$100M+ properties',
    image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=600&q=80',
  },
  {
    icon: Zap,
    title: 'IoT & Smart Systems',
    description: 'Smart home automation controlling lights, security, and energy management',
    realExample: 'SmartNest - 5K+ homes',
    color: '#6A5AF9',
    stats: '30% energy savings',
    image: 'https://images.unsplash.com/photo-1558002038-1055907df827?w=600&q=80',
  },
  {
    icon: Rocket,
    title: 'SaaS Products',
    description: 'Cloud-based project management tool with team collaboration and analytics',
    realExample: 'TaskFlow - 1K+ companies',
    color: '#00E8FF',
    stats: '99.9% uptime',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&q=80',
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 relative overflow-hidden">
      {/* Animated Background Grid */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(106,90,249,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(106,90,249,0.03)_1px,transparent_1px)] bg-[size:50px_50px]" />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#6A5AF9]/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#00E8FF]/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ scale: 0.9 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            className="inline-block mb-4"
          >
            <span className="px-4 py-2 rounded-full glass-effect text-sm text-[#00FFA3] border border-[#00FFA3]/30">
              Real Projects • Real Impact
            </span>
          </motion.div>
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            <span className="bg-gradient-to-r from-[#6A5AF9] via-[#00E8FF] to-[#00FFA3] bg-clip-text text-transparent">
              Solutions That Transform
            </span>
            <br />
            <span className="text-white text-3xl md:text-4xl">Industries & Lives</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-3xl mx-auto">
            We don't just build software—we create digital experiences that solve real-world problems for real businesses
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 50, rotateX: -15 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              viewport={{ once: true }}
              transition={{ 
                duration: 0.6, 
                delay: index * 0.1,
                type: "spring",
                stiffness: 100
              }}
              whileHover={{ y: -10, scale: 1.02 }}
            >
              <Card className="group relative h-full glass-effect border-white/10 hover:border-white/30 transition-all duration-500 overflow-hidden">
                {/* Image Section */}
                <div className="relative h-40 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A0F24] via-[#0A0F24]/60 to-transparent" />
                  
                  {/* Icon overlay */}
                  <motion.div
                    className="absolute bottom-4 left-4 w-12 h-12 rounded-xl flex items-center justify-center"
                    style={{
                      background: `linear-gradient(135deg, ${service.color}80, ${service.color}40)`,
                      backdropFilter: 'blur(8px)',
                    }}
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                  >
                    <service.icon size={24} className="text-white" />
                  </motion.div>
                </div>
                
                <div className="p-5 relative z-10">
                  <h3 className="text-lg font-bold mb-2 text-white group-hover:text-glow transition-all">
                    {service.title}
                  </h3>
                  
                  <p className="text-gray-400 text-sm leading-relaxed mb-3 line-clamp-2">
                    {service.description}
                  </p>

                  {/* Real example badge */}
                  <div className="flex items-center gap-2 mb-3">
                    <div className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: service.color }} />
                    <span className="text-xs font-semibold" style={{ color: service.color }}>
                      {service.realExample}
                    </span>
                  </div>

                  {/* Stats */}
                  <div className="glass-effect rounded-lg px-3 py-2 border border-white/5">
                    <p className="text-xs text-gray-500 mb-1">Impact</p>
                    <p className="text-sm font-bold text-white">{service.stats}</p>
                  </div>
                </div>

                {/* Animated bottom border */}
                <motion.div
                  className="absolute bottom-0 left-0 right-0 h-1"
                  style={{
                    background: `linear-gradient(90deg, transparent, ${service.color}, transparent)`,
                  }}
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: index * 0.1 }}
                />
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center mt-16"
        >
          <p className="text-gray-400 mb-4">
            Ready to build something amazing together?
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-8 py-4 rounded-xl bg-gradient-to-r from-[#6A5AF9] to-[#00E8FF] text-white font-semibold hover:shadow-[0_0_40px_rgba(106,90,249,0.6)] transition-all duration-300"
          >
            Start Your Project
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}