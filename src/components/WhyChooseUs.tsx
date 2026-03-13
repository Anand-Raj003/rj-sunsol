import React from 'react';
import { motion } from 'motion/react';
import { Shield, DollarSign, Factory, TrendingUp, Wrench, Award } from 'lucide-react';

export default function WhyChooseUs() {
  const reasons = [
    {
      icon: Shield,
      title: "End-to-End EPC Expertise",
      desc: "Single-point responsibility across engineering, procurement, installation, commissioning, and maintenance."
    },
    {
      icon: DollarSign,
      title: "Lower Energy Costs, Better Control",
      desc: "Solar solutions designed to reduce electricity expenses, stabilize energy planning, and protect against rising grid tariffs."
    },
    {
      icon: Factory,
      title: "Seamless Integration with Live Facilities",
      desc: "Proven capability to deploy solar plants within active industrial and commercial environments without operational disruption."
    },
    {
      icon: TrendingUp,
      title: "Consistent Output & Performance",
      desc: "Structured project management ensures predictable energy generation and dependable system performance."
    },
    {
      icon: Wrench,
      title: "Lifecycle-Focused Maintenance",
      desc: "Professional operation and maintenance practices that prioritize uptime, preventive care, and asset longevity."
    },
    {
      icon: Award,
      title: "Proven Scale & Regional Expertise",
      desc: "100+ MW delivered across Tamil Nadu and Andhra Pradesh for private enterprises and businesses."
    }
  ];

  return (
    <section className="py-24 bg-grey-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-grey-900 leading-tight mb-6">
            Why Choose RJ Sunsol Green Energy
          </h2>
          <p className="text-lg text-grey-600 max-w-3xl mx-auto">
            Built for business performance, reliability, and long-term value.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reasons.map((reason, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white p-8 rounded-xl shadow-sm border border-grey-200 hover:shadow-lg transition-all group"
            >
              <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                <reason.icon className="w-8 h-8 text-primary group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-xl font-bold text-grey-900 mb-4">{reason.title}</h3>
              <p className="text-grey-600 leading-relaxed">{reason.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}