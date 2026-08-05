import React, { useState } from 'react';
import { Attraction, Review } from '../types';
import { ATTRACTIONS } from '../data';
import { Calendar, ShieldAlert, Star, Users, Clock, Flame, ChevronRight, X, Sparkles } from 'lucide-react';

interface AttractionsProps {
  onSelectAttraction: (attractionId: string) => void;
  reviews: Review[];
  onAddReview: (attractionId: string, author: string, rating: number, comment: string) => void;
}

export default function Attractions({ onSelectAttraction, reviews, onAddReview }: AttractionsProps) {
  const [selectedItem, setSelectedItem] = useState<Attraction | null>(null);
  const [reviewName, setReviewName] = useState('');
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');
  const [reviewSuccess, setReviewSuccess] = useState(false);

  const getAttractionReviews = (id: string) => {
    return reviews.filter(r => r.attractionId === id);
  };

  const calculateAverageRating = (id: string) => {
    const arr = getAttractionReviews(id);
    if (arr.length === 0) return 5;
    const sum = arr.reduce((acc, r) => acc + r.rating, 0);
    return Number((sum / arr.length).toFixed(1));
  };

  const handleReviewSubmit = (e: React.FormEvent, attractionId: string) => {
    e.preventDefault();
    if (!reviewName || !reviewComment) return;
    onAddReview(attractionId, reviewName, reviewRating, reviewComment);
    setReviewName('');
    setReviewRating(5);
    setReviewComment('');
    setReviewSuccess(true);
    setTimeout(() => setReviewSuccess(false), 3000);
  };

  return (
    <section id="attractions" className="relative py-24 px-4 md:px-10 max-w-7xl mx-auto scroll-mt-24">
      {/* Header and subtitle */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-8">
        <div>
          <span className="text-amber-500 font-extrabold text-sm tracking-widest uppercase">CATÁLOGO EXCLUSIVO</span>
          <h2 className="text-4xl md:text-7xl font-extrabold tracking-tighter text-[#181510] mt-1 relative">
            OUR WORLD
          </h2>
          <div className="h-2 w-28 bg-amber-500 rounded-full mt-3" />
        </div>
        <p className="max-w-md text-base md:text-lg text-neutral-600 font-medium">
          Experience the thrill of the race and the strategy of battle in our premier outdoor arenas designed for immersion.
        </p>
      </div>

      {/* Grid containing cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {ATTRACTIONS.map((attr, idx) => {
          const avgRating = calculateAverageRating(attr.id);
          const reviewCount = getAttractionReviews(attr.id).length;

          return (
            <div 
              key={attr.id}
              className={`group bg-white/70 backdrop-blur-md border border-neutral-200/50 rounded-3xl p-4 transition-all duration-500 hover:-translate-y-2.5 hover:shadow-2xl relative overflow-hidden flex flex-col justify-between ${
                idx === 1 ? 'lg:mt-8 border-amber-300' : ''
              }`}
            >
              {/* Highlight background blobs */}
              <div className="absolute -right-10 -top-10 w-36 h-36 bg-amber-500/10 rounded-full blur-2xl group-hover:bg-amber-500/20 transition-all duration-500" />
              
              <div>
                {/* Visual container element */}
                <div 
                  onClick={() => setSelectedItem(attr)}
                  className="relative h-[260px] md:h-[300px] w-full rounded-2xl overflow-hidden mb-6 bg-neutral-100 cursor-pointer shadow-inner"
                >
                  <img 
                    alt={attr.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                    src={attr.image}
                  />
                  
                  {/* Category tag badges */}
                  <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-sm px-3.5 py-1.5 rounded-full text-[10px] font-black uppercase tracking-wider flex items-center gap-1 shadow-md text-neutral-900 border border-neutral-100">
                    <span className={`w-2 h-2 rounded-full ${
                      attr.category === 'High Octane' ? 'bg-rose-500' :
                      attr.category === 'Tactical' ? 'bg-amber-500' : 'bg-emerald-500'
                    }`} />
                    {attr.category}
                  </div>

                  {/* Rating indicator */}
                  <div className="absolute bottom-4 left-4 bg-black/70 backdrop-blur-sm px-3 py-1 rounded-lg text-white font-bold text-xs flex items-center gap-1.5 shadow-md">
                    <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                    <span>{avgRating} ({reviewCount})</span>
                  </div>
                </div>

                {/* Info block */}
                <div className="px-2">
                  <div className="flex justify-between items-center mb-1">
                    <h3 className="text-2xl sm:text-3xl font-extrabold text-[#181510] group-hover:text-amber-500 transition-colors duration-200">
                      {attr.title}
                    </h3>
                    <span className="font-extrabold text-neutral-900 text-lg">
                      ${attr.price} <span className="text-xs text-neutral-400 font-normal">mxn</span>
                    </span>
                  </div>
                  
                  <p className="text-neutral-500 mb-6 text-sm leading-relaxed min-h-[40px]">
                    {attr.description}
                  </p>
                </div>
              </div>

              {/* Read review / Book actions */}
              <div className="px-2 pt-2 border-t border-neutral-100 flex items-center justify-between gap-2 mt-4">
                <button 
                  onClick={() => setSelectedItem(attr)}
                  className="text-xs font-bold uppercase tracking-wider text-neutral-500 hover:text-neutral-800 transition-colors"
                >
                  Detalles y Reglas
                </button>
                <button 
                  onClick={() => onSelectAttraction(attr.id)}
                  className="inline-flex items-center gap-1 bg-neutral-900 hover:bg-amber-500 text-white hover:text-neutral-900 px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wide transition-all duration-300 shadow-md shadow-neutral-900/5 cursor-pointer"
                >
                  Reservar <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Complex Detailed Modal containing safety rules, ratings & review submit form */}
      {selectedItem && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl relative animate-fade-in border border-neutral-100">
            {/* Close trigger button */}
            <button 
              onClick={() => setSelectedItem(null)}
              className="absolute top-5 right-5 z-20 bg-neutral-100 hover:bg-amber-500 hover:text-white rounded-full p-2.5 text-neutral-700 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Banner element image */}
            <div className="relative h-[240px] md:h-[320px] w-full bg-neutral-100">
              <img 
                src={selectedItem.image} 
                alt={selectedItem.title} 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-6 md:p-8">
                <span className="bg-amber-500 text-neutral-900 font-extrabold text-[10px] tracking-widest uppercase px-3 py-1.5 rounded-full w-max shadow-sm mb-3">
                  {selectedItem.category}
                </span>
                <h3 className="text-3xl md:text-5xl font-black text-white">
                  {selectedItem.title}
                </h3>
              </div>
            </div>

            {/* Content grids */}
            <div className="p-6 md:p-8 space-y-8">
              {/* Features block */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 bg-neutral-50 p-4 rounded-2xl">
                <div className="text-center">
                  <span className="text-xs text-neutral-400 font-bold block uppercase tracking-wider">PRECIO</span>
                  <p className="text-lg font-black text-amber-600">${selectedItem.price} MXN</p>
                </div>
                <div className="text-center border-l border-neutral-200">
                  <span className="text-xs text-neutral-400 font-bold block uppercase tracking-wider">DURACIÓN</span>
                  <p className="text-normal font-black text-neutral-800 flex items-center justify-center gap-1">
                    <Clock className="w-4 h-4 text-neutral-500" /> {selectedItem.duration}
                  </p>
                </div>
                <div className="text-center border-l border-neutral-200">
                  <span className="text-xs text-neutral-400 font-bold block uppercase tracking-wider">DIFICULTAD</span>
                  <p className="text-normal font-black text-neutral-800 flex items-center justify-center gap-1">
                    <Flame className="w-4 h-4 text-rose-500" /> {selectedItem.difficulty}
                  </p>
                </div>
                <div className="text-center border-l border-neutral-200">
                  <span className="text-xs text-neutral-400 font-bold block uppercase tracking-wider">CALIFICACIÓN</span>
                  <p className="text-normal font-black text-neutral-800 flex items-center justify-center gap-1">
                    <Star className="w-4 h-4 text-amber-500 fill-amber-500" /> {calculateAverageRating(selectedItem.id)}
                  </p>
                </div>
              </div>

              {/* Detail desc */}
              <div>
                <h4 className="text-lg font-extrabold text-[#181510] mb-2">Acerca del Desafío</h4>
                <p className="text-neutral-600 text-sm md:text-base leading-relaxed">
                  {selectedItem.detailedDescription}
                </p>
              </div>

              {/* Safety Regulations list */}
              <div>
                <h4 className="text-lg font-extrabold text-[#181510] mb-3 flex items-center gap-2">
                  <ShieldAlert className="w-5 h-5 text-amber-500" />
                  Reglamento de Seguridad Obligatorio
                </h4>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {selectedItem.safetyRules.map((w, i) => (
                    <li key={i} className="flex gap-2.5 items-start text-xs md:text-sm text-neutral-600">
                      <span className="text-amber-500 font-black mt-0.5">✔</span>
                      <span>{w}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Interactive Reviews block */}
              <div className="border-t border-neutral-200 pt-6">
                <h4 className="text-lg font-extrabold text-[#181510] mb-4">
                  Reseñas de Visitantes ({getAttractionReviews(selectedItem.id).length})
                </h4>

                {/* Form component to post review */}
                <form 
                  onSubmit={(e) => handleReviewSubmit(e, selectedItem.id)}
                  className="bg-neutral-50/50 border border-neutral-100 rounded-2xl p-4 md:p-5 mb-6 text-neutral-800 space-y-4"
                >
                  <p className="text-xs font-bold text-neutral-500 uppercase tracking-wider">Escribe tu reseña</p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-neutral-600 mb-1">Nombre Completo</label>
                      <input 
                        type="text"
                        placeholder="Ej. Sebastián Ramos"
                        value={reviewName}
                        onChange={(e) => setReviewName(e.target.value)}
                        required
                        className="w-full bg-white border border-neutral-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-amber-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-neutral-600 mb-1">Calificación</label>
                      <select
                        value={reviewRating}
                        onChange={(e) => setReviewRating(Number(e.target.value))}
                        className="w-full bg-white border border-neutral-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-amber-500"
                      >
                        <option value={5}>⭐⭐⭐⭐⭐ (Excelente)</option>
                        <option value={4}>⭐⭐⭐⭐ (Muy Bueno)</option>
                        <option value={3}>⭐⭐⭐ (Bueno)</option>
                        <option value={2}>⭐⭐ (Regular)</option>
                        <option value={1}>⭐ (Malo)</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-neutral-600 mb-1">Tu Opinión</label>
                    <textarea 
                      placeholder="Comparte tu experiencia con esta aventura..."
                      value={reviewComment}
                      onChange={(e) => setReviewComment(e.target.value)}
                      required
                      rows={3}
                      className="w-full bg-white border border-neutral-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-amber-500 resize-none"
                    />
                  </div>

                  {reviewSuccess && (
                    <p className="text-emerald-600 text-xs font-bold flex items-center gap-1 animate-pulse">
                      <Sparkles className="w-3.5 h-3.5" /> ¡Gracias! Tu reseña ha sido guardada y publicada.
                    </p>
                  )}

                  <button 
                    type="submit"
                    className="bg-neutral-900 hover:bg-amber-500 hover:text-neutral-900 text-white font-bold py-2 px-5 rounded-lg text-xs tracking-wider uppercase transition-colors cursor-pointer"
                  >
                    Publicar Reseña Real
                  </button>
                </form>

                {/* Display reviews list */}
                <div className="space-y-4 max-h-[300px] overflow-y-auto rounded-xl pr-2">
                  {getAttractionReviews(selectedItem.id).length === 0 ? (
                    <p className="text-neutral-400 text-xs italic text-center py-6">Inaugura las reseñas de está aventura publicando la primera.</p>
                  ) : (
                    getAttractionReviews(selectedItem.id).map(r => (
                      <div key={r.id} className="bg-neutral-50 p-4 rounded-xl space-y-1">
                        <div className="flex justify-between items-center">
                          <span className="font-extrabold text-sm text-neutral-800">{r.author}</span>
                          <span className="text-xs text-neutral-400">{r.date}</span>
                        </div>
                        <div className="flex text-amber-400">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <Star 
                              key={i} 
                              className={`w-3.5 h-3.5 ${i < r.rating ? 'fill-amber-400 text-amber-400' : 'text-neutral-200'}`} 
                            />
                          ))}
                        </div>
                        <p className="text-xs sm:text-sm text-neutral-600">{r.comment}</p>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>

            {/* Bottom action bar */}
            <div className="p-6 md:p-8 bg-neutral-50 border-t border-neutral-100 rounded-b-3xl flex flex-col md:flex-row items-center justify-between gap-4">
              <div>
                <span className="text-xs text-neutral-400 font-medium uppercase">RESERVA TU EXPERIENCIA INMEDIATA</span>
                <p className="text-xl font-extrabold text-[#181510] mt-1">${selectedItem.price} MXN por persona</p>
              </div>

              <div className="flex gap-3 w-full md:w-auto">
                <button 
                  onClick={() => setSelectedItem(null)}
                  className="flex-1 md:flex-none border border-neutral-300 hover:bg-neutral-100 py-3 px-6 rounded-xl text-sm font-bold transition-all text-neutral-700 cursor-pointer"
                >
                  Cerrar
                </button>
                <button 
                  onClick={() => {
                    onSelectAttraction(selectedItem.id);
                    setSelectedItem(null);
                  }}
                  className="flex-1 md:flex-none bg-amber-500 hover:bg-neutral-900 hover:text-white text-neutral-900 font-bold py-3 px-8 rounded-xl text-sm tracking-wide transition-all duration-300 shadow-md cursor-pointer"
                >
                  Ir al Reservado
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
