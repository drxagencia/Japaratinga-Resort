import React from 'react';
import { Room } from '../types';
import * as Icons from 'lucide-react';
import { motion } from 'framer-motion';

interface RoomCardProps {
  room: Room;
  onSelect: (room: Room) => void;
  index: number;
}

export const RoomCard: React.FC<RoomCardProps> = ({ room, onSelect, index }) => {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const renderIcon = (iconName: string) => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const IconComponent = (Icons as any)[iconName.charAt(0).toUpperCase() + iconName.slice(1)];
    return IconComponent ? <IconComponent size={16} /> : <Icons.Star size={16} />;
  };

  const installments = Math.floor(room.promoPrice / 10);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.7, delay: index * 0.2 }}
      className="bg-white rounded-[2rem] shadow-xl hover:shadow-2xl overflow-hidden flex flex-col md:flex-row transition-all duration-500 border border-gray-100 group h-full cursor-pointer"
      onClick={() => onSelect(room)}
    >
      {/* Image Section */}
      <div className="w-full md:w-5/12 lg:w-5/12 relative overflow-hidden">
        <motion.div 
          className="w-full h-full"
          whileHover={{ scale: 1.1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <img 
            src={room.image} 
            alt={room.name} 
            className="w-full h-72 md:h-full object-cover" 
          />
        </motion.div>
        <div className="absolute top-0 left-0 w-full h-full bg-black/10 group-hover:bg-transparent transition-colors duration-500"></div>
        <div className="absolute top-6 left-6 bg-white/90 backdrop-blur text-dark text-[10px] font-bold px-4 py-2 rounded-full shadow-lg uppercase tracking-wider">
          Oferta Exclusiva
        </div>
      </div>

      {/* Content Section */}
      <div className="flex-1 p-8 flex flex-col justify-between relative">
        {/* Subtle decorative background detail */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-[100px] -z-0 transition-all group-hover:bg-primary/10"></div>

        <div className="relative z-10">
          <div className="flex justify-between items-start mb-3">
            <h3 className="text-2xl font-bold text-dark group-hover:text-primary transition-colors duration-300 font-sans">{room.name}</h3>
          </div>
          <p className="text-gray-500 text-sm mb-6 leading-relaxed line-clamp-2">
            {room.description}
          </p>

          {/* Amenities Grid */}
          <div className="flex flex-wrap gap-3 mb-8">
            {room.amenities.map((amenity, idx) => (
              <div key={idx} className="flex items-center gap-2 text-gray-500 text-xs font-semibold bg-gray-50 border border-gray-100 px-3 py-2 rounded-lg group-hover:bg-white group-hover:shadow-sm transition-all">
                <span className="text-primary">{renderIcon(amenity.icon)}</span>
                {amenity.label}
              </div>
            ))}
            <div className="flex items-center gap-2 text-gray-500 text-xs font-semibold bg-gray-50 border border-gray-100 px-3 py-2 rounded-lg">
                <Icons.Maximize2 size={14} className="text-primary" />
                {room.size}
            </div>
          </div>
        </div>

        {/* Pricing & CTA */}
        <div className="relative z-10 flex flex-col sm:flex-row items-end sm:items-center justify-between border-t border-gray-100 pt-6 gap-6">
          <div className="flex flex-col items-start">
            <span className="text-gray-400 text-xs line-through font-medium">De R$ {room.basePrice.toLocaleString('pt-BR')}</span>
            <div className="flex items-baseline gap-2">
              <span className="text-gray-500 text-sm font-medium">Por</span>
              <span className="text-3xl font-extrabold text-dark tracking-tight">R$ {room.promoPrice.toLocaleString('pt-BR')}</span>
            </div>
            <span className="text-primary text-xs font-bold mt-1 bg-primary/10 px-2 py-1 rounded">
              10x de R$ {installments.toLocaleString('pt-BR')} sem juros
            </span>
          </div>

          <motion.button 
            whileHover={{ scale: 1.05, backgroundColor: "#008c96" }}
            whileTap={{ scale: 0.95 }}
            className="w-full sm:w-auto bg-primary text-white font-bold py-4 px-10 rounded-2xl shadow-lg hover:shadow-primary/40 transition-all uppercase tracking-wider text-sm"
          >
            Reservar
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};