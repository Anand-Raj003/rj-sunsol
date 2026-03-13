import React from 'react';
import { Phone, Mail, MapPin, MessageCircle } from 'lucide-react';

export default function ContactUs() {
  return (
    <main className="flex-grow pt-[calc(var(--header-height)+3rem)] pb-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-grey-900 mb-4">Get Your Solar Quote</h1>
          <p className="text-lg text-grey-600">Contact us today to start your journey towards sustainable energy solutions.</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className="bg-white rounded-2xl shadow-xl p-8 border border-grey-200">
            <h2 className="text-2xl font-bold text-grey-900 mb-6">Request a Quote</h2>

            <form className="space-y-6">
              <div>
                <label htmlFor="businessName" className="block text-sm font-medium text-grey-700 mb-2">Business Name</label>
                <input
                  id="businessName"
                  type="text"
                  className="w-full px-4 py-3 rounded-xl border border-grey-200 bg-grey-50/50 hover:bg-grey-50 hover:border-grey-300 focus:bg-white focus:outline-none focus:ring-4 focus:ring-primary/20 focus:border-primary transition-all duration-200"
                  placeholder="Your Business Name"
                  required
                />
              </div>

              <div>
                <label htmlFor="businessEmail" className="block text-sm font-medium text-grey-700 mb-2">Business Email</label>
                <input
                  id="businessEmail"
                  type="email"
                  className="w-full px-4 py-3 rounded-xl border border-grey-200 bg-grey-50/50 hover:bg-grey-50 hover:border-grey-300 focus:bg-white focus:outline-none focus:ring-4 focus:ring-primary/20 focus:border-primary transition-all duration-200"
                  placeholder="business@example.com"
                  required
                />
              </div>

              <div>
                <label htmlFor="businessAddress" className="block text-sm font-medium text-grey-700 mb-2">Business Address</label>
                <input
                  id="businessAddress"
                  type="text"
                  className="w-full px-4 py-3 rounded-xl border border-grey-200 bg-grey-50/50 hover:bg-grey-50 hover:border-grey-300 focus:bg-white focus:outline-none focus:ring-4 focus:ring-primary/20 focus:border-primary transition-all duration-200"
                  placeholder="Your Business Address"
                  required
                />
              </div>

              <div>
                <label htmlFor="contactNumber" className="block text-sm font-medium text-grey-700 mb-2">Contact Number</label>
                <input
                  id="contactNumber"
                  type="tel"
                  className="w-full px-4 py-3 rounded-xl border border-grey-200 bg-grey-50/50 hover:bg-grey-50 hover:border-grey-300 focus:bg-white focus:outline-none focus:ring-4 focus:ring-primary/20 focus:border-primary transition-all duration-200"
                  placeholder="+91 XXXXX XXXXX"
                  required
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-grey-700 mb-2">Message <span className="text-grey-500">(optional)</span></label>
                <textarea
                  id="message"
                  rows={4}
                  className="w-full px-4 py-3 rounded-xl border border-grey-200 bg-grey-50/50 hover:bg-grey-50 hover:border-grey-300 focus:bg-white focus:outline-none focus:ring-4 focus:ring-primary/20 focus:border-primary transition-all duration-200"
                  placeholder="Tell us about your solar energy requirements..."
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-primary text-white py-4 rounded-xl font-bold hover:bg-primary-dark transition-all shadow-xl shadow-primary/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-primary"
              >
                Get Quote
              </button>
            </form>
          </div>

          {/* Contact Information */}
          <div className="space-y-8">
            <div className="bg-grey-50 rounded-2xl p-8 border border-grey-200">
              <h3 className="text-2xl font-bold text-grey-900 mb-6">Contact Information</h3>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <MessageCircle className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-bold text-grey-900 mb-1">WhatsApp Business</h4>
                    <p className="text-grey-600">+91 123456789</p>
                    <p className="text-sm text-grey-500 mt-1">Available 24/7 for quick inquiries</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-bold text-grey-900 mb-1">Email</h4>
                    <p className="text-grey-600">service@rjsunsol.in</p>
                    <p className="text-sm text-grey-500 mt-1">We respond within 24 hours</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-bold text-grey-900 mb-1">Service Areas</h4>
                    <p className="text-grey-600">Tamil Nadu & Andhra Pradesh</p>
                    <p className="text-sm text-grey-500 mt-1">Expanding across South India</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-primary/5 rounded-2xl p-8 border border-primary/20">
              <h3 className="text-xl font-bold text-grey-900 mb-4">Why Choose RJ Sunsol?</h3>
              <ul className="space-y-3 text-grey-700">
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                  <span>100+ MW of solar projects completed</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                  <span>End-to-end EPC & O&M services</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                  <span>Proven expertise across industries</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                  <span>24/7 customer support</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
