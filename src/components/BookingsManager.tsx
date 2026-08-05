import React, { useState } from 'react';
import { Booking, Attraction } from '../types';
import { ATTRACTIONS } from '../data';
import { 
  X, Calendar, Users, Mail, User, Clock, 
  Trash2, ShieldCheck, Ticket, Download, 
  Sparkles, AlertCircle, ShoppingBag, ArrowRight, ArrowLeft 
} from 'lucide-react';

interface BookingsManagerProps {
  isOpen: boolean;
  onClose: () => void;
  bookings: Booking[];
  onAddBooking: (booking: Omit<Booking, 'id' | 'bookingCode' | 'status'>) => void;
  onCancelBooking: (id: string) => void;
  initialAttractionId?: string | null;
}

export default function BookingsManager({ 
  isOpen, 
  onClose, 
  bookings, 
  onAddBooking, 
  onCancelBooking,
  initialAttractionId
}: BookingsManagerProps) {
  
  // Booking Form State
  const [step, setStep] = useState(1);
  const [selectedAttractionId, setSelectedAttractionId] = useState(initialAttractionId || ATTRACTIONS[0].id);
  const [date, setDate] = useState(() => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split('T')[0];
  });
  const [timeSlot, setTimeSlot] = useState('11:00 AM');
  const [quantity, setQuantity] = useState(2);
  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  
  // Tab State: "new" or "history"
  const [activeTab, setActiveTab] = useState<'new' | 'history'>(bookings.length > 0 ? 'history' : 'new');
  
  // Newly generated ticket code to highlight
  const [highlightedBooking, setHighlightedBooking] = useState<Booking | null>(null);

  // Sync initial attraction if selected from parent triggers
  React.useEffect(() => {
    if (initialAttractionId) {
      setSelectedAttractionId(initialAttractionId);
      setActiveTab('new');
    }
  }, [initialAttractionId]);

  const selectedAttraction = ATTRACTIONS.find(a => a.id === selectedAttractionId) || ATTRACTIONS[0];
  const totalPrice = selectedAttraction.price * quantity;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName || !customerEmail || !date) return;

    onAddBooking({
      attractionId: selectedAttractionId,
      attractionTitle: selectedAttraction.title,
      date,
      timeSlot,
      quantity,
      totalPrice,
      customerName,
      customerEmail
    });

    // Display success ticket step
    setStep(3);
  };

  // Close helper
  const handleClose = () => {
    setStep(1);
    setHighlightedBooking(null);
    onClose();
  };

  return (
    <div className={`fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex justify-end transition-all duration-300 ${
      isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
    }`}>
      
      {/* Outer panel layout */}
      <div className={`bg-neutral-900 text-white w-full max-w-lg h-full overflow-y-auto flex flex-col justify-between transition-transform duration-500 shadow-2xl relative ${
        isOpen ? 'translate-x-0' : 'translate-x-full'
      }`}>
        
        {/* Header toolbar */}
        <div className="p-6 border-b border-neutral-800 flex justify-between items-center bg-neutral-950">
          <div className="flex items-center gap-2">
            <Ticket className="w-5 h-5 text-amber-500" />
            <h3 className="text-xl font-black">Taquilla Valle Escondido</h3>
          </div>
          <button 
            onClick={handleClose}
            className="p-2 hover:bg-neutral-800 rounded-full text-neutral-400 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab switcher */}
        <div className="flex bg-neutral-950 px-6 border-b border-neutral-800">
          <button 
            onClick={() => {
              setActiveTab('new');
              setStep(1);
            }}
            className={`flex-1 py-3 text-xs font-bold uppercase tracking-wider border-b-2 text-center transition-colors cursor-pointer ${
              activeTab === 'new' ? 'border-amber-500 text-amber-500' : 'border-transparent text-neutral-400 hover:text-neutral-200'
            }`}
          >
            Comprar Entradas
          </button>
          
          <button 
            onClick={() => setActiveTab('history')}
            className={`flex-1 py-3 text-xs font-bold uppercase tracking-wider border-b-2 text-center transition-colors relative cursor-pointer ${
              activeTab === 'history' ? 'border-amber-500 text-amber-500' : 'border-transparent text-neutral-400 hover:text-neutral-200'
            }`}
          >
            Mis Pases Guardados 
            {bookings.length > 0 && (
              <span className="absolute top-2.5 right-4 w-5 h-5 bg-amber-500 text-neutral-950 rounded-full font-black text-[10px] flex items-center justify-center">
                {bookings.length}
              </span>
            )}
          </button>
        </div>

        {/* Dynamic Panel content */}
        <div className="flex-1 p-6 space-y-6">
          {activeTab === 'new' ? (
            <div>
              {/* Step 1: Select Attraction & Schedule parameters */}
              {step === 1 && (
                <div className="space-y-6 animate-fade-in text-neutral-200">
                  <div className="space-y-2">
                    <label className="block text-xs font-bold text-neutral-400 uppercase tracking-widest">
                      1. Selecciona tu Atracción
                    </label>
                    <div className="grid grid-cols-1 gap-2.5">
                      {ATTRACTIONS.map(a => (
                        <button
                          key={a.id}
                          onClick={() => setSelectedAttractionId(a.id)}
                          className={`flex items-center gap-3 p-3.5 rounded-xl border text-left transition-all ${
                            selectedAttractionId === a.id 
                              ? 'border-amber-500 bg-amber-500/15 text-white' 
                              : 'border-neutral-800 bg-neutral-950/40 text-neutral-400 hover:border-neutral-700'
                          } cursor-pointer`}
                        >
                          <span className="text-xl">{a.id === 'go-karts' ? '🏁' : a.id === 'gotcha' ? '🔫' : '🌊'}</span>
                          <div className="flex-1">
                            <span className="font-extrabold block text-sm">{a.title}</span>
                            <span className="text-xs text-neutral-500 block">Acceso individual • ${a.price} MXN</span>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Quantity selector */}
                  <div className="space-y-2">
                    <label className="block text-xs font-bold text-neutral-400 uppercase tracking-widest">
                      2. Número de Visitantes
                    </label>
                    <div className="flex items-center justify-between bg-neutral-950 border border-neutral-800 rounded-xl p-3">
                      <div className="flex items-center gap-2">
                        <Users className="w-5 h-5 text-neutral-500" />
                        <div>
                          <span className="text-sm font-bold block">Pases de Acceso</span>
                          <span className="text-xs text-neutral-500 block">Máx. 10 por transacción</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <button 
                          onClick={() => setQuantity(Math.max(1, quantity - 1))}
                          className="w-8 h-8 rounded-full bg-neutral-800 text-white font-black text-lg hover:bg-neutral-700 flex items-center justify-center shrink-0 cursor-pointer"
                        >
                          -
                        </button>
                        <span className="text-lg font-black w-6 text-center">{quantity}</span>
                        <button 
                          onClick={() => setQuantity(Math.min(10, quantity + 1))}
                          className="w-8 h-8 rounded-full bg-neutral-800 text-white font-black text-lg hover:bg-neutral-700 font-extrabold flex items-center justify-center shrink-0 cursor-pointer"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Date & timeslot */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="block text-xs font-bold text-neutral-400 uppercase tracking-widest flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5" /> 3. Fecha
                      </label>
                      <input 
                        type="date"
                        value={date}
                        min={new Date().toISOString().split('T')[0]}
                        onChange={(e) => setDate(e.target.value)}
                        className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-4 py-3 text-sm text-white focus:border-amber-500"
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="block text-xs font-bold text-neutral-400 uppercase tracking-widest flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" /> Horario
                      </label>
                      <select
                        value={timeSlot}
                        onChange={(e) => setTimeSlot(e.target.value)}
                        className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-4 py-3 text-sm text-white focus:border-amber-500"
                      >
                        <option value="10:00 AM">10:00 AM</option>
                        <option value="11:30 AM">11:30 AM</option>
                        <option value="01:00 PM">01:00 PM</option>
                        <option value="03:00 PM">03:00 PM</option>
                        <option value="05:30 PM">05:30 PM</option>
                      </select>
                    </div>
                  </div>

                  {/* Next trigger */}
                  <button 
                    onClick={() => setStep(2)}
                    className="w-full bg-amber-500 hover:bg-white text-neutral-900 hover:text-neutral-950 font-black py-4 rounded-xl text-center text-sm uppercase tracking-wider transition-all duration-300 flex items-center justify-center gap-2 mt-4 cursor-pointer"
                  >
                    Siguiente: Datos de Contacto <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              )}

              {/* Step 2: Contact Info & Checkout */}
              {step === 2 && (
                <form onSubmit={handleSubmit} className="space-y-6 animate-fade-in text-neutral-200">
                  <div className="flex gap-2 items-center bg-neutral-950 p-4 border border-neutral-800 rounded-xl">
                    <span className="text-xl">💳</span>
                    <div className="flex-1 text-xs">
                      <span className="font-extrabold text-neutral-300 block mb-0.5">ORDEN DE COMPRA</span>
                      <p className="text-neutral-400 font-medium">
                        Reserva para <span className="text-white font-bold">{selectedAttraction.title}</span> (x{quantity} pases) el día {date} a las {timeSlot}.
                      </p>
                    </div>
                  </div>

                  {/* Subtotal calculation indicator */}
                  <div className="bg-neutral-950/60 p-4 rounded-xl border border-neutral-800/80 space-y-2">
                    <div className="flex justify-between text-xs text-neutral-400">
                      <span>Costo unitario ({selectedAttraction.title})</span>
                      <span>${selectedAttraction.price} MXN</span>
                    </div>
                    <div className="flex justify-between text-xs text-neutral-400">
                      <span>Visitante(s)</span>
                      <span>x{quantity}</span>
                    </div>
                    <div className="h-[1px] bg-neutral-800 my-2" />
                    <div className="flex justify-between text-sm font-black text-white">
                      <span>Total Neto a simulated-Pagar</span>
                      <span className="text-amber-500 text-lg">${totalPrice} MXN</span>
                    </div>
                  </div>

                  {/* Fields */}
                  <div className="space-y-4">
                    <div className="space-y-1">
                      <label className="text-xs text-neutral-400 font-bold block uppercase tracking-wider flex items-center gap-1.5">
                        <User className="w-3.5 h-3.5 text-amber-500" /> Nombre del Titular
                      </label>
                      <input 
                        type="text"
                        placeholder="Ej. Juan de la Cruz"
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        required
                        className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-4 py-3 text-sm text-white focus:border-amber-500 outline-none"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs text-neutral-400 font-bold block uppercase tracking-wider flex items-center gap-1.5">
                        <Mail className="w-3.5 h-3.5 text-amber-500" /> Correo Electrónico
                      </label>
                      <input 
                        type="email"
                        placeholder="ejemplo@correo.com"
                        value={customerEmail}
                        onChange={(e) => setCustomerEmail(e.target.value)}
                        required
                        className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-4 py-3 text-sm text-white focus:border-amber-500 outline-none"
                      />
                    </div>
                  </div>

                  <div className="rounded-xl bg-orange-500/10 p-3.5 border border-orange-500/20 text-orange-400 text-xs flex gap-2">
                    <AlertCircle className="w-5 h-5 shrink-0" />
                    <p className="leading-relaxed">
                      El pago se simulará de forma 100% segura para fines demostrativos de Google AI Studio. No se te cobrará saldo real.
                    </p>
                  </div>

                  {/* Actions buttons */}
                  <div className="flex gap-3 pt-2">
                    <button 
                      type="button"
                      onClick={() => setStep(1)}
                      className="flex-1 bg-neutral-800 hover:bg-neutral-700 font-extrabold py-4 rounded-xl text-xs uppercase tracking-wider transition-colors flex items-center justify-center gap-1 cursor-pointer"
                    >
                      <ArrowLeft className="w-4 h-4" /> Atrás
                    </button>
                    
                    <button 
                      type="submit"
                      className="flex-2 bg-amber-500 hover:bg-white text-neutral-900 hover:text-neutral-950 font-black py-4 rounded-xl text-center text-xs uppercase tracking-widest transition-all duration-300 shadow-lg shadow-amber-500/10 cursor-pointer"
                    >
                      Confirmar Pase • ${totalPrice}
                    </button>
                  </div>
                </form>
              )}

              {/* Step 3: Success generated ticket view */}
              {step === 3 && (
                <div className="space-y-6 text-center animate-fade-in text-neutral-100 py-6">
                  <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto mb-2 text-2xl">
                    ✔
                  </div>
                  <h4 className="text-2xl font-black">¡Pase Confirmado Exitosamente!</h4>
                  <p className="text-neutral-400 text-xs max-w-sm mx-auto">
                    Tu reservación ha quedado registrada en este navegador. Presenta este pase digital en el pórtico ecológico del parque para tu acceso.
                  </p>

                  <div className="bg-gradient-to-br from-neutral-950 to-neutral-800 border-2 border-dashed border-amber-500/30 p-6 rounded-3xl relative text-left">
                    <div className="absolute top-1/2 -left-3 w-6 h-6 bg-neutral-900 rounded-full border-r border-amber-500/30" />
                    <div className="absolute top-1/2 -right-3 w-6 h-6 bg-neutral-900 rounded-full border-l border-amber-500/30" />
                    
                    <div className="flex justify-between items-start border-b border-neutral-800 pb-4 mb-4">
                      <div>
                        <span className="text-[9px] uppercase font-black text-neutral-500 block">TICKET DIGITAL</span>
                        <span className="text-lg font-black text-white">{selectedAttraction.title}</span>
                      </div>
                      <div className="bg-amber-500/20 border border-amber-500/50 rounded-lg px-2.5 py-1 text-amber-400 font-mono text-[10px] font-bold">
                        #{Math.random().toString(36).substring(2, 8).toUpperCase()}
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 text-xs mb-4">
                      <div>
                        <span className="text-neutral-500 font-bold block text-[10px] uppercase">TITULAR</span>
                        <span className="text-white font-extrabold max-w-[140px] truncate block">{customerName}</span>
                      </div>
                      <div>
                        <span className="text-neutral-500 font-bold block text-[10px] uppercase">VISITANTES</span>
                        <span className="text-white font-extrabold block">{quantity} Persona(s)</span>
                      </div>
                      <div>
                        <span className="text-neutral-500 font-bold block text-[10px] uppercase">FECHA</span>
                        <span className="text-white font-extrabold block">{date}</span>
                      </div>
                      <div>
                        <span className="text-neutral-500 font-bold block text-[10px] uppercase">HORA</span>
                        <span className="text-white font-extrabold block">{timeSlot}</span>
                      </div>
                    </div>

                    {/* QR block code placeholder styling */}
                    <div className="flex justify-between items-center bg-neutral-950 p-3 rounded-2xl border border-neutral-850">
                      <div>
                        <span className="text-[10px] font-mono text-neutral-500 block">COBRO CONFIRMADO</span>
                        <span className="text-sm font-black text-amber-500">${totalPrice} MXN</span>
                      </div>
                      
                      {/* Stylized Simulated QR Code */}
                      <div className="w-12 h-12 bg-white p-1 rounded-md flex flex-wrap gap-0.5">
                        {[...Array(16)].map((_, i) => (
                          <div 
                            key={i} 
                            className={`w-2.5 h-2.5 rounded-sm ${
                              (i + 2) % 3 === 0 || i === 0 || i === 15 ? 'bg-neutral-900' : 'bg-transparent'
                            }`} 
                          />
                        ))}
                      </div>

                    </div>

                  </div>

                  <div className="flex flex-col gap-2 pt-2">
                    <button 
                      onClick={() => {
                        setStep(1);
                        setActiveTab('history');
                      }}
                      className="w-full py-3 bg-neutral-800 hover:bg-neutral-700 text-white font-bold rounded-xl text-xs uppercase tracking-wider transition-colors cursor-pointer"
                    >
                      Ver Historial de Pases
                    </button>
                    
                    <button 
                      onClick={handleClose}
                      className="w-full py-3 bg-amber-500 hover:bg-amber-400 text-neutral-900 font-extrabold rounded-xl text-xs uppercase tracking-wider transition-colors cursor-pointer"
                    >
                      Cerrar y Volver al Sitio
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            /* History of Bookings List */
            <div className="space-y-6 animate-fade-in text-neutral-200">
              {bookings.length === 0 ? (
                <div className="text-center py-12 space-y-4">
                  <div className="text-4xl text-neutral-500">🎟</div>
                  <h4 className="text-lg font-extrabold">No tienes pases reservados aún</h4>
                  <p className="text-xs text-neutral-400 max-w-xs mx-auto">
                    Selecciona una aventura o un pase de acceso en la pestaña anterior para asegurar tus lugares.
                  </p>
                  <button 
                    onClick={() => setActiveTab('new')}
                    className="py-2.5 px-6 rounded-lg bg-amber-500 text-neutral-950 font-bold text-xs uppercase tracking-wider hover:bg-white transition-colors cursor-pointer"
                  >
                    Ir a Reservar
                  </button>
                </div>
              ) : (
                <div className="space-y-4 max-h-[70vh] overflow-y-auto pr-1">
                  <p className="text-xs text-neutral-400 uppercase tracking-wider font-extrabold block">Pases Registrados ({bookings.length})</p>
                  
                  {bookings.map(b => (
                    <div 
                      key={b.id}
                      className="bg-neutral-950/80 border border-neutral-800 rounded-2xl p-5 relative overflow-hidden"
                    >
                      {/* Ticket Cancellation link */}
                      <button 
                        onClick={() => onCancelBooking(b.id)}
                        className="absolute top-4 right-4 text-neutral-500 hover:text-rose-500 p-1 rounded-full transition-colors"
                        title="Cancelar Reserva"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>

                      <div className="space-y-2">
                        <span className="text-[10px] font-mono text-amber-500 block">CÓDIGO: {b.bookingCode}</span>
                        <h5 className="font-extrabold text-[#fff] text-base">{b.attractionTitle}</h5>
                        
                        <div className="grid grid-cols-2 gap-2 text-xs text-neutral-400 pt-1">
                          <div>
                            <span className="text-[9px] block text-neutral-500 font-bold uppercase">TITULAR</span>
                            <span className="block truncate font-bold text-neutral-200">{b.customerName}</span>
                          </div>
                          <div>
                            <span className="text-[9px] block text-neutral-500 font-bold uppercase">ENTRADAS</span>
                            <span className="block font-bold text-neutral-200">{b.quantity} Pase(s)</span>
                          </div>
                          <div>
                            <span className="text-[9px] block text-neutral-500 font-bold uppercase">FECHA</span>
                            <span className="block font-bold text-neutral-200">{b.date}</span>
                          </div>
                          <div>
                            <span className="text-[9px] block text-neutral-500 font-bold uppercase">TOTAL</span>
                            <span className="block font-extrabold text-amber-500 font-bold">${b.totalPrice} MXN</span>
                          </div>
                        </div>

                      </div>
                    </div>
                  ))}

                  <div className="p-4 bg-amber-500/5 rounded-2xl border border-amber-500/10 text-xs text-amber-500 flex gap-2">
                    <ShieldCheck className="w-5 h-5 shrink-0" />
                    <p className="leading-relaxed">
                      Tus pases están respaldados bajo nuestro sello ecológico. Puedes editarlos o cancelarlos directamente aquí en cualquier momento.
                    </p>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer info lock */}
        <div className="p-6 bg-neutral-950 border-t border-neutral-800 text-center">
          <span className="text-[10px] text-neutral-500 block uppercase tracking-wider font-mono">
            SOPORTE 24/7 EN LÍNEA • VALLE ESCONDIDO PARQUES
          </span>
        </div>

      </div>
    </div>
  );
}
