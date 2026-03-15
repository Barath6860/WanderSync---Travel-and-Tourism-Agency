
import React, { useState, useEffect } from 'react';
import { MOCK_BOOKINGS, LOCATIONS } from '../constants';
import { BookingType, BookingOption, LocationInfo } from '../types';
import BookingCard from '../components/BookingCard';
import { getFoodRecommendations } from '../services/geminiService';

interface ExploreProps {
  onBook: (option: BookingOption) => void;
  onPlanTrip: (destination: string) => void;
  onShowLocation: (loc: LocationInfo) => void;
}

const Explore: React.FC<ExploreProps> = ({ onBook, onPlanTrip, onShowLocation }) => {
  const [activeTab, setActiveTab] = useState<'MARKET' | 'FOOD' | 'DESTINATIONS'>('MARKET');
  const [filter, setFilter] = useState<BookingType | 'ALL'>('ALL');
  const [search, setSearch] = useState('');
  
  // Food recommendations state
  const [foodQuery, setFoodQuery] = useState('');
  const [foodResults, setFoodResults] = useState<any[]>([]);
  const [loadingFood, setLoadingFood] = useState(false);

  const filteredBookings = MOCK_BOOKINGS.filter(b => 
    (filter === 'ALL' || b.type === filter) &&
    (b.title.toLowerCase().includes(search.toLowerCase()) || b.location.toLowerCase().includes(search.toLowerCase()))
  );

  const handleSearchFood = async () => {
    if (!foodQuery) return;
    setLoadingFood(true);
    try {
      const results = await getFoodRecommendations(foodQuery, "local authentic cuisine");
      setFoodResults(results);
    } catch (e) {
      console.error(e);
      alert("Failed to fetch food recommendations.");
    } finally {
      setLoadingFood(false);
    }
  };

  return (
    <div className="pt-28 pb-20 px-6 max-w-7xl mx-auto min-h-screen">
      <div className="mb-12">
        <h1 className="text-4xl font-extrabold text-gray-900 mb-4 tracking-tight">Explore WanderSync</h1>
        <p className="text-gray-500 text-lg">One unified platform for transport, stays, and culinary experiences.</p>
      </div>

      {/* Main Tab Switcher */}
      <div className="flex gap-4 border-b border-gray-100 mb-10 overflow-x-auto no-scrollbar">
        {[
          { id: 'MARKET', label: 'Booking Marketplace', icon: '🎫' },
          { id: 'DESTINATIONS', label: 'Popular Places', icon: '📍' },
          { id: 'FOOD', label: 'Local Food Logic', icon: '🍱' },
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`flex items-center gap-2 pb-4 px-4 text-sm font-bold whitespace-nowrap transition-all border-b-2 ${
              activeTab === tab.id ? 'border-orange-500 text-orange-600' : 'border-transparent text-gray-400 hover:text-gray-600'
            }`}
          >
            <span>{tab.icon}</span> {tab.label}
          </button>
        ))}
      </div>

      {activeTab === 'MARKET' && (
        <div className="animate-in fade-in slide-in-from-left-4 duration-300">
          <div className="flex flex-col md:flex-row gap-6 mb-12 items-center justify-between">
            <div className="flex flex-wrap gap-2 bg-gray-100 p-1 rounded-2xl w-full md:w-auto">
              {['ALL', ...Object.values(BookingType)].map((type) => (
                <button
                  key={type}
                  onClick={() => setFilter(type as any)}
                  className={`px-5 py-2 rounded-xl text-sm font-bold transition-all ${
                    filter === type ? 'bg-white text-orange-500 shadow-sm' : 'text-gray-500 hover:text-gray-700'
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>

            <div className="w-full md:w-96 relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">🔍</span>
              <input 
                type="text" 
                placeholder="Search flights, hotels, or cities..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-12 pr-4 py-3 rounded-2xl bg-white border border-gray-100 focus:ring-2 focus:ring-orange-500 outline-none transition-all shadow-sm"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredBookings.length > 0 ? (
              filteredBookings.map((option) => (
                <BookingCard 
                  key={option.id} 
                  option={option} 
                  onSelect={onBook} 
                />
              ))
            ) : (
              <div className="col-span-full py-20 text-center">
                <h3 className="text-2xl font-bold text-gray-300">No results found for your search.</h3>
              </div>
            )}
          </div>
        </div>
      )}

      {activeTab === 'DESTINATIONS' && (
        <div className="animate-in fade-in slide-in-from-right-4 duration-300">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {LOCATIONS.map((loc) => (
              <div 
                key={loc.id} 
                className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden flex flex-col md:flex-row h-full group cursor-pointer hover:shadow-xl transition-all"
                onClick={() => onShowLocation(loc)}
              >
                <div className="md:w-1/2 h-64 md:h-auto overflow-hidden">
                  <img src={loc.image} alt={loc.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                </div>
                <div className="md:w-1/2 p-8 flex flex-col">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <span className="text-xs font-bold text-orange-500 uppercase tracking-widest">{loc.category}</span>
                      <h3 className="text-2xl font-bold text-gray-900 mt-1">{loc.name}</h3>
                    </div>
                    <div className="text-lg font-bold text-orange-500">⭐ {loc.rating}</div>
                  </div>
                  <p className="text-gray-500 text-sm mb-6 flex-1 line-clamp-3">{loc.description}</p>
                  <div className="flex items-center justify-between mt-auto">
                    <div className="flex -space-x-2">
                      {[1,2,3].map(i => <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-gray-200 flex items-center justify-center text-[10px] font-bold">👤</div>)}
                      <div className="w-8 h-8 rounded-full border-2 border-white bg-orange-100 text-orange-600 flex items-center justify-center text-[10px] font-bold">+12</div>
                    </div>
                    <span className="text-orange-500 font-bold hover:underline">View Details</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'FOOD' && (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-300">
          <div className="max-w-2xl mx-auto text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Discover Local Flavors</h2>
            <p className="text-gray-500 mb-8">AI-curated restaurant recommendations based on authentic local data.</p>
            <div className="flex gap-2">
              <input 
                type="text" 
                placeholder="Enter city (e.g. Kyoto, Japan)" 
                value={foodQuery}
                onChange={(e) => setFoodQuery(e.target.value)}
                className="flex-1 px-6 py-4 rounded-2xl bg-white border border-gray-100 focus:ring-2 focus:ring-orange-500 outline-none transition-all shadow-sm font-medium"
              />
              <button 
                onClick={handleSearchFood}
                disabled={loadingFood}
                className="px-8 py-4 gradient-bg text-white font-bold rounded-2xl shadow-lg hover:scale-105 active:scale-95 transition-all disabled:opacity-50"
              >
                {loadingFood ? 'Searching...' : 'Find Food'}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {foodResults.map((food, i) => (
              <div key={i} className="bg-white p-6 rounded-[2rem] shadow-sm border border-gray-100 hover:shadow-md transition-all group">
                <div className="flex justify-between items-start mb-4">
                  <div className="w-12 h-12 bg-orange-50 rounded-2xl flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">
                    {['🍱', '🍜', '🍕', '🥘', '🥙', '🍣'][i % 6]}
                  </div>
                  <span className="px-3 py-1 bg-green-50 text-green-600 text-xs font-bold rounded-full uppercase">
                    {food.priceRange}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-1">{food.name}</h3>
                <p className="text-orange-500 text-sm font-bold mb-3 uppercase tracking-widest">{food.cuisine}</p>
                <p className="text-gray-500 text-sm leading-relaxed mb-6 italic">"{food.reason}"</p>
                <button className="w-full py-3 bg-gray-50 text-gray-600 font-bold rounded-xl hover:bg-orange-50 hover:text-orange-500 transition-colors">
                  Reserve Table
                </button>
              </div>
            ))}
            {!loadingFood && foodResults.length === 0 && (
              <div className="col-span-full py-20 text-center opacity-40">
                <div className="text-6xl mb-4">🍴</div>
                <p className="text-gray-400 font-bold">Search a city to see top-rated local eats.</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Explore;
