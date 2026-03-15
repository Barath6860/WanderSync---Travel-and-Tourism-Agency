
export enum BookingType {
  FLIGHT = 'FLIGHT',
  TRAIN = 'TRAIN',
  BUS = 'BUS',
  STAY = 'STAY',
  ACTIVITY = 'ACTIVITY'
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
}

export interface Review {
  id: string;
  user: string;
  rating: number;
  comment: string;
  date: string;
}

export interface LocationInfo {
  id: string;
  name: string;
  category: 'CITY' | 'NATURE' | 'HISTORIC' | 'BEACH';
  description: string;
  priceLevel: 'BUDGET' | 'MID' | 'LUXURY';
  rating: number;
  image: string;
  reviews: Review[];
  amenities: string[];
  coordinates: { lat: number; lng: number };
}

export interface BookingOption {
  id: string;
  type: BookingType;
  title: string;
  provider: string;
  price: number;
  currency: string;
  departureTime?: string;
  arrivalTime?: string;
  location: string;
  details: string[];
  rating: number;
  image: string;
}

export interface ItineraryItem {
  time: string;
  activity: string;
  location: string;
  cost: string;
}

export interface TripPlan {
  destination: string;
  duration: number;
  budget: string;
  itinerary: ItineraryItem[];
  recommendations: string[];
}

export interface UserPreferences {
  dietary: string[];
  pace: 'RELAXED' | 'MODERATE' | 'INTENSE';
  interests: string[];
}
