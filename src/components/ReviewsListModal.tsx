import React, { useState } from 'react';
import { Review, Attraction } from '../types';
import { ATTRACTIONS } from '../data';
import { X, Star, Calendar, MessageCircle, Heart, User, Filter } from 'lucide-react';

interface ReviewsListModalProps {
  isOpen: boolean;
  onClose: () => void;
  reviews: Review[];
  onAddReview: (attractionId: string, author: string, rating: number, comment: string) => void;
}

export default function ReviewsListModal({ isOpen, onClose, reviews, onAddReview }: ReviewsListModalProps) {
  const [filterId, setFilterId] = useState<string>('all');
  const [newAuthor, setNewAuthor] = useState('');
  const [newAttrId, setNewAttrId] = useState(ATTRACTIONS[0].id);
  const [newRating, setNewRating] = useState(5);
  const [newComment, setNewComment] = useState('');
  const [successMsg, setSuccessMsg] = useState(false);

  if (!isOpen) return null;

  const filteredReviews = filterId === 'all' 
    ? reviews 
    : reviews.filter(r => r.attractionId === filterId);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAuthor || !newComment) return;
    onAddReview(newAttrId, newAuthor, newRating, newComment);
    setNewAuthor('');
    setNewRating(5);
    setNewComment('');
    setSuccessMsg(true);
    setTimeout(() => setSuccessMsg(false), 3000);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-white text-neutral-900 rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto p-6 md:p-8 relative shadow-2xl border border-neutral-100 flex flex-col justify-between">
        
        {/* Head header */}
        <div className="flex justify-between items-start border-b border-neutral-100 pb-5 mb-6">
          <div>
            <span className="text-amber-500 text-[10px] uppercase font-black tracking-widest block mb-1">
              Comunidad Valle Escondido
            </span>
            <h3 className="text-2xl md:text-3xl font-black text-neutral-900 flex items-center gap-2">
              <MessageCircle className="w-6 h-6 text-amber-500 fill-amber-500/10" />
              Experiencia de Nuestros Visitantes
            </h3>
          </div>
          
          <button 
            onClick={onClose}
            className="p-2 bg-neutral-100 hover:bg-amber-500 hover:text-white rounded-full transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Filters and New Review post box Grid */}
        <div className="grid md:grid-cols-5 gap-8">
          
          {/* Post review / Filters on Left (2 cols) */}
          <div className="md:col-span-2 space-y-6">
            
            {/* Filter */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-neutral-400 uppercase tracking-widest flex items-center gap-1">
                <Filter className="w-3.5 h-3.5" /> Filtrar por Actividad
              </label>
              <select
                value={filterId}
                onChange={(e) => setFilterId(e.target.value)}
                className="w-full bg-neutral-50 border border-neutral-200 rounded-xl px-3 py-2.5 text-sm outline-none focus:border-amber-500 text-neutral-800"
              >
                <option value="all">Todas las Experiencias</option>
                {ATTRACTIONS.map(a => (
                  <option key={a.id} value={a.id}>{a.title}</option>
                ))}
              </select>
            </div>

            {/* Post Review Form */}
            <form onSubmit={handleSubmit} className="bg-neutral-55 bg-neutral-50 border border-neutral-100/50 p-5 rounded-2xl space-y-4">
              <h4 className="font-extrabold text-[#181510] text-sm uppercase tracking-wider block">Comparte tu historia</h4>
              
              <div className="space-y-1">
                <label className="text-xs text-neutral-500 font-bold block">Tu Nombre</label>
                <input 
                  type="text"
                  placeholder="Ej. Camila Santos"
                  value={newAuthor}
                  onChange={(e) => setNewAuthor(e.target.value)}
                  required
                  className="w-full bg-white border border-neutral-200 rounded-lg px-3 py-2 text-xs outline-none focus:border-amber-500 text-neutral-800"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs text-neutral-500 font-bold block">Atracción Visitada</label>
                <select
                  value={newAttrId}
                  onChange={(e) => setNewAttrId(e.target.value)}
                  className="w-full bg-white border border-neutral-200 rounded-lg px-3 py-2 text-xs outline-none focus:border-amber-500 text-neutral-800"
                >
                  {ATTRACTIONS.map(a => (
                    <option key={a.id} value={a.id}>{a.title}</option>
                  ))}
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-xs text-neutral-500 font-bold block">Calificación</label>
                <select
                  value={newRating}
                  onChange={(e) => setNewRating(Number(e.target.value))}
                  className="w-full bg-white border border-neutral-200 rounded-lg px-3 py-2 text-xs outline-none focus:border-amber-500 text-neutral-800"
                >
                  <option value={5}>⭐⭐⭐⭐⭐ 5 Estrellas</option>
                  <option value={4}>⭐⭐⭐⭐ 4 Estrellas</option>
                  <option value={3}>⭐⭐⭐ 3 Estrellas</option>
                  <option value={2}>⭐⭐ 2 Estrellas</option>
                  <option value={1}>⭐ 1 Estrella</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-xs text-neutral-500 font-bold block">Comentario</label>
                <textarea 
                  rows={3}
                  placeholder="¿Cómo te sentiste? ¿La adrenalina estuvo a tope?"
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  required
                  className="w-full bg-white border border-neutral-200 rounded-lg px-3 py-2 text-xs outline-none focus:border-amber-500 resize-none text-neutral-800"
                />
              </div>

              {successMsg && (
                <p className="text-emerald-600 text-xs font-bold animate-pulse">
                  ✔ ¡Reseña enviada y guardada con éxito!
                </p>
              )}

              <button 
                type="submit"
                className="w-full py-2.5 bg-neutral-900 hover:bg-amber-500 hover:text-neutral-900 text-white font-black text-xs uppercase tracking-wider rounded-xl transition-all cursor-pointer"
              >
                Enviar a la cartelera
              </button>
            </form>

          </div>

          {/* Right reviews stream feed (3 cols) */}
          <div className="md:col-span-3 space-y-4 max-h-[500px] overflow-y-auto pr-2">
            <span className="text-xs text-neutral-400 font-extrabold tracking-widest block uppercase">
              Opiniones de la Comunidad ({filteredReviews.length})
            </span>

            {filteredReviews.length === 0 ? (
              <div className="text-center py-16 text-neutral-400 space-y-2">
                <span>🍃</span>
                <p className="text-xs italic">Aún no hay opiniones con este filtro. ¡Sé el primero!</p>
              </div>
            ) : (
              filteredReviews.map(r => {
                const targetAttr = ATTRACTIONS.find(a => a.id === r.attractionId);
                return (
                  <div 
                    key={r.id} 
                    className="p-4 rounded-2xl bg-neutral-50 border border-neutral-100/50 space-y-2.5 transition-transform hover:scale-[1.01]"
                  >
                    <div className="flex justify-between items-start">
                      <div className="space-y-0.5">
                        <span className="font-extrabold text-sm text-neutral-800 block leading-tight">{r.author}</span>
                        {targetAttr && (
                          <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-amber-100 text-neutral-700 w-max block">
                            {targetAttr.title}
                          </span>
                        )}
                      </div>
                      <span className="text-[10px] text-neutral-400 font-mono flex items-center gap-1 shrink-0">
                        <Calendar className="w-3 h-3" /> {r.date}
                      </span>
                    </div>

                    <div className="flex text-amber-500 items-center">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star 
                          key={i} 
                          className={`w-3.5 h-3.5 ${i < r.rating ? 'fill-amber-500 text-amber-500' : 'text-neutral-200'}`} 
                        />
                      ))}
                    </div>

                    <p className="text-xs sm:text-sm text-neutral-600 italic leading-relaxed">
                      "{r.comment}"
                    </p>
                  </div>
                );
              })
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
