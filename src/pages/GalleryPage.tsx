import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  ChevronLeft,
  ChevronRight,
  Filter,
  Grid,
  List,
  MapPin,
  Calendar,
  Zap,
  Sun,
  Building,
  Home,
  Factory
} from 'lucide-react';

export default function GalleryPage() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedImage, setSelectedImage] = useState(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const categories = [
    { id: 'all', label: 'All Projects', count: 24, icon: Grid },
    { id: 'residential', label: 'Residential', count: 8, icon: Home },
    { id: 'commercial', label: 'Commercial', count: 10, icon: Building },
    { id: 'industrial', label: 'Industrial', count: 6, icon: Factory }
  ];

  const galleryImages = [
    {
      id: 1,
      title: '5kW Residential Solar Installation - Chennai',
      category: 'residential',
      location: 'Chennai, Tamil Nadu',
      capacity: '5 kW',
      completionDate: '2024-11',
      description: 'Complete rooftop solar installation for a family home with battery backup system.',
      image: '/api/placeholder/600/400',
      tags: ['Rooftop', 'Battery Backup', 'Residential']
    },
    {
      id: 2,
      title: '25MW Industrial Solar Farm - Andhra Pradesh',
      category: 'industrial',
      location: 'Vijayawada, Andhra Pradesh',
      capacity: '25 MW',
      completionDate: '2024-10',
      description: 'Large-scale solar farm providing clean energy to industrial complex.',
      image: '/api/placeholder/600/400',
      tags: ['Solar Farm', 'Industrial', 'Grid-tied']
    },
    {
      id: 3,
      title: '10kW Commercial Building - Bangalore',
      category: 'commercial',
      location: 'Bangalore, Karnataka',
      capacity: '10 kW',
      completionDate: '2024-09',
      description: 'Commercial rooftop installation reducing electricity costs by 70%.',
      image: '/api/placeholder/600/400',
      tags: ['Commercial', 'Rooftop', 'Cost Savings']
    },
    {
      id: 4,
      title: '3kW Residential System - Hyderabad',
      category: 'residential',
      location: 'Hyderabad, Telangana',
      capacity: '3 kW',
      completionDate: '2024-08',
      description: 'Compact residential solar setup with smart monitoring capabilities.',
      image: '/api/placeholder/600/400',
      tags: ['Residential', 'Smart Monitoring', 'Compact']
    },
    {
      id: 5,
      title: '50kW Commercial Complex - Mumbai',
      category: 'commercial',
      location: 'Mumbai, Maharashtra',
      capacity: '50 kW',
      completionDate: '2024-07',
      description: 'Multi-building commercial complex with centralized solar power system.',
      image: '/api/placeholder/600/400',
      tags: ['Commercial', 'Multi-building', 'Centralized']
    },
    {
      id: 6,
      title: '100MW Solar Park - Rajasthan',
      category: 'industrial',
      location: 'Jodhpur, Rajasthan',
      capacity: '100 MW',
      completionDate: '2024-06',
      description: 'Utility-scale solar park contributing to state\'s renewable energy goals.',
      image: '/api/placeholder/600/400',
      tags: ['Solar Park', 'Utility-scale', 'Renewable Energy']
    },
    {
      id: 7,
      title: '8kW Residential Villa - Pune',
      category: 'residential',
      location: 'Pune, Maharashtra',
      capacity: '8 kW',
      completionDate: '2024-05',
      description: 'Luxury villa with integrated solar panels and energy storage.',
      image: '/api/placeholder/600/400',
      tags: ['Residential', 'Luxury', 'Energy Storage']
    },
    {
      id: 8,
      title: '15kW Shopping Mall - Delhi',
      category: 'commercial',
      location: 'Delhi, NCR',
      capacity: '15 kW',
      completionDate: '2024-04',
      description: 'Shopping mall solar installation with LED lighting integration.',
      image: '/api/placeholder/600/400',
      tags: ['Commercial', 'Shopping Mall', 'LED Integration']
    },
    {
      id: 9,
      title: '2kW Residential Apartment - Kolkata',
      category: 'residential',
      location: 'Kolkata, West Bengal',
      capacity: '2 kW',
      completionDate: '2024-03',
      description: 'Apartment balcony solar installation maximizing limited space.',
      image: '/api/placeholder/600/400',
      tags: ['Residential', 'Apartment', 'Balcony']
    },
    {
      id: 10,
      title: '75kW Industrial Warehouse - Gujarat',
      category: 'industrial',
      location: 'Ahmedabad, Gujarat',
      capacity: '75 kW',
      completionDate: '2024-02',
      description: 'Industrial warehouse with solar carport and rooftop panels.',
      image: '/api/placeholder/600/400',
      tags: ['Industrial', 'Warehouse', 'Solar Carport']
    },
    {
      id: 11,
      title: '12kW Office Building - Chennai',
      category: 'commercial',
      location: 'Chennai, Tamil Nadu',
      capacity: '12 kW',
      completionDate: '2024-01',
      description: 'Modern office building achieving net-zero energy status.',
      image: '/api/placeholder/600/400',
      tags: ['Commercial', 'Office', 'Net-zero']
    },
    {
      id: 12,
      title: '6kW Residential Home - Coimbatore',
      category: 'residential',
      location: 'Coimbatore, Tamil Nadu',
      capacity: '6 kW',
      completionDate: '2023-12',
      description: 'Family home with solar water heating and power generation.',
      image: '/api/placeholder/600/400',
      tags: ['Residential', 'Solar Water Heating', 'Power Generation']
    }
  ];

  const filteredImages = selectedCategory === 'all'
    ? galleryImages
    : galleryImages.filter(img => img.category === selectedCategory);

  const openLightbox = (image, index) => {
    setSelectedImage(image);
    setCurrentImageIndex(index);
  };

  const closeLightbox = () => {
    setSelectedImage(null);
  };

  const navigateImage = (direction) => {
    const currentImages = filteredImages;
    const newIndex = (currentImageIndex + direction + currentImages.length) % currentImages.length;
    setCurrentImageIndex(newIndex);
    setSelectedImage(currentImages[newIndex]);
  };

  const stats = [
    { label: 'Total Projects', value: '150+', icon: Building },
    { label: 'MW Installed', value: '500+', icon: Zap },
    { label: 'Happy Customers', value: '2000+', icon: Sun },
    { label: 'States Covered', value: '15+', icon: MapPin }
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
              Our Solar <br />
              <span className="text-primary">Project Gallery</span>
            </h1>
            <p className="text-xl text-grey-600 max-w-4xl mx-auto">
              Explore our portfolio of successful solar installations across residential, commercial, and industrial sectors.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <stat.icon className="w-8 h-8 text-primary" />
                </div>
                <div className="text-3xl font-bold text-grey-900 mb-2">{stat.value}</div>
                <div className="text-grey-600">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-8 bg-grey-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`flex items-center gap-2 px-6 py-3 rounded-full font-semibold transition-all ${
                  selectedCategory === category.id
                    ? 'bg-primary text-white shadow-lg'
                    : 'bg-white text-grey-700 hover:bg-grey-100'
                }`}
              >
                <category.icon className="w-5 h-5" />
                {category.label} ({category.count})
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
          >
            <AnimatePresence>
              {filteredImages.map((image, index) => (
                <motion.div
                  key={image.id}
                  layout
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.3 }}
                  className="group cursor-pointer"
                  onClick={() => openLightbox(image, index)}
                >
                  <div className="relative overflow-hidden rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300">
                    <div className="aspect-square bg-grey-200 relative overflow-hidden">
                      <div className="absolute inset-0 bg-primary/10 flex items-center justify-center">
                        <Sun className="w-16 h-16 text-primary/50" />
                      </div>
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300" />
                    </div>

                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
                      <h3 className="text-white font-bold text-sm mb-1">{image.title}</h3>
                      <div className="flex items-center gap-2 text-white/80 text-xs">
                        <MapPin className="w-3 h-3" />
                        {image.location}
                      </div>
                      <div className="flex items-center gap-2 text-white/80 text-xs mt-1">
                        <Zap className="w-3 h-3" />
                        {image.capacity}
                      </div>
                    </div>

                    <div className="absolute top-2 right-2">
                      <span className="px-2 py-1 bg-primary text-white text-xs font-semibold rounded-full capitalize">
                        {image.category}
                      </span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
            onClick={closeLightbox}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="relative max-w-4xl max-h-full bg-white rounded-2xl overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={closeLightbox}
                className="absolute top-4 right-4 z-10 w-10 h-10 bg-black/50 text-white rounded-full flex items-center justify-center hover:bg-black/70 transition-colors"
              >
                <X className="w-6 h-6" />
              </button>

              {/* Navigation Buttons */}
              <button
                onClick={() => navigateImage(-1)}
                className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-black/50 text-white rounded-full flex items-center justify-center hover:bg-black/70 transition-colors"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>

              <button
                onClick={() => navigateImage(1)}
                className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-black/50 text-white rounded-full flex items-center justify-center hover:bg-black/70 transition-colors"
              >
                <ChevronRight className="w-6 h-6" />
              </button>

              <div className="grid md:grid-cols-2">
                {/* Image */}
                <div className="aspect-square bg-grey-200 relative overflow-hidden">
                  <div className="absolute inset-0 bg-primary/10 flex items-center justify-center">
                    <Sun className="w-24 h-24 text-primary/50" />
                  </div>
                </div>

                {/* Details */}
                <div className="p-8">
                  <div className="mb-4">
                    <span className="px-3 py-1 bg-primary text-white text-sm font-semibold rounded-full capitalize mb-4 inline-block">
                      {selectedImage.category}
                    </span>
                    <h2 className="text-2xl font-bold text-grey-900 mb-2">{selectedImage.title}</h2>
                    <p className="text-grey-600 mb-4">{selectedImage.description}</p>
                  </div>

                  <div className="space-y-3 mb-6">
                    <div className="flex items-center gap-3">
                      <MapPin className="w-5 h-5 text-primary" />
                      <span className="text-grey-700">{selectedImage.location}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Zap className="w-5 h-5 text-primary" />
                      <span className="text-grey-700">Capacity: {selectedImage.capacity}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Calendar className="w-5 h-5 text-primary" />
                      <span className="text-grey-700">Completed: {new Date(selectedImage.completionDate + '-01').toLocaleDateString('en-US', { year: 'numeric', month: 'long' })}</span>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {selectedImage.tags.map((tag, idx) => (
                      <span key={idx} className="px-3 py-1 bg-grey-100 text-grey-700 text-sm rounded-full">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}