import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  Settings,
  Wrench,
  ClipboardList,
  Shield,
  Home,
  Factory,
  Building2,
  Stethoscope,
  Sprout,
  ArrowRight,
  CheckCircle,
  Users,
  Award,
  Zap
} from 'lucide-react';

export default function ServicesPage() {
  const [activeTab, setActiveTab] = useState('epc');

  const services = [
    {
      id: 'epc',
      title: 'EPC Services',
      icon: Factory,
      shortDesc: 'Complete solar infrastructure delivery from concept to commissioning',
      longDesc: 'Our EPC services provide complete, integrated support for commercial, industrial, and institutional solar projects. We manage every phase from engineering and procurement to construction and final handover, ensuring consistent quality, technical accuracy, and reliable long-term performance.',
      features: [
        'Engineering & System Design',
        'Procurement of Quality Components',
        'Construction & Installation',
        'Commissioning & Handover'
      ]
    },
    {
      id: 'installation',
      title: 'Installation & Commissioning',
      icon: Wrench,
      shortDesc: 'Precision installation with performance-focused system activation',
      longDesc: 'Our installation & commissioning services ensure the solar project is installed with precision and brought online smoothly. From mounting and electrical connections to testing and performance validation, we ensure the system is optimized for reliable energy output from day one.',
      features: [
        'Site Preparation & Structure Setup',
        'Solar Module Installation',
        'Electrical Integration',
        'Testing & Commissioning'
      ]
    },
    {
      id: 'management',
      title: 'Project Management',
      icon: ClipboardList,
      shortDesc: 'Structured oversight ensuring seamless coordination and execution',
      longDesc: 'Our company provides professional project management consulting to ensure that solar projects are accurately planned, coordinated, and finished. Our approach places a strong emphasis on execution control, stakeholder alignment, quality monitoring, and timeline management.',
      features: [
        'Project Planning & Execution Strategy',
        'Vendor & Stakeholder Coordination',
        'Quality Assurance & Compliance',
        'Timeline Management & Progress Tracking'
      ]
    },
    {
      id: 'maintenance',
      title: 'Service & Maintenance',
      icon: Shield,
      shortDesc: 'Proactive lifecycle support for reliable and consistent operation',
      longDesc: 'Our service & maintenance solutions are structured to support consistent system performance and long-term operational reliability. Through preventive maintenance, performance monitoring, and responsive technical support, we ensure optimal energy generation, reduced downtime, and sustained efficiency.',
      features: [
        'Routine System Check-Ups',
        'Preventive Maintenance',
        'Troubleshooting & Repairs',
        'Performance Monitoring'
      ]
    },
    {
      id: 'residential',
      title: 'Residential Rooftop Solar',
      icon: Home,
      shortDesc: 'Smart rooftop solar solutions designed for efficiency and savings',
      longDesc: 'Our rooftop solar systems help households reduce electricity costs, gain energy independence, and enjoy sustainable power every day. We design each system to suit your roof type, consumption needs, and long-term energy goals.',
      features: [
        'Customised System Design',
        'Professional Installation',
        'Net Metering Assistance',
        'After-Sales Support'
      ]
    }
  ];

  const industries = [
    {
      icon: Factory,
      title: 'Manufacturing & Industrial',
      desc: 'Optimize energy costs and enhance operational efficiency with large-scale solar infrastructure.'
    },
    {
      icon: Building2,
      title: 'Commercial Buildings',
      desc: 'Reliable solar solutions for office complexes, retail spaces, and hospitality environments.'
    },
    {
      icon: Users,
      title: 'Educational Institutions',
      desc: 'Sustainable energy systems designed for schools, colleges, and university campuses.'
    },
    {
      icon: Stethoscope,
      title: 'Healthcare Facilities',
      desc: 'Stable and dependable power solutions for hospitals, clinics, and medical centers.'
    },
    {
      icon: Home,
      title: 'Residential Communities',
      desc: 'Customized rooftop and community solar systems for homes and housing developments.'
    },
    {
      icon: Sprout,
      title: 'Agriculture & Farming',
      desc: 'Efficient solar solutions supporting irrigation, farming operations, and rural energy needs.'
    }
  ];

  const activeService = services.find(service => service.id === activeTab);

  return (
    <main className="flex-grow">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 bg-gradient-to-br from-primary/5 to-secondary/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-6xl font-bold text-grey-900 leading-tight mb-6">
              Complete Solar Power Solutions | <br />
              <span className="text-primary">Engineering to Maintenance</span>
            </h1>
            <p className="text-xl text-grey-600 max-w-4xl mx-auto">
              Our expertise includes large-scale EPC projects, accurate installation and commissioning, professional project management, and dependable maintenance services that keep solar plants running at their best.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Tabs */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-grey-900 mb-6">
              Our Service Offerings
            </h2>
            <p className="text-lg text-grey-600 max-w-3xl mx-auto">
              Driven by technical excellence and a commitment to quality, we ensure seamless execution, strong service support, and sustainable energy outcomes across all projects.
            </p>
          </motion.div>

          {/* Tab Navigation */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {services.map((service) => (
              <button
                key={service.id}
                onClick={() => setActiveTab(service.id)}
                className={`px-6 py-3 rounded-full font-semibold transition-all ${
                  activeTab === service.id
                    ? 'bg-primary text-white shadow-lg'
                    : 'bg-grey-100 text-grey-700 hover:bg-grey-200'
                }`}
              >
                {service.title}
              </button>
            ))}
          </div>

          {/* Active Service Content */}
          {activeService && (
            <motion.div
              key={activeService.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="bg-grey-50 rounded-2xl p-8 md:p-12"
            >
              <div className="grid lg:grid-cols-2 gap-12 items-center">
                <div>
                  <div className="w-20 h-20 bg-primary/10 rounded-2xl flex items-center justify-center mb-6">
                    <activeService.icon className="w-10 h-10 text-primary" />
                  </div>
                  <h3 className="text-3xl font-bold text-grey-900 mb-4">{activeService.title}</h3>
                  <p className="text-lg text-grey-600 mb-6 leading-relaxed">{activeService.longDesc}</p>

                  <div className="space-y-3">
                    {activeService.features.map((feature, index) => (
                      <div key={index} className="flex items-center gap-3">
                        <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                        <span className="text-grey-700">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-white rounded-xl p-8 shadow-sm">
                  <h4 className="text-xl font-bold text-grey-900 mb-4">Key Benefits</h4>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-3">
                      <Zap className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-grey-600">Maximum system efficiency and performance</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <Shield className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-grey-600">Comprehensive quality assurance</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <Award className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-grey-600">Industry-leading warranties and support</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <Users className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-grey-600">Dedicated project management team</span>
                    </li>
                  </ul>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </section>

      {/* Industries We Serve */}
      <section className="py-24 bg-grey-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-grey-900 mb-6">
              Industries We Serve
            </h2>
            <p className="text-lg text-grey-600 max-w-3xl mx-auto">
              Solar solutions tailored for diverse sectors
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {industries.map((industry, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white p-8 rounded-xl shadow-sm border border-grey-200 hover:shadow-lg transition-all group"
              >
                <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                  <industry.icon className="w-8 h-8 text-primary group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-xl font-bold text-grey-900 mb-4">{industry.title}</h3>
                <p className="text-grey-600 leading-relaxed">{industry.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-primary">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Ready to Go Solar?
            </h2>
            <p className="text-xl text-white/90 mb-8">
              Let's discuss your solar energy requirements and create a customized solution for your business.
            </p>
            <button className="inline-flex items-center gap-3 px-8 py-4 bg-white text-primary rounded-full font-bold text-lg hover:bg-grey-100 transition-all shadow-xl">
              Get Your Free Quote
              <ArrowRight className="w-5 h-5" />
            </button>
          </motion.div>
        </div>
      </section>
    </main>
  );
}