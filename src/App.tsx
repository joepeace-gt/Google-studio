import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MarqueeDivider from './components/MarqueeDivider';
import Attractions from './components/Attractions';
import Spotlight from './components/Spotlight';
import Directions from './components/Directions';
import BookingsManager from './components/BookingsManager';
import MediaModal from './components/MediaModal';
import ReviewsListModal from './components/ReviewsListModal';
import Footer from './components/Footer';
import { Booking, Review } from './types';
import { INITIAL_REVIEWS } from './data';

export default function App() {
  // State for Booking persistence
  const [bookings, setBookings] = useState<Booking[]>(() => {
    try {
      const saved = localStorage.getItem('valle_escondido_bookings');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // State for Reviews persistence
  const [reviews, setReviews] = useState<Review[]>(() => {
    try {
      const saved = localStorage.getItem('valle_escondido_reviews');
      return saved ? JSON.parse(saved) : INITIAL_REVIEWS;
    } catch {
      return INITIAL_REVIEWS;
    }
  });

  // UI state overlays
  const [isBookingsOpen, setIsBookingsOpen] = useState(false);
  const [isFilmOpen, setIsFilmOpen] = useState(false);
  const [isReviewsOpen, setIsReviewsOpen] = useState(false);
  const [selectedAttractionId, setSelectedAttractionId] = useState<string | null>(null);

  // Sync bookings changes to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('valle_escondido_bookings', JSON.stringify(bookings));
    } catch (e) {
      console.error("Error setting bookings in localStorage", e);
    }
  }, [bookings]);

  // Sync reviews changes to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('valle_escondido_reviews', JSON.stringify(reviews));
    } catch (e) {
      console.error("Error setting reviews in localStorage", e);
    }
  }, [reviews]);

  // Handler: Add client ticket bookings
  const handleAddBooking = (newBooking: Omit<Booking, 'id' | 'bookingCode' | 'status'>) => {
    const bookingCode = 'VE-' + Math.random().toString(36).substring(2, 8).toUpperCase();
    const createdBooking: Booking = {
      ...newBooking,
      id: 'book-' + Date.now(),
      bookingCode,
      status: 'confirmed'
    };
    setBookings((prev) => [createdBooking, ...prev]);
  };

  // Handler: Cancel client ticket bookings
  const handleCancelBooking = (id: string) => {
    setBookings((prev) => prev.filter(b => b.id !== id));
  };

  // Handler: Add student / guest reviews
  const handleAddReview = (attractionId: string, author: string, rating: number, comment: string) => {
    const createdReview: Review = {
      id: 'rev-' + Date.now(),
      attractionId,
      author,
      rating,
      comment,
      date: new Date().toISOString().split('T')[0]
    };
    setReviews((prev) => [createdReview, ...prev]);
  };

  // Helper trigger to open bookings panel with a specific attraction auto-selected
  const handleQuickBook = (attractionId: string) => {
    setSelectedAttractionId(attractionId);
    setIsBookingsOpen(true);
  };

  return (
    <div className="bg-[#FAF9F6] text-neutral-800 min-h-screen font-sans selection:bg-amber-500 selection:text-neutral-900 scroll-smooth selection:shadow-lg">
      
      {/* Floating Pill Navigation */}
      <Navbar 
        onOpenBookings={() => {
          setSelectedAttractionId(null);
          setIsBookingsOpen(true);
        }} 
        bookingCount={bookings.length} 
        onOpenReviews={() => setIsReviewsOpen(true)}
      />

      {/* Main Sections flow */}
      <main className="overflow-x-hidden">
        {/* Hero Entry Home segment */}
        <Hero 
          onOpenFilm={() => setIsFilmOpen(true)} 
          onExploreClick={() => {
            const el = document.getElementById('attractions');
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          }}
        />

        {/* Dynamic moving kinetic divider */}
        <MarqueeDivider />

        {/* Attractions selector & Reviews inside */}
        <Attractions 
          onSelectAttraction={handleQuickBook}
          reviews={reviews}
          onAddReview={handleAddReview}
        />

        {/* Parallax look-alike statistics and interactive spotlights */}
        <Spotlight 
          onOpenBookings={() => {
            setSelectedAttractionId(null);
            setIsBookingsOpen(true);
          }}
        />

        {/* Directions coordinates, hours and address guide with copying features */}
        <Directions />
      </main>

      {/* Complete Footer Section */}
      <Footer 
        onOpenBookings={() => {
          setSelectedAttractionId(null);
          setIsBookingsOpen(true);
        }}
      />

      {/* Slide-over Ticket Purchasing Sidebar controller */}
      <BookingsManager 
        isOpen={isBookingsOpen}
        onClose={() => {
          setIsBookingsOpen(false);
          setSelectedAttractionId(null);
        }}
        bookings={bookings}
        onAddBooking={handleAddBooking}
        onCancelBooking={handleCancelBooking}
        initialAttractionId={selectedAttractionId}
      />

      {/* Simulated trailer film player */}
      <MediaModal 
        isOpen={isFilmOpen}
        onClose={() => setIsFilmOpen(false)}
      />

      {/* Global reviews stream list dialog */}
      <ReviewsListModal 
        isOpen={isReviewsOpen}
        onClose={() => setIsReviewsOpen(false)}
        reviews={reviews}
        onAddReview={handleAddReview}
      />

    </div>
  );
}
