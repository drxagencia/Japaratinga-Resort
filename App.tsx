import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { BookingBar } from './components/BookingBar';
import { RoomCard } from './components/RoomCard';
import { CheckoutModal } from './components/CheckoutModal';
import { RESORT_DATA, INITIAL_BOOKING_STATE } from './constants';
import { BookingState, Room } from './types';
import { Star, MapPin, Instagram, Facebook, Phone, ArrowRight } from 'lucide-react';
import { motion, useScroll, useTransform } from 'framer-motion';

const App: React.FC = () => {
  const [bookingState, setBookingState] = useState<BookingState>(INITIAL_BOOKING_STATE);
  const [rooms, setRooms] = useState<Room[]>([]);
  const [selectedRoom, setSelectedRoom] = useState<Room | null>(null);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isSearching, setIsSearching] = useState(false);

  // Parallax Logic
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const opacityHero = useTransform(scrollY, [0, 400], [1, 0]);

  useEffect(() => {
    setRooms(RESORT_DATA);
  }, []);

  const handleSearch = () => {
    setIsSearching(true);
    setTimeout(() => {
      setIsSearching(false);
      document.getElementById('rooms-section')?.scrollIntoView({ behavior: 'smooth' });
    }, 600);
  };

  const handleSelectRoom = (room: Room) => {
    setSelectedRoom(room);
    setIsCheckoutOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col font-sans selection:bg-primary/30 selection:text-dark">
      <Header />

      <main className="flex-grow">
        {/* Cinematic Hero Section */}
        <div className="relative h-[100vh] w-full bg-dark overflow-hidden flex items-center justify-center">
          
          {/* Parallax Background with Ken Burns Effect */}
          <motion.div 
            style={{ y: y1 }}
            className="absolute inset-0 z-0"
          >
            <motion.img 
              initial={{ scale: 1.1 }}
              animate={{ scale: 1.25 }}
              transition={{ duration: 20, ease: "linear", repeat: Infinity, repeatType: "mirror" }}
              src="https://images.unsplash.com/photo-1610641818989-c2051b5e2cfd?q=80&w=2670&auto=format&fit=crop" 
              alt="Resort Aerial View" 
              className="w-full h-full object-cover opacity-80"
            />
            {/* Sophisticated Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/20 to-black/80"></div>
          </motion.div>

          {/* Hero Content */}
          <motion.div 
            style={{ opacity: opacityHero }}
            className="relative z-10 flex flex-col items-center text-center text-white px-4 max-w-5xl mx-auto mt-20"
          >
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="flex items-center gap-3 mb-6 bg-white/10 backdrop-blur-md px-6 py-2 rounded-full border border-white/20"
            >
              <div className="flex gap-1 text-secondary">
                {[1,2,3,4,5].map(i => <Star key={i} size={14} fill="#FDB913" />)}
              </div>
              <span className="font-bold tracking-[0.2em] text-xs uppercase text-white">All Inclusive Premium</span>
            </motion.div>

            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.8 }}
              className="text-5xl md:text-7xl lg:text-8xl font-extrabold mb-8 tracking-tight leading-[1.1]"
            >
              O Seu Refúgio <br /> 
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-teal-200">Tropical</span>
            </motion.h1>

            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9, duration: 0.8 }}
              className="text-lg md:text-2xl font-light max-w-2xl text-white/90 mb-10 leading-relaxed"
            >
              Onde o luxo encontra a natureza intacta de Japaratinga. <br className="hidden md:block"/> Viva experiências inesquecíveis.
            </motion.p>

            <motion.div
               initial={{ opacity: 0 }}
               animate={{ opacity: 1 }}
               transition={{ delay: 1.2, duration: 1 }}
               className="animate-bounce"
            >
               <div className="w-0.5 h-16 bg-gradient-to-b from-white to-transparent opacity-50"></div>
            </motion.div>
          </motion.div>
        </div>

        {/* Floating Booking Bar */}
        <BookingBar 
          bookingState={bookingState}
          setBookingState={setBookingState}
          onSearch={handleSearch}
        />

        {/* Rooms Section */}
        <section id="rooms-section" className="py-32 px-4 container mx-auto max-w-7xl relative">
          <div className="text-center mb-20">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-block"
            >
              <h2 className="text-primary font-bold tracking-[0.3em] text-sm uppercase mb-4">Acomodações</h2>
              <h3 className="text-4xl md:text-5xl font-extrabold text-dark mb-6">Escolha seu Refúgio</h3>
              <div className="w-24 h-1.5 bg-secondary mx-auto rounded-full"></div>
            </motion.div>
          </div>

          <div className={`grid grid-cols-1 lg:grid-cols-2 gap-10 ${isSearching ? 'opacity-50 blur-sm pointer-events-none' : 'opacity-100'} transition-all duration-500`}>
            {rooms.map((room, index) => (
              <RoomCard 
                key={room.id} 
                room={room} 
                onSelect={handleSelectRoom}
                index={index} 
              />
            ))}
          </div>
        </section>

        {/* Immersive Features Section */}
        <section className="bg-dark text-white py-32 relative overflow-hidden">
          {/* Animated Background Blobs */}
          <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none opacity-20">
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary rounded-full mix-blend-screen filter blur-[100px] animate-float"></div>
            <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-secondary rounded-full mix-blend-screen filter blur-[100px] animate-float" style={{ animationDelay: '2s' }}></div>
          </div>

          <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-16 text-center relative z-10">
             {[
               { icon: MapPin, title: "Localização", desc: "Pé na areia em uma das praias mais exclusivas e preservadas do Brasil." },
               { icon: Star, title: "Premium All Inclusive", desc: "Alta gastronomia e bebidas premium ilimitadas 24h por dia." },
               { icon: ArrowRight, title: "Experiências", desc: "De mergulhos nas piscinas naturais a jantares privativos sob as estrelas." }
             ].map((feature, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.2 }}
                  className="flex flex-col items-center group cursor-default"
                >
                  <div className="w-24 h-24 bg-white/5 backdrop-blur-sm rounded-3xl flex items-center justify-center mb-8 border border-white/10 group-hover:bg-primary group-hover:border-primary transition-all duration-500 transform group-hover:-rotate-6 shadow-2xl">
                    <feature.icon size={36} className="text-white group-hover:scale-110 transition-transform" />
                  </div>
                  <h4 className="text-2xl font-bold mb-4">{feature.title}</h4>
                  <p className="text-gray-400 leading-relaxed max-w-xs">{feature.desc}</p>
                </motion.div>
             ))}
          </div>
        </section>
      </main>

      {/* Modern Footer */}
      <footer className="bg-white text-dark pt-20 pb-10 border-t border-gray-100 relative">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-1 md:col-span-1">
              <div className="flex items-center gap-3 mb-8">
                 <div className="w-10 h-10 bg-primary rounded-tr-xl rounded-bl-xl flex items-center justify-center shadow-lg">
                    <span className="text-white font-bold text-xl">J</span>
                 </div>
                 <span className="font-bold text-xl tracking-wide text-dark">JAPARATINGA</span>
              </div>
              <p className="text-gray-500 text-sm leading-relaxed mb-8">
                Design tropical, conforto absoluto e a natureza como protagonista.
              </p>
              <div className="flex gap-4">
                {[Instagram, Facebook].map((Icon, i) => (
                  <a key={i} href="#" className="w-12 h-12 rounded-full bg-gray-50 border border-gray-100 flex items-center justify-center text-gray-400 hover:bg-primary hover:text-white hover:border-primary transition-all duration-300">
                    <Icon size={20} />
                  </a>
                ))}
              </div>
            </div>
            
            {['Links Rápidos', 'Contato', 'Newsletter'].map((title, i) => (
              <div key={i}>
                <h5 className="font-bold text-lg mb-8 text-dark">{title}</h5>
                {title === 'Links Rápidos' && (
                  <ul className="space-y-4 text-gray-500 text-sm font-medium">
                    {['Sobre Nós', 'Acomodações', 'Gastronomia', 'Sustentabilidade'].map(link => (
                      <li key={link}><a href="#" className="hover:text-primary hover:pl-2 transition-all block">{link}</a></li>
                    ))}
                  </ul>
                )}
                {title === 'Contato' && (
                   <ul className="space-y-4 text-gray-500 text-sm">
                    <li className="flex items-center gap-3">
                      <Phone size={18} className="text-primary" />
                      <span className="font-semibold text-dark">+55 (82) 3275-0000</span>
                    </li>
                    <li>reservas@japaratingalounge.com.br</li>
                    <li>Japaratinga - Alagoas - Brasil</li>
                  </ul>
                )}
                {title === 'Newsletter' && (
                  <div>
                    <p className="text-gray-500 text-sm mb-4">Inscreva-se para receber novidades.</p>
                    <div className="flex bg-gray-50 rounded-xl p-1 border border-gray-200 focus-within:border-primary focus-within:ring-2 ring-primary/20 transition-all">
                      <input type="email" placeholder="Seu melhor e-mail" className="bg-transparent border-none px-4 py-2 text-sm w-full outline-none text-dark placeholder:text-gray-400" />
                      <button className="bg-primary px-6 py-2 rounded-lg font-bold text-white text-xs hover:bg-teal-600 transition-colors uppercase">Enviar</button>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
          
          <div className="border-t border-gray-100 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-xs font-medium">© 2024 Japaratinga Lounge Resort. Experience Beyond Luxury.</p>
            <div className="flex gap-8 text-gray-400 text-xs font-medium">
              <a href="#" className="hover:text-primary transition-colors">Política de Privacidade</a>
              <a href="#" className="hover:text-primary transition-colors">Termos de Uso</a>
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