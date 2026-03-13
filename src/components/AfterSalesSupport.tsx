import React from 'react';
import { motion } from 'motion/react';
import { Wrench, CheckCircle, Phone, Shield, Clock, Users } from 'lucide-react';

export default function AfterSalesSupport() {
  const supportServices = [
    {
      icon: CheckCircle,
      title: "Performance Check-Ups",
      desc: "Routine system inspections to keep your solar output at its best."
    },
    {
      icon: Clock,
      title: "Quick Issue Resolution",
      desc: "Fast response to any service request, ensuring minimal downtime."
    },
    {
      icon: Wrench,
      title: "Preventive Maintenance",
      desc: "Scheduled care to extend system life and maintain efficiency."
    },
    {
      icon: Shield,
      title: "On-Site Technician Support",
      desc: "Expert technicians are available for hands-on service whenever needed."
    },
    {
      icon: Phone,
      title: "Dedicated Customer Assistance",
      desc: "Easy access to support for queries, guidance, or help anytime."
    },
    {
      icon: Users,
      title: "24/7 Monitoring",
      desc: "Continuous system monitoring to ensure optimal performance."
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
            After-Sales Support
          </h2>
          <p className="text-lg text-grey-600 max-w-3xl mx-auto">
            Professional care that keeps your solar system performing at its best, year after year.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {supportServices.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white p-8 rounded-xl shadow-sm border border-grey-200 hover:shadow-lg transition-all group"
            >
              <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                <service.icon className="w-8 h-8 text-primary group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-xl font-bold text-grey-900 mb-4">{service.title}</h3>
              <p className="text-grey-600 leading-relaxed">{service.desc}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="text-center mt-12"
        >
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-grey-200 max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-grey-900 mb-4">Need Support?</h3>
            <p className="text-grey-600 mb-6">
              Our dedicated support team is here to help you maintain optimal solar performance.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="inline-flex items-center gap-3 px-6 py-3 bg-primary text-white rounded-full font-bold hover:bg-primary-dark transition-all">
                <Phone className="w-5 h-5" />
                Call Support
              </button>
              <button className="inline-flex items-center gap-3 px-6 py-3 bg-grey-100 text-grey-900 rounded-full font-bold hover:bg-grey-200 transition-all">
                <Users className="w-5 h-5" />
                Contact Us
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}