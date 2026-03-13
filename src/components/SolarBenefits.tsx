import React from 'react';
import { motion } from 'motion/react';
import { Building2, Home, DollarSign, Leaf, Zap, Shield } from 'lucide-react';

export default function SolarBenefits() {
  const businessBenefits = [
    "Lower electricity costs and stabilize energy planning",
    "Reduce carbon footprints and meet ESG goals",
    "Faster ROI with expert project management",
    "Professional O&M for long-term reliability"
  ];

  const homeBenefits = [
    "Slash electricity bills with solar power",
    "Energy independence and reliable backup",
    "Durable systems built for efficiency",
    "Contribute to a greener future"
  ];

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
            Solar Benefits That Work for Everyone
          </h2>
          <p className="text-lg text-grey-600 max-w-3xl mx-auto">
            Switch to Solar with Us. From industries to households, we help you cut costs and embrace clean energy.
          </p>
          <p className="text-grey-600 mt-4">
            At RJ Sunsol Green Energy, we provide reliable solar solutions that ensure long-term savings and sustainability.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* For Businesses & Industries */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="bg-grey-50 p-8 rounded-2xl border border-grey-200"
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center">
                <Building2 className="w-8 h-8 text-primary" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-grey-900">For Businesses & Industries</h3>
                <p className="text-grey-600">🏭 Large-scale solar projects that reduce costs, strengthen sustainability, and deliver measurable ROI.</p>
              </div>
            </div>

            <div className="space-y-4">
              {businessBenefits.map((benefit, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="flex items-start gap-3"
                >
                  <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                  </div>
                  <p className="text-grey-700">{benefit}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* For Homes & Households */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="bg-grey-50 p-8 rounded-2xl border border-grey-200"
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center">
                <Home className="w-8 h-8 text-primary" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-grey-900">For Homes & Households</h3>
                <p className="text-grey-600">🏠 Affordable rooftop solar that makes clean energy accessible, cutting bills and ensuring reliable power.</p>
              </div>
            </div>

            <div className="space-y-4">
              {homeBenefits.map((benefit, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="flex items-start gap-3"
                >
                  <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                  </div>
                  <p className="text-grey-700">{benefit}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-center mt-12"
        >
          <button className="inline-flex items-center gap-3 px-8 py-4 bg-primary text-white rounded-full font-bold text-lg hover:bg-primary-dark transition-all shadow-xl shadow-primary/20">
            Get Your Solar Quote Today
            <Zap className="w-5 h-5" />
          </button>
        </motion.div>
      </div>
    </section>
  );
}