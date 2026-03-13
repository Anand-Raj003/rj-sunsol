import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Search, PenTool, ShoppingBag, Wrench, CheckCircle, Settings } from 'lucide-react';

export default function HowWeDeliver() {
  const steps = [
    {
      icon: Search,
      title: "ASSESSMENT",
      desc: "Understanding your needs through comprehensive site evaluations and feasibility analysis to identify the optimal solution."
    },
    {
      icon: PenTool,
      title: "DESIGN",
      desc: "Creating detailed technical plans and specifications that maximize performance while ensuring compliance and cost-efficiency."
    },
    {
      icon: ShoppingBag,
      title: "PROCUREMENT",
      desc: "Sourcing high-quality materials and components through trusted vendors at competitive prices with assured delivery."
    },
    {
      icon: Wrench,
      title: "INSTALLATION",
      desc: "Executing precise, safe installations by expert technicians following industry best practices and strict timelines."
    },
    {
      icon: CheckCircle,
      title: "COMMISSIONING",
      desc: "Testing and validating all systems to ensure optimal performance, including integration checks and operator training."
    },
    {
      icon: Settings,
      title: "O&M",
      desc: "Ongoing operation and maintenance services to ensure long-term performance and reliability."
    }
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
            How We Deliver
          </h2>
          <p className="text-lg text-grey-600 max-w-3xl mx-auto mb-8">
            From Vision to Value: A Proven 6-Step Process
          </p>
          <p className="text-grey-600">
            We deliver excellence through a systematic, client-focused approach that ensures quality, efficiency, and long-term success at every stage.
          </p>
        </motion.div>

        <div className="relative">
          {/* Connection Line */}
          <div className="hidden lg:block absolute top-24 left-0 right-0 h-0.5 bg-primary/20"></div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="relative bg-grey-50 p-8 rounded-xl border border-grey-200 hover:shadow-lg transition-all group"
              >
                {/* Step Number */}
                <div className="absolute -top-4 -left-4 w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center font-bold text-sm">
                  {index + 1}
                </div>

                <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                  <step.icon className="w-8 h-8 text-primary group-hover:text-white transition-colors" />
                </div>

                <h3 className="text-xl font-bold text-grey-900 mb-4">{step.title}</h3>
                <p className="text-grey-600 leading-relaxed">{step.desc}</p>

                {/* Arrow for non-last items */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute -right-4 top-1/2 -translate-y-1/2">
                    <ArrowRight className="w-6 h-6 text-primary/40" />
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}