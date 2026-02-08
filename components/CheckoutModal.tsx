import React, { useState } from 'react';
import { X, CheckCircle, Smartphone } from 'lucide-react';
import { Room, BookingState, GuestInfo } from '../types';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  room: Room | null;
  bookingDetails: BookingState;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({ isOpen, onClose, room, bookingDetails }) => {
  const [guestInfo, setGuestInfo] = useState<GuestInfo>({
    fullName: '',
    email: '',
    phone: '',
    specialRequests: ''
  });
  const [loading, setLoading] = useState(false);

  if (!isOpen || !room) return null;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setGuestInfo({ ...guestInfo, [e.target.name]: e.target.value });
  };

  const handleConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Simulate minimal processing delay
    setTimeout(() => {
      // Construct WhatsApp Message
      const message = `
*NOVA SOLICITAÇÃO DE RESERVA* 🌴
--------------------------------
*Quarto:* ${room.name}
*Check-in:* ${new Date(bookingDetails.checkIn).toLocaleDateString('pt-BR')}
*Check-out:* ${new Date(bookingDetails.checkOut).toLocaleDateString('pt-BR')}
*Hóspedes:* ${bookingDetails.adults} Adultos, ${bookingDetails.children} Crianças

*Dados do Hóspede:*
Nome: ${guestInfo.fullName}
Email: ${guestInfo.email}
Obs: ${guestInfo.specialRequests || 'Nenhuma'}
--------------------------------
*Valor Total Estimado:* R$ ${room.promoPrice.toLocaleString('pt-BR')}
      `.trim();

      const encodedMessage = encodeURIComponent(message);
      // Using a dummy whatsapp number
      const waLink = `https://wa.me/5582999999999?text=${encodedMessage}`;
      
      window.open(waLink, '_blank');
      setLoading(false);
      onClose();
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-dark/60 backdrop-blur-sm" onClick={onClose}></div>

      {/* Modal Content */}
      <div className="bg-white rounded-3xl w-full max-w-2xl max-h-[90vh] overflow-y-auto relative shadow-2xl animate-scale-in">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 bg-gray-100 hover:bg-gray-200 p-2 rounded-full transition-colors z-10"
        >
          <X size={20} className="text-gray-600" />
        </button>

        <div className="flex flex-col md:flex-row">
          {/* Summary Sidebar */}
          <div className="w-full md:w-1/3 bg-gray-50 p-6 md:p-8 border-b md:border-b-0 md:border-r border-gray-100">
            <h3 className="text-lg font-bold text-dark mb-4">Resumo da Reserva</h3>
            <img src={room.image} alt={room.name} className="w-full h-32 object-cover rounded-xl mb-4 shadow-sm" />
            <h4 className="font-bold text-primary text-sm mb-1">{room.name}</h4>
            <p className="text-gray-500 text-xs mb-4">{bookingDetails.adults + bookingDetails.children} Pessoas</p>
            
            <div className="space-y-3 border-t border-gray-200 pt-4">
                <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Total:</span>
                    <span className="font-bold text-dark">R$ {room.promoPrice.toLocaleString('pt-BR')}</span>
                </div>
                <div className="bg-secondary/20 text-dark p-2 rounded-lg text-xs font-bold text-center">
                    Pagamento seguro via WhatsApp
                </div>
            </div>
          </div>

          {/* Form */}
          <div className="flex-1 p-6 md:p-8">
            <h2 className="text-2xl font-bold text-dark mb-2">Quase lá!</h2>
            <p className="text-gray-500 text-sm mb-6">Complete seus dados para finalizar o pré-agendamento.</p>

            <form onSubmit={handleConfirm} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Nome Completo</label>
                <input 
                  required
                  type="text" 
                  name="fullName"
                  value={guestInfo.fullName}
                  onChange={handleInputChange}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                  placeholder="Ex: João da Silva"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Email</label>
                  <input 
                    required
                    type="email" 
                    name="email"
                    value={guestInfo.email}
                    onChange={handleInputChange}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                    placeholder="email@exemplo.com"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Telefone / WhatsApp</label>
                  <input 
                    required
                    type="tel" 
                    name="phone"
                    value={guestInfo.phone}
                    onChange={handleInputChange}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                    placeholder="(00) 00000-0000"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Solicitações Especiais (Opcional)</label>
                <textarea 
                  name="specialRequests"
                  value={guestInfo.specialRequests}
                  onChange={handleInputChange}
                  rows={3}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all resize-none"
                  placeholder="Ex: Berço extra, andar alto..."
                />
              </div>

              <button 
                type="submit"
                disabled={loading}
                className="w-full bg-[#25D366] hover:bg-[#20b858] text-white font-bold py-4 rounded-xl shadow-lg hover:shadow-green-200 transition-all flex items-center justify-center gap-2 mt-4"
              >
                {loading ? (
                    <span className="animate-pulse">Processando...</span>
                ) : (
                    <>
                        <Smartphone size={20} />
                        CONFIRMAR VIA WHATSAPP
                    </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};
