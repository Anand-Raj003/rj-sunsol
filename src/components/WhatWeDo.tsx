import React from 'react';
import { motion } from 'motion/react';
import { CheckCircle, ArrowRight } from 'lucide-react';

export default function WhatWeDo() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-grey-900 leading-tight mb-6">
            What Do We Carry Out?
          </h2>
          <p className="text-lg text-grey-600 max-w-3xl mx-auto">
            We offer full-scope solar energy solutions that enable businesses, industries, and households to transition to clean, sustainable power. Operating with a fully integrated solar EPC framework, we oversee every phase of your solar journey from energy procurement, installation, and commissioning to project management, turnkey solar execution, operation & maintenance (O&M) services, and long-term asset support. We design and implement customized solar power systems, including on-grid, off-grid, and hybrid solutions, tailored to meet diverse energy requirements.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            {
              title: "Engineering & System Design",
              desc: "Data-driven design strategies tailored to maximize system efficiency and long-term output."
            },
            {
              title: "Procurement & Supply Chain",
              desc: "Strategic sourcing of high-performance components from trusted, certified manufacturers."
            },
            {
              title: "Installation & Commissioning",
              desc: "Disciplined execution ensuring seamless system integration and performance readiness."
            },
            {
              title: "Project Management",
              desc: "Structured oversight that aligns planning, coordination, and quality across all stages."
            },
            {
              title: "Operation & Maintenance (O&M)",
              desc: "Lifecycle-focused support ensuring consistent performance and operational stability."
            },
            {
              title: "Turnkey Solar Solutions",
              desc: "Complete solar infrastructure delivery under a single accountable partner."
            }
          ].map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-grey-50 p-6 rounded-xl border border-grey-200 hover:shadow-lg transition-shadow"
            >
              <CheckCircle className="w-8 h-8 text-primary mb-4" />
              <h3 className="text-xl font-bold text-grey-900 mb-3">{item.title}</h3>
              <p className="text-grey-600">{item.desc}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-center mt-12"
        >
          <button className="inline-flex items-center gap-3 px-8 py-4 bg-primary text-white rounded-full font-bold text-lg hover:bg-primary-dark transition-all shadow-xl shadow-primary/20">
            Learn More About Our Services
            <ArrowRight className="w-5 h-5" />
          </button>
        </motion.div>
      </div>
    </section>
  );
}