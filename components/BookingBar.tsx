import React, { useState } from 'react';
import { Search, Calendar, Users, ChevronDown, Minus, Plus } from 'lucide-react';
import { BookingState } from '../types';

interface BookingBarProps {
  bookingState: BookingState;
  setBookingState: React.Dispatch<React.SetStateAction<BookingState>>;
  onSearch: () => void;
}

export const BookingBar: React.FC<BookingBarProps> = ({ bookingState, setBookingState, onSearch }) => {
  const [openDropdown, setOpenDropdown] = useState<'none' | 'dates' | 'guests'>('none');

  // Helper to format date nicely (e.g., "15 Out")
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
    <div className="relative w-full max-w-6xl mx-auto -mt-10 z-40 px-4">
      <div className="bg-white rounded-2xl shadow-2xl p-4 lg:p-1 flex flex-col lg:flex-row gap-4 items-center border border-gray-100/50">
        
        {/* Destination (Static for Resort) */}
        <div className="flex-1 w-full lg:w-auto p-3 lg:border-r border-gray-100 relative group cursor-pointer hover:bg-gray-50 rounded-xl transition-colors">
          <div className="flex items-center gap-3">
            <Search className="text-primary w-6 h-6" />
            <div className="flex flex-col">
              <span className="text-xs text-gray-400 font-bold uppercase tracking-wider">Destino</span>
              <span className="text-dark font-semibold text-sm truncate">Laguna Paradise, AL</span>
            </div>
          </div>
        </div>

        {/* Date Picker Trigger */}
        <div 
          className="flex-1 w-full lg:w-auto p-3 lg:border-r border-gray-100 relative cursor-pointer hover:bg-gray-50 rounded-xl transition-colors"
          onClick={() => setOpenDropdown(openDropdown === 'dates' ? 'none' : 'dates')}
        >
          <div className="flex items-center gap-3">
            <Calendar className="text-primary w-6 h-6" />
            <div className="flex flex-col">
              <span className="text-xs text-gray-400 font-bold uppercase tracking-wider">Check-in / Check-out</span>
              <span className="text-dark font-semibold text-sm">
                {formatDateDisplay(bookingState.checkIn)} - {formatDateDisplay(bookingState.checkOut)}
              </span>
            </div>
          </div>

          {/* Simple Mock Date Picker Dropdown */}
          {openDropdown === 'dates' && (
            <div className="absolute top-full left-0 mt-4 w-full lg:w-[400px] bg-white rounded-2xl shadow-2xl p-6 z-50 border border-gray-100 animate-fadeIn">
              <div className="flex justify-between items-center mb-4">
                <span className="font-bold text-dark">Selecione as datas</span>
                <span className="text-xs text-primary font-semibold uppercase bg-primary/10 px-2 py-1 rounded">Disponível</span>
              </div>
              {/* Visual Simulation of a Calendar Grid */}
              <div className="grid grid-cols-7 gap-1 text-center text-sm mb-4">
                 {['D','S','T','Q','Q','S','S'].map(d => <span key={d} className="text-gray-400 font-medium text-xs">{d}</span>)}
                 {Array.from({length: 31}).map((_, i) => (
                   <div 
                    key={i} 
                    className={`p-2 rounded-full cursor-pointer hover:bg-primary/20 ${i+1 === 15 || i+1 === 18 ? 'bg-primary text-white font-bold shadow-md' : 'text-gray-600'} ${(i+1 > 15 && i+1 < 18) ? 'bg-primary/10' : ''}`}
                    onClick={() => setOpenDropdown('none')}
                   >
                     {i + 1}
                   </div>
                 ))}
              </div>
              <p className="text-xs text-gray-500 text-center">Simulação de calendário. As datas estão fixadas para demonstração.</p>
            </div>
          )}
        </div>

        {/* Guests Trigger */}
        <div 
          className="flex-1 w-full lg:w-auto p-3 relative cursor-pointer hover:bg-gray-50 rounded-xl transition-colors"
          onClick={() => setOpenDropdown(openDropdown === 'guests' ? 'none' : 'guests')}
        >
          <div className="flex items-center gap-3">
            <Users className="text-primary w-6 h-6" />
            <div className="flex flex-col">
              <span className="text-xs text-gray-400 font-bold uppercase tracking-wider">Hóspedes</span>
              <span className="text-dark font-semibold text-sm">
                {bookingState.adults} Adultos, {bookingState.children} Crianças
              </span>
            </div>
            <ChevronDown className="w-4 h-4 text-gray-300 ml-auto lg:hidden" />
          </div>

           {/* Guest Picker Dropdown */}
           {openDropdown === 'guests' && (
            <div className="absolute top-full left-0 lg:left-auto lg:right-0 mt-4 w-full lg:w-[300px] bg-white rounded-2xl shadow-2xl p-6 z-50 border border-gray-100 animate-fadeIn">
              <div className="flex flex-col gap-4">
                <div className="flex justify-between items-center">
                  <span className="font-semibold text-dark">Adultos</span>
                  <div className="flex items-center gap-3">
                    <button 
                      onClick={(e) => { e.stopPropagation(); handleGuestChange('adults', -1); }} 
                      className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center text-gray-500 hover:border-primary hover:text-primary"
                    >
                      <Minus size={14} />
                    </button>
                    <span className="w-4 text-center font-bold">{bookingState.adults}</span>
                    <button 
                      onClick={(e) => { e.stopPropagation(); handleGuestChange('adults', 1); }} 
                      className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center text-gray-500 hover:border-primary hover:text-primary"
                    >
                      <Plus size={14} />
                    </button>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <div>
                    <span className="font-semibold text-dark block">Crianças</span>
                    <span className="text-xs text-gray-400">Até 12 anos</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <button 
                      onClick={(e) => { e.stopPropagation(); handleGuestChange('children', -1); }} 
                      className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center text-gray-500 hover:border-primary hover:text-primary"
                    >
                      <Minus size={14} />
                    </button>
                    <span className="w-4 text-center font-bold">{bookingState.children}</span>
                    <button 
                      onClick={(e) => { e.stopPropagation(); handleGuestChange('children', 1); }} 
                      className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center text-gray-500 hover:border-primary hover:text-primary"
                    >
                      <Plus size={14} />
                    </button>
                  </div>
                </div>
                <button 
                  className="w-full mt-2 bg-primary/10 text-primary font-bold py-2 rounded-lg text-sm hover:bg-primary/20"
                  onClick={(e) => { e.stopPropagation(); setOpenDropdown('none'); }}
                >
                  OK
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Search Button */}
        <div className="w-full lg:w-auto p-1">
          <button 
            onClick={onSearch}
            className="w-full lg:w-auto bg-secondary hover:bg-amber-400 text-dark font-extrabold text-base px-8 py-4 rounded-xl shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-0.5 flex items-center justify-center gap-2"
          >
            <Search size={20} className="stroke-[3px]" />
            BUSCAR
          </button>
        </div>
      </div>
    </div>
  );
};
