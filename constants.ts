import { Room } from './types';

export const RESORT_DATA: Room[] = [
  {
    id: '1',
    name: 'Suíte Master Vista Mar',
    description: 'Experiência exclusiva com vista panorâmica para o oceano. Ideal para casais em lua de mel.',
    maxGuests: 3,
    basePrice: 1850.00,
    promoPrice: 1490.00,
    size: '45m²',
    image: 'https://images.unsplash.com/photo-1571896349842-68c691f186f6?q=80&w=2000&auto=format&fit=crop',
    amenities: [
      { icon: 'wifi', label: 'Wi-Fi High Speed' },
      { icon: 'wind', label: 'Ar Condicionado' },
      { icon: 'coffee', label: 'Cafeteira Nespresso' },
      { icon: 'tv', label: 'Smart TV 55"' }
    ]
  },
  {
    id: '2',
    name: 'Apartamento Standard Jardim',
    description: 'Conforto e tranquilidade cercado pela natureza exuberante do nosso jardim tropical.',
    maxGuests: 4,
    basePrice: 1200.00,
    promoPrice: 890.00,
    size: '32m²',
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=2000&auto=format&fit=crop',
    amenities: [
      { icon: 'wifi', label: 'Wi-Fi' },
      { icon: 'wind', label: 'Ar Condicionado' },
      { icon: 'anchor', label: 'Rede na Varanda' }
    ]
  },
  {
    id: '3',
    name: 'Bungalow Piscina Privativa',
    description: 'Privacidade total com sua própria piscina e deck. O máximo de luxo para sua família.',
    maxGuests: 5,
    basePrice: 2800.00,
    promoPrice: 2250.00,
    size: '60m²',
    image: 'https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?q=80&w=2000&auto=format&fit=crop',
    amenities: [
      { icon: 'wifi', label: 'Wi-Fi' },
      { icon: 'waves', label: 'Piscina Privada' },
      { icon: 'utensils', label: 'Room Service 24h' },
      { icon: 'bath', label: 'Banheira Hidro' }
    ]
  },
  {
    id: '4',
    name: 'Suíte Family Premium',
    description: 'Espaço amplo projetado para famílias grandes, próximo ao kids club e piscinas principais.',
    maxGuests: 6,
    basePrice: 1600.00,
    promoPrice: 1290.00,
    size: '50m²',
    image: 'https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?q=80&w=2000&auto=format&fit=crop',
    amenities: [
      { icon: 'wifi', label: 'Wi-Fi' },
      { icon: 'users', label: 'Espaço Kids' },
      { icon: 'wind', label: 'Ar Central' },
      { icon: 'coffee', label: 'Minibar Incluso' }
    ]
  }
];

export const INITIAL_BOOKING_STATE = {
  checkIn: new Date().toISOString().split('T')[0],
  checkOut: new Date(Date.now() + 86400000 * 3).toISOString().split('T')[0], // 3 days later
  adults: 2,
  children: 0,
  destination: 'Japaratinga Lounge'
};