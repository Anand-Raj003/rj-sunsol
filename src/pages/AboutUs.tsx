import React from 'react';
import { motion } from 'motion/react';
import { Award, Users, Target, Heart, Lightbulb, TrendingUp, CheckCircle, MapPin } from 'lucide-react';

export default function AboutUs() {
  const achievements = [
    "100+ MW of solar projects completed",
    "Projects across Tamil Nadu and Andhra Pradesh",
    "EPC, rooftop, and ground-mounted installations",
    "Long-term maintenance services"
  ];

  const coreValues = [
    {
      icon: CheckCircle,
      title: "Quality",
      desc: "Delivering durable systems built with trusted components"
    },
    {
      icon: Users,
      title: "Customer Focus",
      desc: "Tailoring solutions to meet unique energy requirements"
    },
    {
      icon: Heart,
      title: "Sustainability",
      desc: "Supporting India's transition to greener, cleaner energy"
    },
    {
      icon: Target,
      title: "Integrity",
      desc: "Ensuring transparent processes and dependable service"
    },
    {
      icon: Lightbulb,
      title: "Innovation",
      desc: "Adopting smarter technologies for better performance"
    },
    {
      icon: TrendingUp,
      title: "Excellence",
      desc: "Continuous innovation and improvement in solar execution"
    }
  ];

  const stats = [
    { value: "100+", label: "MW Installed", desc: "Solar capacity deployed" },
    { value: "5+", label: "Years Experience", desc: "In solar industry" },
    { value: "13+", label: "Projects Completed", desc: "Across regions" },
    { value: "5+", label: "Regions Served", desc: "Tamil Nadu & Andhra Pradesh" }
  ];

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
              Building a Brighter, <br />
              <span className="text-primary">Cleaner Tomorrow</span>
            </h1>
            <p className="text-xl text-grey-600 max-w-3xl mx-auto">
              One-stop solar solution provider, powering sustainable energy with trust and expertise.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-grey-900 mb-6">
                Our Story
              </h2>
              <p className="text-lg text-grey-600 mb-6 leading-relaxed">
                RJ Sunsol Green Energy is a trusted solar services company delivering reliable, efficient, and sustainable energy solutions across India. We specialize in EPC works, installation and commissioning, project management, and long-term maintenance services.
              </p>
              <p className="text-lg text-grey-600 mb-6 leading-relaxed">
                Our goal is to help businesses and households transition to clean energy with confidence. With a strong focus on quality, transparency, and performance, we ensure every solar solution is tailored to meet specific energy needs while delivering long-term value.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="bg-primary/10 rounded-2xl p-8">
                <div className="grid grid-cols-2 gap-6">
                  {stats.map((stat, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6, delay: index * 0.1 }}
                      className="text-center"
                    >
                      <div className="text-3xl font-bold text-primary mb-2">{stat.value}</div>
                      <div className="text-sm font-semibold text-grey-900 mb-1">{stat.label}</div>
                      <div className="text-xs text-grey-600">{stat.desc}</div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* What Drives Us */}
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
              What Drives Us
            </h2>
            <p className="text-lg text-grey-600 max-w-3xl mx-auto">
              Our Mission Towards a Cleaner Future
            </p>
          </motion.div>

          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="bg-white rounded-2xl p-8 shadow-sm"
            >
              <p className="text-lg text-grey-600 leading-relaxed mb-6">
                At RJ Sunsol Green Energy, we understand the evolving dynamics of the energy sector and the growing need to transition from conventional thermal power to sustainable renewable energy, particularly solar. We recognize the significant operational and environmental advantages that solar energy brings to commercial and industrial businesses, from cost optimization and energy independence to long-term sustainability.
              </p>
              <p className="text-lg text-grey-600 leading-relaxed">
                As both solar energy solution providers and active contributors to clean energy adoption, we are driven by the opportunity to help organizations transform their energy infrastructure. Every successful project reinforces our commitment to delivering reliable, scalable solar solutions that create measurable value for businesses while supporting a more sustainable future.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="bg-primary/5 rounded-2xl p-8"
            >
              <div className="w-16 h-16 bg-primary rounded-xl flex items-center justify-center mb-6">
                <Target className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-grey-900 mb-4">Our Vision</h3>
              <p className="text-grey-600 leading-relaxed">
                To expand our presence across India and emerge as one of the country's leading solar service providers. We aim to build a strong footprint in South India and set new standards in clean energy delivery and customer satisfaction.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="bg-secondary/10 rounded-2xl p-8"
            >
              <div className="w-16 h-16 bg-secondary rounded-xl flex items-center justify-center mb-6">
                <Lightbulb className="w-8 h-8 text-grey-900" />
              </div>
              <h3 className="text-2xl font-bold text-grey-900 mb-4">Our Mission</h3>
              <p className="text-grey-600 leading-relaxed">
                To empower industries, businesses, and homes with dependable solar solutions that reduce energy costs, improve efficiency, and support a sustainable future. We are committed to innovation, timely execution, and delivering systems that offer lasting value.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Core Values */}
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
              Core Values
            </h2>
            <p className="text-lg text-grey-600 max-w-3xl mx-auto">
              The principles that guide everything we do
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {coreValues.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white p-8 rounded-xl shadow-sm border border-grey-200 hover:shadow-lg transition-all group"
              >
                <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                  <value.icon className="w-8 h-8 text-primary group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-xl font-bold text-grey-900 mb-4">{value.title}</h3>
                <p className="text-grey-600 leading-relaxed">{value.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements */}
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
              Our Achievements
            </h2>
            <p className="text-lg text-grey-600 max-w-3xl mx-auto">
              Milestones that define our journey
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {achievements.map((achievement, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="flex items-start gap-4 bg-grey-50 p-6 rounded-xl"
              >
                <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <CheckCircle className="w-5 h-5 text-white" />
                </div>
                <p className="text-grey-700 font-medium">{achievement}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Service Regions */}
      <section className="py-24 bg-primary/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-grey-900 mb-6">
              Service Regions
            </h2>
            <p className="text-lg text-grey-600 mb-12">
              We currently operate across Tamil Nadu and Andhra Pradesh, with active plans to expand throughout South India and beyond.
            </p>

            <div className="flex justify-center">
              <div className="bg-white p-8 rounded-2xl shadow-lg max-w-md">
                <MapPin className="w-12 h-12 text-primary mx-auto mb-4" />
                <h3 className="text-xl font-bold text-grey-900 mb-2">Current Coverage</h3>
                <p className="text-grey-600 mb-4">Tamil Nadu & Andhra Pradesh</p>
                <div className="text-sm text-primary font-semibold">Expanding Nationwide</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}