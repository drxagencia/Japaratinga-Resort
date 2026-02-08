import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { BookingBar } from './components/BookingBar';
import { RoomCard } from './components/RoomCard';
import { CheckoutModal } from './components/CheckoutModal';
import { RESORT_DATA, INITIAL_BOOKING_STATE } from './constants';
import { BookingState, Room } from './types';
import { Star, MapPin, Instagram, Facebook, Phone } from 'lucide-react';

const App: React.FC = () => {
  const [bookingState, setBookingState] = useState<BookingState>(INITIAL_BOOKING_STATE);
  const [rooms, setRooms] = useState<Room[]>([]);
  const [selectedRoom, setSelectedRoom] = useState<Room | null>(null);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isSearching, setIsSearching] = useState(false);

  // Initialize data
  useEffect(() => {
    setRooms(RESORT_DATA);
  }, []);

  const handleSearch = () => {
    setIsSearching(true);
    // Simulate API fetch delay
    setTimeout(() => {
      setIsSearching(false);
      // Scroll to results
      document.getElementById('rooms-section')?.scrollIntoView({ behavior: 'smooth' });
    }, 600);
  };

  const handleSelectRoom = (room: Room) => {
    setSelectedRoom(room);
    setIsCheckoutOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col font-sans">
      <Header />

      <main className="flex-grow">
        {/* Hero Section */}
        <div className="relative h-[550px] md:h-[650px] w-full bg-dark overflow-hidden">
          {/* Background Image with Overlay */}
          <div className="absolute inset-0">
            <img 
              src="https://images.unsplash.com/photo-1610641818989-c2051b5e2cfd?q=80&w=2670&auto=format&fit=crop" 
              alt="Resort Aerial View" 
              className="w-full h-full object-cover opacity-90"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/60"></div>
          </div>

          {/* Hero Content */}
          <div className="absolute inset-0 flex flex-col justify-center items-center text-center text-white px-4 pb-20">
            <div className="flex items-center gap-2 mb-4 animate-fade-in-up">
              <div className="flex gap-1 text-secondary">
                {[1,2,3,4,5].map(i => <Star key={i} size={16} fill="#FDB913" />)}
              </div>
              <span className="font-semibold tracking-widest text-sm uppercase">O Melhor All Inclusive</span>
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold mb-6 tracking-tight drop-shadow-lg leading-tight animate-fade-in-up delay-100">
              Viva o Paraíso <br /> <span className="text-primary bg-white/10 px-4 rounded-xl backdrop-blur-sm">Tropical</span>
            </h1>
            <p className="text-lg md:text-xl font-medium max-w-2xl opacity-90 mb-8 animate-fade-in-up delay-200">
              Desconecte-se do mundo e reconecte-se com a natureza no resort mais exclusivo do litoral norte.
            </p>
          </div>
        </div>

        {/* Floating Booking Bar */}
        <BookingBar 
          bookingState={bookingState}
          setBookingState={setBookingState}
          onSearch={handleSearch}
        />

        {/* Rooms Section */}
        <section id="rooms-section" className="py-20 px-4 container mx-auto max-w-7xl">
          <div className="text-center mb-16">
            <h2 className="text-primary font-bold tracking-widest text-sm uppercase mb-2">Acomodações</h2>
            <h3 className="text-3xl md:text-4xl font-extrabold text-dark">Escolha seu Refúgio</h3>
            <div className="w-20 h-1.5 bg-secondary mx-auto mt-4 rounded-full"></div>
          </div>

          <div className={`grid grid-cols-1 lg:grid-cols-2 gap-8 ${isSearching ? 'opacity-50 pointer-events-none' : 'opacity-100'} transition-opacity duration-300`}>
            {rooms.map(room => (
              <RoomCard 
                key={room.id} 
                room={room} 
                onSelect={handleSelectRoom} 
              />
            ))}
          </div>
        </section>

        {/* Features / Highlights Section */}
        <section className="bg-white py-20 border-t border-gray-100">
          <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
            <div className="flex flex-col items-center group">
              <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-colors duration-300 text-primary">
                <MapPin size={32} />
              </div>
              <h4 className="text-xl font-bold text-dark mb-2">Localização Privilegiada</h4>
              <p className="text-gray-500 leading-relaxed">Pé na areia em uma das praias mais bonitas do Brasil, cercado por corais naturais.</p>
            </div>
            <div className="flex flex-col items-center group">
              <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-colors duration-300 text-primary">
                <Star size={32} />
              </div>
              <h4 className="text-xl font-bold text-dark mb-2">All Inclusive Premium</h4>
              <p className="text-gray-500 leading-relaxed">Gastronomia internacional e bebidas premium incluídas 24 horas por dia.</p>
            </div>
            <div className="flex flex-col items-center group">
              <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-colors duration-300 text-primary">
                <div className="font-bold text-2xl">24h</div>
              </div>
              <h4 className="text-xl font-bold text-dark mb-2">Atendimento Concierge</h4>
              <p className="text-gray-500 leading-relaxed">Equipe dedicada para tornar cada momento da sua estadia inesquecível.</p>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-dark text-white pt-16 pb-8">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div className="col-span-1 md:col-span-1">
              <div className="flex items-center gap-2 mb-6">
                 <div className="w-8 h-8 bg-primary rounded-tr-lg rounded-bl-lg flex items-center justify-center">
                    <span className="text-white font-bold text-lg">L</span>
                 </div>
                 <span className="font-bold text-xl tracking-wide">LAGUNA</span>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed mb-6">
                O destino perfeito para quem busca luxo, conforto e natureza em harmonia.
              </p>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors">
                  <Instagram size={18} />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors">
                  <Facebook size={18} />
                </a>
              </div>
            </div>
            
            <div>
              <h5 className="font-bold text-lg mb-6 text-primary">Links Rápidos</h5>
              <ul className="space-y-3 text-gray-400 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">Sobre Nós</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Acomodações</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Gastronomia</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Sustentabilidade</a></li>
              </ul>
            </div>

            <div>
              <h5 className="font-bold text-lg mb-6 text-primary">Contato</h5>
              <ul className="space-y-3 text-gray-400 text-sm">
                <li className="flex items-center gap-2">
                  <Phone size={16} />
                  <span>+55 (82) 9999-9999</span>
                </li>
                <li>reservas@lagunaparadise.com.br</li>
                <li>Rodovia AL-101 Norte, Km 120</li>
                <li>Japaratinga - AL</li>
              </ul>
            </div>

            <div>
              <h5 className="font-bold text-lg mb-6 text-primary">Newsletter</h5>
              <p className="text-gray-400 text-sm mb-4">Receba ofertas exclusivas.</p>
              <div className="flex">
                <input type="email" placeholder="Seu e-mail" className="bg-white/10 border-none rounded-l-lg px-4 py-2 text-sm w-full focus:ring-1 focus:ring-primary outline-none" />
                <button className="bg-primary px-4 rounded-r-lg font-bold hover:bg-[#008c96] transition-colors">OK</button>
              </div>
            </div>
          </div>
          
          <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-500 text-xs">© 2024 Laguna Paradise Resort. Todos os direitos reservados.</p>
            <div className="flex gap-6 text-gray-500 text-xs">
              <a href="#" className="hover:text-white">Política de Privacidade</a>
              <a href="#" className="hover:text-white">Termos de Uso</a>
            </div>
          </div>
        </div>
      </footer>

      {/* Logic Components */}
      <CheckoutModal 
        isOpen={isCheckoutOpen} 
        onClose={() => setIsCheckoutOpen(false)} 
        room={selectedRoom} 
        bookingDetails={bookingState}
      />
    </div>
  );
};

export default App;
