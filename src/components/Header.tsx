import React, { useState, useEffect } from 'react';
import { Menu, X, ShoppingBag } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Меню', href: '#menu' },
    { name: 'О нас', href: '#about' },
    { name: 'Контакты', href: '#contact' },
  ];

  const getStatus = () => {
    const now = new Date();
    const hours = now.getHours();
    const minutes = now.getMinutes();
    
    const openingHour = 11;
    const closingHour = 23;
    
    const totalMinutes = hours * 60 + minutes;
    const openingMinutes = openingHour * 60;
    const closingMinutes = closingHour * 60;
    
    if (totalMinutes < openingMinutes) {
      const minutesUntilOpening = openingMinutes - totalMinutes;
      if (minutesUntilOpening <= 30) {
        return { 
          text: `Откроемся через ${minutesUntilOpening} мин`, 
          color: 'bg-orange-500', 
          textColor: 'text-orange-500' 
        };
      }
      return { text: 'Откроемся в 11:00', color: 'bg-red-500', textColor: 'text-red-500' };
    }
    
    if (totalMinutes >= closingMinutes) {
      return { text: 'Откроемся в 11:00', color: 'bg-red-500', textColor: 'text-red-500' };
    }
    
    const minutesUntilClosing = closingMinutes - totalMinutes;
    if (minutesUntilClosing <= 30) {
      return { 
        text: `Закроемся через ${minutesUntilClosing} мин`, 
        color: 'bg-orange-500', 
        textColor: 'text-orange-500' 
      };
    }
    
    return { text: 'Принимаем заказы', color: 'bg-green-500', textColor: 'text-green-500' };
  };

  const status = getStatus();

  return (
    <header 
      id="main-header"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 border-b ${
        isScrolled ? 'bg-black/60 backdrop-blur-xl border-white/10 py-4' : 'bg-transparent border-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-orange-500 rounded-lg flex items-center justify-center font-bold text-xl shadow-lg shadow-orange-500/20 text-white">禅</div>
            <span className="text-2xl font-bold tracking-tight text-white uppercase italic">
              СУШИ<span className="text-orange-500">ДЗЕН</span>
            </span>
          </div>

          {/* Desktop Status */}
          <div className="hidden lg:flex items-center gap-2 px-3 py-1 bg-white/5 rounded-full border border-white/10">
            <div className={`w-2 h-2 rounded-full ${status.color} shadow-lg animate-pulse`}></div>
            <span className={`text-[10px] font-bold uppercase tracking-widest ${status.textColor}`}>
              {status.text}
            </span>
          </div>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center space-x-12">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              className="text-sm font-medium tracking-tight uppercase text-white/60 hover:text-white transition-colors duration-300"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-white"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-black/95 border-b border-white/10 overflow-hidden"
          >
            <div className="flex flex-col p-6 space-y-6">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href}
                  className="text-lg font-medium tracking-wide uppercase text-white/70"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.name}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
