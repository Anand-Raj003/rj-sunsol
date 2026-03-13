import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, ChevronDown, ArrowRight, Sun, Zap, Shield, Settings, Search, ShoppingCart } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import { cn } from '../lib/utils';
import RightDrawer from './RightDrawer';

const navItems = [
  { name: 'Home', id: 'hero' },
  { name: 'About', href: '/about' },
  { name: 'Services', href: '/services' },
  { name: 'Products', href: '/products' },
  { name: 'Projects', href: '/projects' },
  { name: 'Gallery', href: '/gallery' },
  { name: 'Blogs', href: '/blogs' },
  { name: 'Contact', href: '/contact' },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeMega, setActiveMega] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  const handleMouseEnter = (name: string | null) => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setActiveMega(name);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setActiveMega(null);
    }, 300);
  };

  const scrollToSection = (id?: string) => {
    if (!id) return;
    
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        const element = document.getElementById(id);
        if (element) {
          const offset = 80;
          const elementPosition = element.getBoundingClientRect().top + window.scrollY;
          window.scrollTo({ top: elementPosition - offset, behavior: 'smooth' });
        }
      }, 150); // Slightly increased timeout to ensure Home page renders
    } else {
      const element = document.getElementById(id);
      if (element) {
        const offset = 80;
        const elementPosition = element.getBoundingClientRect().top + window.scrollY;
        window.scrollTo({ top: elementPosition - offset, behavior: 'smooth' });
      }
    }
    setMobileMenuOpen(false);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      console.log('Searching for:', searchQuery);
      setIsSearchOpen(false);
      setSearchQuery('');
    }
  };

  return (
    <>
      <header
        style={{ height: 'var(--header-height)' }}
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-500 backdrop-blur-md",
          isScrolled
            ? "bg-white/95 shadow-2xl shadow-primary/5 border-b border-grey-100/50"
            : "bg-white/90"
        )}
      >
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <div className="flex justify-between items-center">
            {/* Logo */}
            <div
              className="flex items-center gap-3 cursor-pointer group"
              onClick={() => {
                if (location.pathname !== '/') {
                  navigate('/');
                }
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            >
              <motion.div
                animate={{
                  scale: isScrolled ? 1.05 : 1,
                  opacity: isScrolled ? 1 : 0.9
                }}
                transition={{ duration: 0.4, ease: "easeInOut" }}
                className="h-12 md:h-16 flex items-center origin-left relative"
              >
                {/* Logo Glow Effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-secondary/20 rounded-lg blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 scale-110"></div>

                {/* Logo Container with Enhanced Styling */}
                <div className="relative bg-white shadow-lg shadow-primary/10 rounded-lg p-3 border border-grey-200/50 group-hover:shadow-xl group-hover:shadow-primary/20 transition-all duration-300">
                  <img
                    src="/logo.png"
                    alt="RJ Sunsol"
                    className="h-full w-auto max-w-[140px] md:max-w-[180px] object-contain filter drop-shadow-lg group-hover:drop-shadow-xl transition-all duration-300"
                    referrerPolicy="no-referrer"
                  />

                  {/* Logo Shine Effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12 translate-x-[-100%] group-hover:translate-x-[200%] transition-transform duration-1000 ease-out"></div>
                </div>

                {/* Brand Text */}
                <div className="hidden md:flex flex-col ml-3">
                  <motion.span
                    animate={{
                      opacity: isScrolled ? 1 : 0.8,
                      y: isScrolled ? 0 : 2
                    }}
                    transition={{ duration: 0.3 }}
                    className="text-xl font-bold bg-gradient-to-r from-primary to-primary-dark bg-clip-text text-transparent"
                  >
                    RJ Sunsol
                  </motion.span>
                  <motion.span
                    animate={{
                      opacity: isScrolled ? 0.7 : 0.5,
                      y: isScrolled ? 0 : 1
                    }}
                    transition={{ duration: 0.3, delay: 0.1 }}
                    className="text-xs text-grey-600 font-medium tracking-wide uppercase"
                  >
                    Solar Energy Solutions
                  </motion.span>
                </div>
              </motion.div>
            </div>

            {/* Desktop Nav */}
            <nav className="hidden xl:flex items-center gap-2 h-full" aria-label="Main Navigation">
              {navItems.map((item) => (
                <motion.button
                  key={item.name}
                  whileHover={{
                    scale: 1.05,
                    y: -2
                  }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => {
                    if (item.href) {
                      navigate(item.href);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    } else {
                      scrollToSection(item.id);
                    }
                  }}
                  className="relative flex items-center gap-1 font-semibold text-[15px] transition-all duration-300 py-3 px-4 text-grey-700 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-xl hover:bg-primary/5 group"
                >
                  {item.name}

                  {/* Hover underline effect */}
                  <motion.div
                    className="absolute bottom-1 left-1/2 w-0 h-0.5 bg-gradient-to-r from-primary to-primary-dark rounded-full"
                    whileHover={{ width: '80%', x: '-40%' }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                  />
                </motion.button>
              ))}
            </nav>

            {/* Actions */}
            <div className="hidden lg:flex items-center gap-3">
              <motion.button
                whileHover={{
                  scale: 1.05,
                  boxShadow: "0 10px 25px -5px rgba(0, 71, 171, 0.4)"
                }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center gap-2 bg-gradient-to-r from-primary to-primary-dark text-white px-6 py-3 rounded-full font-bold text-sm transition-all duration-300 shadow-lg shadow-primary/30 hover:shadow-xl hover:shadow-primary/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-primary border border-primary/20"
              >
                <ArrowRight className="w-4 h-4 rotate-[-45deg] group-hover:rotate-0 transition-transform duration-300" />
                DMS
              </motion.button>

              <motion.button
                whileHover={{
                  scale: 1.1,
                  rotate: 5
                }}
                whileTap={{ scale: 0.9 }}
                className="p-3 bg-gradient-to-br from-primary/10 to-secondary/10 text-primary rounded-full hover:from-primary hover:to-primary-dark hover:text-white transition-all duration-300 shadow-md hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-primary border border-primary/20 backdrop-blur-sm"
                aria-label="Shopping Cart"
                onClick={() => navigate('/cart')}
              >
                <ShoppingCart className="w-5 h-5" />
              </motion.button>
              <div className="relative flex items-center">
                <AnimatePresence>
                  {isSearchOpen && (
                    <motion.form
                      initial={{ width: 0, opacity: 0 }}
                      animate={{ width: 220, opacity: 1 }}
                      exit={{ width: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                      onSubmit={handleSearchSubmit}
                      className="absolute right-full mr-2 overflow-hidden"
                    >
                      <input
                        type="text"
                        placeholder="Search..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        aria-label="Search"
                        className="w-full px-4 py-2 rounded-full border border-slate-200 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary text-sm bg-white shadow-sm"
                        autoFocus
                      />
                    </motion.form>
                  )}
                </AnimatePresence>
                <button 
                  onClick={() => setIsSearchOpen(!isSearchOpen)}
                  aria-expanded={isSearchOpen}
                  aria-label={isSearchOpen ? "Close search" : "Open search"}
                  className="p-2.5 bg-primary/10 text-primary rounded-full hover:bg-primary hover:text-white transition-all z-10 relative focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-primary"
                >
                  {isSearchOpen ? <X className="w-5 h-5" /> : <Search className="w-5 h-5" />}
                </button>
              </div>
              <motion.button
                whileHover={{
                  scale: 1.1,
                  rotate: 180
                }}
                whileTap={{ scale: 0.9 }}
                className="lg:hidden p-3 bg-gradient-to-br from-primary/10 to-secondary/10 text-primary rounded-full hover:from-primary hover:to-primary-dark hover:text-white transition-all duration-300 shadow-md hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-primary border border-primary/20 backdrop-blur-sm"
                onClick={() => setIsDrawerOpen(true)}
                aria-expanded={isDrawerOpen}
                aria-haspopup="dialog"
                aria-label="Open side menu"
              >
                <Menu className="w-5 h-5" />
              </motion.button>
            </div>

            {/* Mobile Toggle */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="lg:hidden p-3 bg-gradient-to-br from-primary/10 to-secondary/10 text-primary rounded-full hover:from-primary hover:to-primary-dark hover:text-white transition-all duration-300 shadow-md hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-primary border border-primary/20 backdrop-blur-sm"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-menu"
              aria-label="Toggle mobile menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </motion.button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              id="mobile-menu"
              role="navigation"
              aria-label="Mobile Navigation"
              initial={{ opacity: 0, height: 0, y: -20 }}
              animate={{ opacity: 1, height: 'auto', y: 0 }}
              exit={{ opacity: 0, height: 0, y: -20 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="lg:hidden bg-white/95 backdrop-blur-md border-t border-grey-200/50 shadow-xl overflow-hidden"
            >
              <div className="px-6 py-8 space-y-2">
                {navItems.map((item, index) => (
                  <motion.button
                    key={item.name}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                    onClick={() => {
                      if (item.href) {
                        navigate(item.href);
                        setMobileMenuOpen(false);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      } else {
                        scrollToSection(item.id);
                      }
                    }}
                    className="block w-full text-left font-semibold text-grey-800 py-4 px-4 rounded-xl hover:bg-primary/5 hover:text-primary transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary border border-transparent hover:border-primary/20"
                  >
                    {item.name}
                  </motion.button>
                ))}

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: navItems.length * 0.1 }}
                  className="pt-4 border-t border-grey-200/50"
                >
                  <button className="w-full bg-gradient-to-r from-primary to-primary-dark text-white py-4 rounded-xl font-bold shadow-lg shadow-primary/30 hover:shadow-xl hover:shadow-primary/40 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-primary">
                    Get Quote
                  </button>
                </motion.div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
      
      <RightDrawer isOpen={isDrawerOpen} onClose={() => setIsDrawerOpen(false)} />
    </>
  );
}
