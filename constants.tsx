
import { BookingType, LocationInfo, BookingOption } from './types';

export const LOCATIONS: LocationInfo[] = [
  {
    id: 'loc1',
    name: 'Santorini, Greece',
    category: 'BEACH',
    description: 'Iconic white-washed buildings overlooking the turquoise Aegean Sea. Perfect for families and romantic getaways.',
    priceLevel: 'MID',
    rating: 4.8,
    image: 'https://picsum.photos/seed/santorini/800/600',
    reviews: [
      { id: 'r1', user: 'Marco S.', rating: 5, comment: 'Absolutely breathtaking views!', date: '2024-05-12' }
    ],
    amenities: ['Sunset Views', 'Wine Tasting', 'Beach Access'],
    coordinates: { lat: 36.3932, lng: 25.4615 }
  },
  {
    id: 'loc2',
    name: 'Kyoto, Japan',
    category: 'HISTORIC',
    description: 'A blend of ancient temples and modern lifestyle. Ideal for culture seekers and budget travelers.',
    priceLevel: 'BUDGET',
    rating: 4.9,
    image: 'https://picsum.photos/seed/kyoto/800/600',
    reviews: [
      { id: 'r2', user: 'Yuki K.', rating: 5, comment: 'The zen gardens are so peaceful.', date: '2024-06-01' }
    ],
    amenities: ['Temple Tours', 'Traditional Tea', 'Public Transport'],
    coordinates: { lat: 35.0116, lng: 135.7681 }
  },
  {
    id: 'loc3',
    name: 'Swiss Alps, Switzerland',
    category: 'NATURE',
    description: 'Snow-capped peaks and fresh mountain air. Best for outdoor activities and families.',
    priceLevel: 'LUXURY',
    rating: 4.7,
    image: 'https://picsum.photos/seed/alps/800/600',
    reviews: [],
    amenities: ['Skiing', 'Hiking', 'Luxury Spas'],
    coordinates: { lat: 46.8182, lng: 8.2275 }
  },
  {
    id: 'loc4',
    name: 'Bali, Indonesia',
    category: 'NATURE',
    description: 'Tropical paradise known for its forested volcanic mountains, iconic rice paddies, and coral reefs.',
    priceLevel: 'BUDGET',
    rating: 4.7,
    image: 'https://picsum.photos/seed/bali/800/600',
    reviews: [],
    amenities: ['Yoga Retreats', 'Surfing', 'Local Markets'],
    coordinates: { lat: -8.3405, lng: 115.092 }
  },
  {
    id: 'loc5',
    name: 'Paris, France',
    category: 'CITY',
    description: 'The City of Light is a global center for art, fashion, gastronomy, and culture.',
    priceLevel: 'LUXURY',
    rating: 4.6,
    image: 'https://picsum.photos/seed/paris/800/600',
    reviews: [],
    amenities: ['Fine Dining', 'Museums', 'Luxury Shopping'],
    coordinates: { lat: 48.8566, lng: 2.3522 }
  },
  {
    id: 'loc6',
    name: 'Machu Picchu, Peru',
    category: 'HISTORIC',
    description: 'An Incan citadel set high in the Andes Mountains, known for its sophisticated dry-stone walls.',
    priceLevel: 'MID',
    rating: 4.9,
    image: 'https://picsum.photos/seed/machupicchu/800/600',
    reviews: [],
    amenities: ['Mountain Trekking', 'Historic Ruins', 'Alpaca Sighting'],
    coordinates: { lat: -13.1631, lng: -72.545 }
  },
  {
    id: 'loc7',
    name: 'Reykjavik, Iceland',
    category: 'NATURE',
    description: 'The capital of Iceland, known for being home to the Blue Lagoon geothermal spa and the Northern Lights.',
    priceLevel: 'LUXURY',
    rating: 4.9,
    image: 'https://picsum.photos/seed/iceland/800/600',
    reviews: [],
    amenities: ['Hot Springs', 'Aurora Tours', 'Whale Watching'],
    coordinates: { lat: 64.1466, lng: -21.9426 }
  },
  {
    id: 'loc8',
    name: 'Cape Town, South Africa',
    category: 'CITY',
    description: 'A port city on South Africa’s southwest coast, on a peninsula beneath the imposing Table Mountain.',
    priceLevel: 'MID',
    rating: 4.8,
    image: 'https://picsum.photos/seed/capetown/800/600',
    reviews: [],
    amenities: ['Cable Car', 'Penguin Colony', 'Wine Farms'],
    coordinates: { lat: -33.9249, lng: 18.4241 }
  },
  {
    id: 'loc9',
    name: 'New York City, USA',
    category: 'CITY',
    description: 'The Big Apple. A hub for finance, culture, and entertainment. Always something happening 24/7.',
    priceLevel: 'LUXURY',
    rating: 4.5,
    image: 'https://picsum.photos/seed/nyc/800/600',
    reviews: [],
    amenities: ['Broadway Shows', 'Skyline Views', 'Public Parks'],
    coordinates: { lat: 40.7128, lng: -74.006 }
  },
  {
    id: 'loc10',
    name: 'Rome, Italy',
    category: 'HISTORIC',
    description: 'The Eternal City. Home to iconic ruins like the Colosseum and the Roman Forum.',
    priceLevel: 'MID',
    rating: 4.7,
    image: 'https://picsum.photos/seed/rome/800/600',
    reviews: [],
    amenities: ['Ancient Architecture', 'Gelato Tours', 'Vatican City'],
    coordinates: { lat: 41.9028, lng: 12.4964 }
  },
  {
    id: 'loc11',
    name: 'Banff, Canada',
    category: 'NATURE',
    description: 'Located in the heart of the Canadian Rockies, famous for its turquoise glacial lakes.',
    priceLevel: 'MID',
    rating: 4.9,
    image: 'https://picsum.photos/seed/banff/800/600',
    reviews: [],
    amenities: ['Kayaking', 'Wildlife', 'Mountain Resorts'],
    coordinates: { lat: 51.1784, lng: -115.5708 }
  },
  {
    id: 'loc12',
    name: 'Barcelona, Spain',
    category: 'BEACH',
    description: 'Known for its art and architecture, notably the fantastical Sagrada Família and beach life.',
    priceLevel: 'MID',
    rating: 4.7,
    image: 'https://picsum.photos/seed/barcelona/800/600',
    reviews: [],
    amenities: ['Architecture', 'Tapas', 'City Beach'],
    coordinates: { lat: 41.3851, lng: 2.1734 }
  },
  {
    id: 'loc13',
    name: 'Phuket, Thailand',
    category: 'BEACH',
    description: 'Thailand’s largest island, having some of Thailand’s most popular beaches, situated in the Andaman Sea.',
    priceLevel: 'BUDGET',
    rating: 4.6,
    image: 'https://picsum.photos/seed/phuket/800/600',
    reviews: [],
    amenities: ['Island Hopping', 'Night Markets', 'Elephant Sanctuaries'],
    coordinates: { lat: 7.8804, lng: 98.3923 }
  },
  {
    id: 'loc14',
    name: 'Amsterdam, Netherlands',
    category: 'CITY',
    description: 'Known for its artistic heritage, elaborate canal system and narrow houses with gabled facades.',
    priceLevel: 'MID',
    rating: 4.8,
    image: 'https://picsum.photos/seed/amsterdam/800/600',
    reviews: [],
    amenities: ['Canal Cruises', 'Cycling', 'Art Museums'],
    coordinates: { lat: 52.3676, lng: 4.9041 }
  },
  {
    id: 'loc15',
    name: 'Cairo, Egypt',
    category: 'HISTORIC',
    description: 'Located on the Nile River, Egypt’s sprawling capital is home to the Giza Pyramid Complex.',
    priceLevel: 'BUDGET',
    rating: 4.4,
    image: 'https://picsum.photos/seed/cairo/800/600',
    reviews: [],
    amenities: ['Pyramid Tours', 'Nile Cruises', 'Ancient Artifacts'],
    coordinates: { lat: 30.0444, lng: 31.2357 }
  }
];

export const MOCK_BOOKINGS: BookingOption[] = [
  {
    id: 'b1',
    type: BookingType.FLIGHT,
    title: 'London (LHR) to Tokyo (NRT)',
    provider: 'SkyHigh Airways',
    price: 850,
    currency: 'USD',
    departureTime: '10:00 AM',
    arrivalTime: '08:00 AM (+1)',
    location: 'LHR Airport',
    details: ['Economy', '1 Stop', 'Meal Included'],
    rating: 4.2,
    image: 'https://picsum.photos/seed/flight1/400/300'
  },
  {
    id: 'b2',
    type: BookingType.STAY,
    title: 'Azure Boutique Hotel',
    provider: 'WanderStay',
    price: 120,
    currency: 'USD',
    location: 'Santorini, Greece',
    details: ['King Suite', 'Ocean View', 'Breakfast Included'],
    rating: 4.8,
    image: 'https://picsum.photos/seed/hotel1/400/300'
  },
  {
    id: 'b3',
    type: BookingType.TRAIN,
    title: 'Shinkansen: Tokyo to Kyoto',
    provider: 'Japan Rail',
    price: 130,
    currency: 'USD',
    departureTime: '09:00 AM',
    location: 'Tokyo Station',
    details: ['Green Car', 'Wifi', 'Luggage space'],
    rating: 4.9,
    image: 'https://picsum.photos/seed/train1/400/300'
  },
  {
    id: 'b4',
    type: BookingType.ACTIVITY,
    title: 'Bali Surf School - Beginners',
    provider: 'WaveMaster',
    price: 45,
    currency: 'USD',
    location: 'Kuta Beach, Bali',
    details: ['2 Hours', 'Gear Included', 'Insurance'],
    rating: 4.7,
    image: 'https://picsum.photos/seed/surf/400/300'
  },
  {
    id: 'b5',
    type: BookingType.BUS,
    title: 'NYC to Washington D.C. Express',
    provider: 'Greyhound',
    price: 25,
    currency: 'USD',
    location: 'Port Authority, NY',
    details: ['Direct', 'Power Outlets', 'Reclining Seats'],
    rating: 3.8,
    image: 'https://picsum.photos/seed/bus1/400/300'
  }
];
