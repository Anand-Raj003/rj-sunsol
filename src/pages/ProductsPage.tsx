import React from 'react';
import { motion } from 'motion/react';
import { ShoppingCart } from 'lucide-react';
import { useCart } from '../contexts/CartContext';

const products = [
  {
    id: '1',
    title: 'Solar Panel 300W',
    description: 'High-efficiency solar panel for residential use with advanced technology.',
    price: 250,
    features: ['300W output', '25-year warranty', 'High efficiency', 'Easy installation'],
  },
  {
    id: '2',
    title: 'Solar Inverter 5KW',
    description: 'Powerful inverter for solar power systems with smart grid compatibility.',
    price: 800,
    features: ['5KW capacity', 'Smart grid ready', 'MPPT technology', 'Remote monitoring'],
  },
  {
    id: '3',
    title: 'Solar Battery 10KWh',
    description: 'Energy storage solution for solar systems with long cycle life.',
    price: 1200,
    features: ['10KWh capacity', '5000 cycles', 'Lithium-ion', 'Backup power'],
  },
  {
    id: '4',
    title: 'Solar Mounting Kit',
    description: 'Complete mounting solution for rooftop solar panel installation.',
    price: 150,
    features: ['Stainless steel', 'Weather resistant', 'Adjustable angle', 'Quick install'],
  },
];

export default function ProductsPage() {
  const { addToCart } = useCart();

  const handleAddToCart = (product: typeof products[0]) => {
    addToCart({
      id: product.id,
      name: product.title,
      price: product.price,
      image: `https://picsum.photos/seed/${product.title.replace(/\s+/g, '')}/400/400`,
      description: product.description,
    });
  };

  return (
    <main className="flex-grow pt-[calc(var(--header-height)+3rem)] pb-20 px-4">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-12">Our Solar Products</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow"
            >
              <div className="aspect-square overflow-hidden">
                <img
                  src={`https://picsum.photos/seed/${product.title.replace(/\s+/g, '')}/400/400`}
                  alt={product.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2">{product.title}</h3>
                <p className="text-gray-600 mb-4">{product.description}</p>
                <p className="text-2xl font-bold text-primary mb-4">${product.price}</p>
                <ul className="mb-4 space-y-1">
                  {product.features.map((feature, idx) => (
                    <li key={idx} className="text-sm text-gray-700 flex items-center">
                      <span className="w-2 h-2 bg-primary rounded-full mr-2"></span>
                      {feature}
                    </li>
                  ))}
                </ul>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handleAddToCart(product)}
                  className="w-full bg-primary text-white py-3 rounded-lg font-bold hover:bg-primary-dark transition-colors flex items-center justify-center gap-2"
                >
                  <ShoppingCart className="w-5 h-5" />
                  Add to Cart
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </main>
  );
}