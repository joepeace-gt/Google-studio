export interface Attraction {
  id: string;
  title: string;
  description: string;
  detailedDescription: string;
  image: string;
  category: 'High Octane' | 'Tactical' | 'Relax';
  price: number;
  duration: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  safetyRules: string[];
}

export interface Booking {
  id: string;
  attractionId: string;
  attractionTitle: string;
  date: string;
  timeSlot: string;
  quantity: number;
  totalPrice: number;
  customerName: string;
  customerEmail: string;
  status: 'confirmed' | 'cancelled';
  bookingCode: string;
}

export interface Review {
  id: string;
  attractionId: string;
  author: string;
  rating: number;
  comment: string;
  date: string;
}
