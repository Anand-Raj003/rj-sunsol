import React from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, Users, Lightbulb, TrendingUp } from 'lucide-react';

const pillars = [
  {
    title: 'Advanced Engineering',
    desc: 'Our expert engineers design systems optimized for maximum energy generation using advanced simulation tools and precision modeling.',
    icon: Lightbulb
  },
  {
    title: 'Global Supply Chain',
    desc: 'We partner with Tier-1 global suppliers to ensure only the highest quality, high-efficiency components are used in our projects.',
    icon: CheckCircle2
  },
  {
    title: 'Turnkey Execution',
    desc: 'Our skilled project management teams ensure seamless, timely delivery and adherence to the highest global safety and quality standards.',
    icon: Users
  },
  {
    title: 'Asset Management',
    desc: 'Continuous monitoring and data-driven insights to ensure your solar asset performs at its peak throughout its entire lifecycle.',
    icon: TrendingUp
  }
];

export default function Excellence() {
  return (
    <section id="excellence" className="py-24 bg-white relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/5 rounded-full translate-y-1/2 -translate-x-1/2 blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-primary font-bold tracking-widest uppercase text-sm mb-4">About RJ Sunsol</h2>
            <h3 className="text-4xl md:text-5xl font-bold text-slate-900 mb-8 leading-tight">
              Pioneering the Solar Revolution with Global Standards
            </h3>
            <p className="text-lg text-slate-600 mb-10 leading-relaxed">
              With over two decades of expertise, RJ Sunsol Green Energy is committed to delivering world-class solar energy solutions. Our focus on engineering precision and quality procurement ensures that every project we undertake meets the highest global standards of efficiency and reliability.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {pillars.map((pillar, index) => (
                <motion.div 
                  key={pillar.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 + 0.5 }}
                  className="bg-white p-6 rounded-2xl shadow-sm border border-primary/10"
                >
                  <pillar.icon className="w-10 h-10 text-primary mb-4" />
                  <h4 className="font-bold text-slate-900 mb-2">{pillar.title}</h4>
                  <p className="text-sm text-slate-500">{pillar.desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-square rounded-3xl overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1559302995-f0a16a542dee?auto=format&fit=crop&q=80&w=1000" 
                alt=""
                aria-hidden="true"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            
            {/* Floating Card */}
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute -bottom-8 -left-8 bg-white p-8 rounded-2xl shadow-xl border border-slate-100 max-w-xs hidden md:block"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
                  <CheckCircle2 className="text-white w-6 h-6" />
                </div>
                <div>
                  <div className="text-2xl font-bold text-slate-900">99.8%</div>
                  <div className="text-xs text-slate-500 uppercase font-bold">Plant Uptime</div>
                </div>
              </div>
              <p className="text-sm text-slate-600">
                Our rigorous quality standards ensure industry-leading performance and reliability.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
