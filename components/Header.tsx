import React, { useState } from 'react';
import { Menu, X, User, Globe } from 'lucide-react';

export const Header: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50 h-20">
      <div className="container mx-auto px-4 h-full flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2 cursor-pointer">
          <div className="w-10 h-10 bg-primary rounded-tr-xl rounded-bl-xl flex items-center justify-center">
            <span className="text-white font-bold text-xl">L</span>
          </div>
          <div className="flex flex-col">
            <span className="text-primary font-bold text-lg leading-tight tracking-wide">LAGUNA</span>
            <span className="text-gray-400 text-xs font-medium tracking-[0.2em] uppercase">Paradise Resort</span>
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          <a href="#" className="text-gray-600 hover:text-primary font-medium text-sm transition-colors">RESORT</a>
          <a href="#" className="text-gray-600 hover:text-primary font-medium text-sm transition-colors">ACOMMODAÇÕES</a>
          <a href="#" className="text-gray-600 hover:text-primary font-medium text-sm transition-colors">EXPERIÊNCIAS</a>
          <a href="#" className="text-gray-600 hover:text-primary font-medium text-sm transition-colors">OFERTAS</a>
        </nav>

        {/* Desktop Right Actions */}
        <div className="hidden md:flex items-center gap-6">
          <button className="flex items-center gap-1 text-gray-500 hover:text-primary transition-colors text-sm font-medium">
            <Globe size={18} />
            <span>PT</span>
          </button>
          <button className="flex items-center gap-2 text-primary font-semibold hover:bg-gray-50 px-4 py-2 rounded-full transition-colors">
            <User size={20} />
            <span>LOGIN</span>
          </button>
          <button className="bg-primary hover:bg-[#008c96] text-white font-bold text-sm px-6 py-3 rounded-full shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-0.5">
            RESERVAR AGORA
          </button>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-gray-600 p-2"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="absolute top-20 left-0 w-full bg-white shadow-xl border-t border-gray-100 p-6 flex flex-col gap-4 md:hidden animate-fade-in-down">
          <a href="#" className="text-dark font-semibold text-lg py-2 border-b border-gray-100">O Resort</a>
          <a href="#" className="text-dark font-semibold text-lg py-2 border-b border-gray-100">Acomodações</a>
          <a href="#" className="text-dark font-semibold text-lg py-2 border-b border-gray-100">Gastronomia</a>
          <a href="#" className="text-dark font-semibold text-lg py-2 border-b border-gray-100">Ofertas</a>
          
          <div className="mt-4 flex flex-col gap-3">
            <button className="w-full border border-primary text-primary font-bold py-3 rounded-xl uppercase">
              Área do Cliente
            </button>
            <button className="w-full bg-primary text-white font-bold py-3 rounded-xl shadow-md uppercase">
              Faça sua Reserva
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
