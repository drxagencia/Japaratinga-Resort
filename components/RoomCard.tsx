import React from 'react';
import { Room } from '../types';
import * as Icons from 'lucide-react';

interface RoomCardProps {
  room: Room;
  onSelect: (room: Room) => void;
}

export const RoomCard: React.FC<RoomCardProps> = ({ room, onSelect }) => {
  // Dynamically render Lucide icons based on string name
  const renderIcon = (iconName: string) => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const IconComponent = (Icons as any)[iconName.charAt(0).toUpperCase() + iconName.slice(1)];
    return IconComponent ? <IconComponent size={16} /> : <Icons.Star size={16} />;
  };

  const installments = Math.floor(room.promoPrice / 10);

  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden flex flex-col md:flex-row hover:shadow-2xl transition-all duration-300 border border-gray-100 group h-full">
      {/* Image Section */}
      <div className="w-full md:w-5/12 lg:w-4/12 relative overflow-hidden">
        <img 
          src={room.image} 
          alt={room.name} 
          className="w-full h-64 md:h-full object-cover transform group-hover:scale-105 transition-transform duration-700" 
        />
        <div className="absolute top-4 left-4 bg-secondary text-dark text-xs font-bold px-3 py-1 rounded-full shadow-md uppercase">
          Oferta Exclusiva
        </div>
      </div>

      {/* Content Section */}
      <div className="flex-1 p-6 flex flex-col justify-between">
        <div>
          <div className="flex justify-between items-start mb-2">
            <h3 className="text-xl font-bold text-dark group-hover:text-primary transition-colors">{room.name}</h3>
          </div>
          <p className="text-gray-500 text-sm mb-4 leading-relaxed line-clamp-2">
            {room.description}
          </p>

          {/* Amenities Grid */}
          <div className="flex flex-wrap gap-3 mb-6">
            {room.amenities.map((amenity, idx) => (
              <div key={idx} className="flex items-center gap-1.5 text-gray-400 text-xs font-medium bg-gray-50 px-2 py-1.5 rounded-md">
                <span className="text-primary">{renderIcon(amenity.icon)}</span>
                {amenity.label}
              </div>
            ))}
            <div className="flex items-center gap-1.5 text-gray-400 text-xs font-medium bg-gray-50 px-2 py-1.5 rounded-md">
                <Icons.Maximize2 size={14} className="text-primary" />
                {room.size}
            </div>
          </div>
        </div>

        {/* Pricing & CTA */}
        <div className="flex flex-col sm:flex-row items-end sm:items-center justify-between border-t border-gray-100 pt-4 gap-4">
          <div className="flex flex-col items-start">
            <span className="text-gray-400 text-xs line-through">De R$ {room.basePrice.toLocaleString('pt-BR')}</span>
            <div className="flex items-baseline gap-1">
              <span className="text-gray-500 text-sm font-medium">Por</span>
              <span className="text-3xl font-bold text-dark">R$ {room.promoPrice.toLocaleString('pt-BR')}</span>
            </div>
            <span className="text-primary text-xs font-bold mt-1">
              10x de R$ {installments.toLocaleString('pt-BR')} sem juros
            </span>
          </div>

          <button 
            onClick={() => onSelect(room)}
            className="w-full sm:w-auto bg-primary hover:bg-[#008c96] text-white font-bold py-3 px-8 rounded-xl shadow-lg hover:shadow-primary/30 transition-all uppercase tracking-wide"
          >
            Reservar
          </button>
        </div>
      </div>
    </div>
  );
};
