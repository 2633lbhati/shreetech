import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';

export default function Founder() {
  return (
    <section id="founder" className="py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#00E8FF]/5 to-transparent" />

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 backdrop-blur-sm border border-white/10 mb-6">
            <Sparkles size={16} className="text-[#00E8FF]" />
            <span className="text-sm text-gray-300">Leadership</span>
          </div>
          <h2 className="text-5xl md:text-6xl font-bold mb-6">
            <span className="text-white">Made By</span>
            <br />
            <span className="bg-gradient-to-r from-[#6A5AF9] to-[#00E8FF] bg-clip-text text-transparent">
              Bhavya Patel
            </span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-4xl mx-auto"
        >
          <div className="relative p-12 rounded-3xl bg-white/5 backdrop-blur-sm border border-white/10">
            <div className="flex flex-col md:flex-row items-center gap-12">
              {/* Profile Image */}
              <div className="relative flex-shrink-0">
                <div className="w-48 h-48 rounded-2xl overflow-hidden border-2 border-white/20">
                  <img
                    src="https://api.dicebear.com/7.x/avataaars/svg?seed=BhavyaPatel&backgroundColor=6A5AF9"
                    alt="Bhavya Patel"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute -top-3 -right-3 w-12 h-12 rounded-full bg-gradient-to-r from-[#6A5AF9] to-[#00E8FF] flex items-center justify-center">
                  <Sparkles size={20} className="text-white" />
                </div>
              </div>

              {/* Info */}
              <div className="flex-1 text-center md:text-left">
                <p className="text-gray-300 leading-relaxed mb-8">
                  A visionary entrepreneur passionate about leveraging cutting-edge technology to solve complex business challenges. With extensive experience in software development and digital transformation, Bhavya founded ShreeDigital LLC to empower businesses with intelligent, future-ready solutions.
                </p>

                <div className="flex gap-4 justify-center md:justify-start">
                  <a
                    href="mailto:bhavya@shreetech.com"
                    className="px-6 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-all duration-300 text-sm font-medium"
                  >
                    Get in Touch
                  </a>
                  <a
                    href="https://linkedin.com/in/bhavyapatel"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-6 py-3 rounded-xl border border-white/20 hover:border-white/40 text-white transition-all duration-300 text-sm font-medium"
                  >
                    LinkedIn
                  </a>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}