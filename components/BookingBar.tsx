import React, { useState } from 'react';
import { Search, Calendar, Users, ChevronDown, Minus, Plus } from 'lucide-react';
import { BookingState } from '../types';
import { motion, AnimatePresence } from 'framer-motion';

interface BookingBarProps {
  bookingState: BookingState;
  setBookingState: React.Dispatch<React.SetStateAction<BookingState>>;
  onSearch: () => void;
}

export const BookingBar: React.FC<BookingBarProps> = ({ bookingState, setBookingState, onSearch }) => {
  const [openDropdown, setOpenDropdown] = useState<'none' | 'dates' | 'guests'>('none');

  const formatDateDisplay = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('pt-BR', { day: '2-digit', month: 'short' }).replace('.', '');
  };

  const handleGuestChange = (type: 'adults' | 'children', delta: number) => {
    setBookingState(prev => {
      const newValue = prev[type] + delta;
      if (newValue < 0) return prev;
      return { ...prev, [type]: newValue };
    });
  };

  return (
    <motion.div 
      initial={{ y: 50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.8, duration: 0.8, type: "spring" }}
      className="relative w-full max-w-6xl mx-auto -mt-16 z-40 px-4"
    >
      <div className="bg-white/90 backdrop-blur-lg rounded-3xl shadow-2xl p-4 lg:p-2 flex flex-col lg:flex-row gap-4 items-center border border-white/50 ring-1 ring-black/5">
        
        {/* Destination */}
        <div className="flex-1 w-full lg:w-auto p-4 lg:border-r border-gray-200 relative group cursor-pointer hover:bg-white/50 rounded-2xl transition-colors">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                <Search className="w-5 h-5" />
            </div>
            <div className="flex flex-col">
              <span className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">Destino</span>
              <span className="text-dark font-bold text-sm truncate">Japaratinga Lounge, AL</span>
            </div>
          </div>
        </div>

        {/* Date Picker */}
        <div 
          className="flex-1 w-full lg:w-auto p-4 lg:border-r border-gray-200 relative cursor-pointer hover:bg-white/50 rounded-2xl transition-colors"
          onClick={() => setOpenDropdown(openDropdown === 'dates' ? 'none' : 'dates')}
        >
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                <Calendar className="w-5 h-5" />
            </div>
            <div className="flex flex-col">
              <span className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">Check-in / Check-out</span>
              <span className="text-dark font-bold text-sm">
                {formatDateDisplay(bookingState.checkIn)} - {formatDateDisplay(bookingState.checkOut)}
              </span>
            </div>
          </div>

          <AnimatePresence>
            {openDropdown === 'dates' && (
              <motion.div 
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                className="absolute top-full left-0 mt-6 w-full lg:w-[400px] bg-white rounded-3xl shadow-2xl p-6 z-50 border border-gray-100"
              >
                <div className="flex justify-between items-center mb-4">
                  <span className="font-bold text-dark">Selecione as datas</span>
                  <span className="text-[10px] text-primary font-bold uppercase bg-primary/10 px-3 py-1 rounded-full">Disponível</span>
                </div>
                <div className="grid grid-cols-7 gap-2 text-center text-sm mb-4">
                   {['D','S','T','Q','Q','S','S'].map(d => <span key={d} className="text-gray-300 font-bold text-xs">{d}</span>)}
                   {Array.from({length: 31}).map((_, i) => (
                     <div 
                      key={i} 
                      className={`w-8 h-8 flex items-center justify-center rounded-full cursor-pointer hover:scale-110 transition-transform ${i+1 === 15 || i+1 === 18 ? 'bg-primary text-white font-bold shadow-lg shadow-primary/30' : 'text-gray-500 hover:bg-gray-100'} ${(i+1 > 15 && i+1 < 18) ? 'bg-primary/5 text-primary' : ''}`}
                      onClick={(e) => { e.stopPropagation(); setOpenDropdown('none'); }}
                     >
                       {i + 1}
                     </div>
                   ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Guests */}
        <div 
          className="flex-1 w-full lg:w-auto p-4 relative cursor-pointer hover:bg-white/50 rounded-2xl transition-colors"
          onClick={() => setOpenDropdown(openDropdown === 'guests' ? 'none' : 'guests')}
        >
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                <Users className="w-5 h-5" />
            </div>
            <div className="flex flex-col">
              <span className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">Hóspedes</span>
              <span className="text-dark font-bold text-sm">
                {bookingState.adults} Adultos, {bookingState.children} Crianças
              </span>
            </div>
            <ChevronDown className="w-4 h-4 text-gray-300 ml-auto lg:hidden" />
          </div>

          <AnimatePresence>
           {openDropdown === 'guests' && (
            <motion.div 
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.95 }}
              className="absolute top-full left-0 lg:left-auto lg:right-0 mt-6 w-full lg:w-[320px] bg-white rounded-3xl shadow-2xl p-6 z-50 border border-gray-100"
            >
              <div className="flex flex-col gap-6">
                {['adults', 'children'].map((type) => (
                  <div key={type} className="flex justify-between items-center">
                    <div>
                      <span className="font-bold text-dark block capitalize">{type === 'adults' ? 'Adultos' : 'Crianças'}</span>
                      {type === 'children' && <span className="text-xs text-gray-400">Até 12 anos</span>}
                    </div>
                    <div className="flex items-center gap-4">
                      <button 
                        onClick={(e) => { e.stopPropagation(); handleGuestChange(type as any, -1); }} 
                        className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center text-gray-500 hover:border-primary hover:text-primary transition-colors"
                      >
                        <Minus size={14} />
                      </button>
                      <span className="w-4 text-center font-bold text-lg">{(bookingState as any)[type]}</span>
                      <button 
                        onClick={(e) => { e.stopPropagation(); handleGuestChange(type as any, 1); }} 
                        className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center text-gray-500 hover:border-primary hover:text-primary transition-colors"
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                  </div>
                ))}
                <button 
                  className="w-full mt-2 bg-dark text-white font-bold py-3 rounded-xl text-sm hover:bg-black transition-colors"
                  onClick={(e) => { e.stopPropagation(); setOpenDropdown('none'); }}
                >
                  CONFIRMAR
                </button>
              </div>
            </motion.div>
          )}
          </AnimatePresence>
        </div>

        {/* Search Button */}
        <div className="w-full lg:w-auto p-1">
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onSearch}
            className="w-full lg:w-auto bg-secondary hover:bg-amber-400 text-dark font-extrabold text-base px-10 py-5 rounded-2xl shadow-xl hover:shadow-amber-400/30 transition-all flex items-center justify-center gap-3"
          >
            <Search size={20} className="stroke-[3px]" />
            BUSCAR
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};