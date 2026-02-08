import React, { useState, useEffect } from 'react';
import { Menu, X, User, Globe } from 'lucide-react';
import { motion, useScroll, useTransform } from 'framer-motion';

export const Header: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Detect scroll to change header styling
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.header 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled 
          ? 'bg-white/90 backdrop-blur-md shadow-md h-20' 
          : 'bg-gradient-to-b from-black/50 to-transparent h-24'
      }`}
    >
      <div className="container mx-auto px-6 h-full flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-3 cursor-pointer group">
          <motion.div 
            whileHover={{ scale: 1.1, rotate: 5 }}
            className={`w-12 h-12 rounded-tr-2xl rounded-bl-2xl flex items-center justify-center transition-colors ${scrolled ? 'bg-primary' : 'bg-white/20 backdrop-blur-sm'}`}
          >
            <span className={`font-bold text-2xl ${scrolled ? 'text-white' : 'text-white'}`}>J</span>
          </motion.div>
          <div className="flex flex-col">
            <span className={`font-bold text-xl leading-tight tracking-wide ${scrolled ? 'text-primary' : 'text-white'}`}>JAPARATINGA</span>
            <span className={`text-xs font-medium tracking-[0.3em] uppercase ${scrolled ? 'text-gray-400' : 'text-white/80'}`}>Lounge Resort</span>
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-10">
          {['RESORT', 'ACOMODAÇÕES', 'EXPERIÊNCIAS', 'OFERTAS'].map((item, i) => (
            <a 
              key={item} 
              href="#" 
              className={`font-medium text-sm transition-all hover:-translate-y-0.5 relative group ${scrolled ? 'text-gray-600 hover:text-primary' : 'text-white/90 hover:text-white'}`}
            >
              {item}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-secondary transition-all group-hover:w-full"></span>
            </a>
          ))}
        </nav>

        {/* Desktop Right Actions */}
        <div className="hidden md:flex items-center gap-6">
          <button className={`flex items-center gap-1 transition-colors text-sm font-medium ${scrolled ? 'text-gray-500 hover:text-primary' : 'text-white hover:text-secondary'}`}>
            <Globe size={18} />
            <span>PT</span>
          </button>
          
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={`bg-primary hover:bg-[#008c96] text-white font-bold text-sm px-8 py-3 rounded-full shadow-lg hover:shadow-cyan-500/30 transition-all`}
          >
            RESERVAR AGORA
          </motion.button>
        </div>

        {/* Mobile Toggle */}
        <button 
          className={`md:hidden p-2 ${scrolled ? 'text-gray-600' : 'text-white'}`}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <motion.div 
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="absolute top-full left-0 w-full bg-white/95 backdrop-blur-xl shadow-xl border-t border-gray-100 p-6 flex flex-col gap-4 md:hidden"
        >
          {['O Resort', 'Acomodações', 'Gastronomia', 'Ofertas'].map((item) => (
             <a key={item} href="#" className="text-dark font-semibold text-lg py-3 border-b border-gray-100">{item}</a>
          ))}
          
          <div className="mt-4 flex flex-col gap-3">
            <button className="w-full bg-primary text-white font-bold py-4 rounded-xl shadow-md uppercase">
              Faça sua Reserva
            </button>
          </div>
        </motion.div>
      )}
    </motion.header>
  );
};