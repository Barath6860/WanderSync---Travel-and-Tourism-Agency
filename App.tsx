
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import AuthModal from './components/AuthModal';
import LocationModal from './components/LocationModal';
import Home from './pages/Home';
import Explore from './pages/Explore';
import Planner from './pages/Planner';
import Profile from './pages/Profile';
import { BookingOption, User, LocationInfo, Review } from './types';
import BookingCard from './components/BookingCard';
import { LOCATIONS as INITIAL_LOCATIONS } from './constants';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedLocation, setSelectedLocation] = useState<LocationInfo | null>(null);
  const [locations, setLocations] = useState<LocationInfo[]>(INITIAL_LOCATIONS);
  
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('wandersync_user');
    return saved ? JSON.parse(saved) : null;
  });
  
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  
  const [bookings, setBookings] = useState<BookingOption[]>(() => {
    const saved = localStorage.getItem('wandersync_bookings');
    return saved ? JSON.parse(saved) : [];
  });
  
  const [notification, setNotification] = useState<string | null>(null);

  useEffect(() => {
    localStorage.setItem('wandersync_bookings', JSON.stringify(bookings));
  }, [bookings]);

  useEffect(() => {
    if (user) {
      localStorage.setItem('wandersync_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('wandersync_user');
    }
  }, [user]);

  const handleSignInSuccess = (newUser: User) => {
    setUser(newUser);
    setNotification(`Welcome back, ${newUser.name.split(' ')[0]}!`);
    setTimeout(() => setNotification(null), 3000);
  };

  const handleSignOut = () => {
    setUser(null);
    setNotification("Successfully signed out.");
    setCurrentPage('home');
    setTimeout(() => setNotification(null), 3000);
  };

  const handleBook = (option: BookingOption) => {
    if (!user) {
      setIsAuthModalOpen(true);
      setNotification("Please sign in to book your trip.");
      setTimeout(() => setNotification(null), 3000);
      return;
    }

    if (bookings.find(b => b.id === option.id)) {
      setNotification(`"${option.title}" is already in your trips!`);
    } else {
      setBookings(prev => [...prev, option]);
      setNotification(`Successfully booked ${option.title}!`);
    }
    
    setTimeout(() => setNotification(null), 3000);
  };

  const handleCancelBooking = (id: string) => {
    setBookings(prev => prev.filter(b => b.id !== id));
    setNotification("Booking cancelled.");
    setTimeout(() => setNotification(null), 3000);
  };

  const handlePlanTrip = (destination: string) => {
    setSelectedLocation(null);
    setCurrentPage('planner');
  };

  const handleAddReview = (locationId: string, review: Review) => {
    setLocations(prev => prev.map(loc => {
      if (loc.id === locationId) {
        return {
          ...loc,
          reviews: [review, ...loc.reviews]
        };
      }
      return loc;
    }));
    
    if (selectedLocation?.id === locationId) {
      setSelectedLocation(prev => prev ? {
        ...prev,
        reviews: [review, ...prev.reviews]
      } : null);
    }
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home': return <Home onNavigate={setCurrentPage} onShowLocation={setSelectedLocation} user={user} />;
      case 'explore': return (
        <Explore 
          onBook={handleBook} 
          onPlanTrip={handlePlanTrip} 
          onShowLocation={setSelectedLocation} 
        />
      );
      case 'planner': return <Planner />;
      case 'profile': return <Profile user={user} onUpdateUser={setUser} />;
      case 'bookings': 
        return (
          <div className="pt-28 pb-20 px-6 max-w-7xl mx-auto min-h-screen animate-in fade-in duration-500">
            <div className="mb-12">
              <h1 className="text-4xl font-extrabold text-gray-900 mb-2 tracking-tight">My Trips</h1>
              <p className="text-gray-500 text-lg">Manage your upcoming adventures and reservations.</p>
            </div>

            {bookings.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {bookings.map((item) => (
                  <div key={item.id} className="relative group h-full">
                    <BookingCard 
                      option={item} 
                      onSelect={() => {}} 
                      hideButton={true}
                    />
                    <button 
                      onClick={() => handleCancelBooking(item.id)}
                      className="absolute top-4 right-4 bg-red-500 text-white p-2 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-600"
                      title="Cancel Booking"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                      </svg>
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-24 bg-white rounded-3xl border border-dashed border-gray-200">
                <div className="text-6xl mb-6">🎒</div>
                <h2 className="text-2xl font-bold text-gray-400 mb-4">No active bookings yet</h2>
                <p className="text-gray-400 max-w-sm mx-auto mb-8">Your next journey starts with a single click. Explore our destinations to get started.</p>
                <button 
                  onClick={() => setCurrentPage('explore')}
                  className="px-8 py-3 gradient-bg text-white font-bold rounded-2xl shadow-lg hover:scale-105 transition-all"
                >
                  Browse Marketplace
                </button>
              </div>
            )}
          </div>
        );
      default: return <Home onNavigate={setCurrentPage} onShowLocation={setSelectedLocation} user={user} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 selection:bg-orange-200 selection:text-orange-900 font-sans">
      <Navbar 
        onNavigate={setCurrentPage} 
        currentPage={currentPage} 
        user={user} 
        onSignInClick={() => setIsAuthModalOpen(true)} 
        onSignOut={handleSignOut}
      />
      
      <AuthModal 
        isOpen={isAuthModalOpen} 
        onClose={() => setIsAuthModalOpen(false)} 
        onSuccess={handleSignInSuccess} 
      />

      <LocationModal 
        location={selectedLocation}
        onClose={() => setSelectedLocation(null)}
        onPlanTrip={handlePlanTrip}
        onAddReview={handleAddReview}
      />

      {notification && (
        <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-[110] animate-in slide-in-from-bottom-10 fade-in duration-300">
          <div className="glass px-6 py-3 rounded-2xl shadow-2xl border-orange-100 text-gray-800 font-bold flex items-center gap-3">
            <span className="w-6 h-6 bg-orange-500 rounded-full flex items-center justify-center text-white text-xs">✓</span>
            {notification}
          </div>
        </div>
      )}

      <main>
        {renderPage()}
      </main>

      <footer className="bg-white border-t border-gray-100 pt-24 pb-12 px-6 mt-20">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-16 mb-20">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center space-x-2 mb-8">
              <div className="w-10 h-10 gradient-bg rounded-xl flex items-center justify-center text-white font-bold text-xl">W</div>
              <span className="text-2xl font-bold text-gray-900 tracking-tight">WanderSync</span>
            </div>
            <p className="text-gray-500 text-lg leading-relaxed">
              Making global travel accessible, affordable, and organized for every type of traveler. The future of unified tourism.
            </p>
          </div>
          
          <div>
            <h4 className="font-bold text-gray-900 mb-8 uppercase tracking-widest text-sm">Product</h4>
            <ul className="space-y-4 text-gray-500 font-medium">
              <li className="hover:text-orange-500 cursor-pointer transition-colors">AI Itineraries</li>
              <li className="hover:text-orange-500 cursor-pointer transition-colors">Flight Booking</li>
              <li className="hover:text-orange-500 cursor-pointer transition-colors">Train Tickets</li>
              <li className="hover:text-orange-500 cursor-pointer transition-colors">Hotel Stays</li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-gray-900 mb-8 uppercase tracking-widest text-sm">Company</h4>
            <ul className="space-y-4 text-gray-500 font-medium">
              <li className="hover:text-orange-500 cursor-pointer transition-colors">About Us</li>
              <li className="hover:text-orange-500 cursor-pointer transition-colors">Careers</li>
              <li className="hover:text-orange-500 cursor-pointer transition-colors">Press</li>
              <li className="hover:text-orange-500 cursor-pointer transition-colors">Privacy</li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-gray-900 mb-8 uppercase tracking-widest text-sm">Stay Connected</h4>
            <div className="flex space-x-5 mb-8">
              <div className="w-12 h-12 bg-gray-50 rounded-2xl flex items-center justify-center cursor-pointer hover:bg-orange-50 hover:text-orange-500 transition-all shadow-sm">𝕏</div>
              <div className="w-12 h-12 bg-gray-50 rounded-2xl flex items-center justify-center cursor-pointer hover:bg-orange-50 hover:text-orange-500 transition-all shadow-sm">📸</div>
              <div className="w-12 h-12 bg-gray-50 rounded-2xl flex items-center justify-center cursor-pointer hover:bg-orange-50 hover:text-orange-500 transition-all shadow-sm">📺</div>
            </div>
            <p className="text-sm text-gray-400 font-medium leading-relaxed">Subscribe to our newsletter for 20% off your first trip and exclusive AI tips.</p>
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto pt-10 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-6 text-gray-400 text-sm font-medium">
          <p>© 2024 WanderSync Global Inc. All rights reserved.</p>
          <div className="flex gap-10">
            <span className="hover:text-orange-500 cursor-pointer transition-colors">Terms of Service</span>
            <span className="hover:text-orange-500 cursor-pointer transition-colors">Privacy Policy</span>
            <span className="hover:text-orange-500 cursor-pointer transition-colors">Cookie Settings</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
