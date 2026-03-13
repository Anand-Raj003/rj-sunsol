import React from 'react';
import { motion } from 'motion/react';
import { Heart, Globe, Leaf, Users } from 'lucide-react';

const commitments = [
  {
    title: 'Sustainable Practices',
    desc: 'We integrate eco-friendly methods in our construction and supply chain to minimize our global environmental footprint.',
    icon: Leaf
  },
  {
    title: 'Community Empowerment',
    desc: 'Creating local employment opportunities and driving economic growth in the regions where we operate.',
    icon: Users
  },
  {
    title: 'Clean Energy Access',
    desc: 'Expanding the reach of affordable solar power to underserved regions through innovative off-grid solutions.',
    icon: Globe
  }
];

export default function Impact() {
  return (
    <section id="impact" className="py-24 bg-bg-light overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-primary font-bold tracking-widest uppercase text-sm mb-4">Sustainability Mission</h2>
            <h3 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
              Our Commitment to a Clean Energy Future
            </h3>
            <p className="text-lg text-slate-500">
              At RJ Sunsol, sustainability is at the core of everything we do. We are dedicated to reducing carbon footprints and empowering communities through clean, affordable energy.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {commitments.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="text-center group"
            >
              <div className="w-20 h-20 bg-primary-light rounded-full flex items-center justify-center mx-auto mb-8 group-hover:bg-primary transition-colors duration-500">
                <item.icon className="w-10 h-10 text-primary group-hover:text-white transition-colors duration-500" />
              </div>
              <h4 className="text-2xl font-bold text-slate-900 mb-4">{item.title}</h4>
              <p className="text-slate-600 leading-relaxed">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Impact Image Grid */}
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=600',
            'https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&q=80&w=600',
            'https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?auto=format&fit=crop&q=80&w=600',
            'https://images.unsplash.com/photo-1466611653911-95081537e5b7?auto=format&fit=crop&q=80&w=600'
          ].map((src, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              whileHover={{ scale: 1.05 }}
              className="aspect-square rounded-2xl overflow-hidden shadow-lg"
            >
              <img 
                src={src} 
                alt="" 
                aria-hidden="true"
                loading="lazy"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
