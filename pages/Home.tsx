
import React, { useState, useEffect } from 'react';
import { LOCATIONS } from '../constants';
import { LocationInfo, User } from '../types';
import { getPersonalizedRecommendations } from '../services/geminiService';

interface HomeProps {
  onNavigate: (page: string) => void;
  onShowLocation: (loc: LocationInfo) => void;
  user: User | null;
}

const Home: React.FC<HomeProps> = ({ onNavigate, onShowLocation, user }) => {
  const [recommendations, setRecommendations] = useState<any[]>([]);
  const [loadingRecs, setLoadingRecs] = useState(false);

  useEffect(() => {
    if (user) {
      setLoadingRecs(true);
      // Simulate calling personalized rec engine
      getPersonalizedRecommendations("I love nature, budget travel, and authentic Asian food")
        .then(res => setRecommendations(res))
        .catch(err => console.error(err))
        .finally(() => setLoadingRecs(false));
    }
  }, [user]);

  return (
    <div className="animate-in fade-in duration-700">
      {/* Hero Section */}
      <header className="relative h-[85vh] flex items-center justify-center text-white overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&q=80')] bg-cover bg-center scale-105 animate-pulse-slow">
          <div className="absolute inset-0 bg-black/40"></div>
        </div>
        
        <div className="relative z-10 text-center max-w-4xl px-6">
          <div className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full mb-8 animate-bounce-slow">
            <span className="w-2 h-2 rounded-full bg-green-400"></span>
            <span className="text-xs font-bold uppercase tracking-widest">Join 50k+ travelers today</span>
          </div>
          <h1 className="text-5xl md:text-8xl font-extrabold mb-8 leading-tight tracking-tighter">
            WanderSync <br />
            <span className="text-orange-400">Simplified.</span>
          </h1>
          <p className="text-xl md:text-2xl mb-12 text-gray-200 font-medium max-w-2xl mx-auto leading-relaxed">
            The world's first unified platform combining transport, stays, and AI logic into one gorgeous dashboard.
          </p>
          
          <div className="glass p-5 rounded-[2.5rem] flex flex-col md:flex-row gap-4 items-center shadow-2xl max-w-3xl mx-auto border-white/20">
            <div className="flex-1 w-full relative">
              <span className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-400 text-xl">📍</span>
              <input 
                type="text" 
                placeholder="Where's your heart taking you?" 
                className="w-full pl-14 pr-4 py-5 rounded-[1.8rem] bg-white text-gray-800 placeholder-gray-400 focus:ring-4 focus:ring-orange-500/20 outline-none transition-all font-semibold"
              />
            </div>
            <button 
              onClick={() => onNavigate('explore')}
              className="w-full md:w-auto px-12 py-5 gradient-bg rounded-[1.8rem] font-bold text-lg hover:shadow-2xl transition-all hover:scale-105 active:scale-95"
            >
              Explore Now
            </button>
          </div>
        </div>
      </header>

      {/* Personalized Recommendations Section (Only for Logged In Users) */}
      {user && (
        <section className="py-24 px-6 max-w-7xl mx-auto animate-in slide-in-from-bottom-8 duration-1000">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-4xl font-extrabold text-gray-900 mb-2 tracking-tight">For You, {user.name.split(' ')[0]} 🤖</h2>
              <p className="text-gray-500 text-lg">AI-picked destinations based on your preferences and history.</p>
            </div>
            <button className="hidden md:flex items-center gap-2 text-orange-500 font-bold px-4 py-2 rounded-xl bg-orange-50">
              Refresh Feed ✨
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {loadingRecs ? (
              [1,2,3,4].map(i => <div key={i} className="h-64 bg-gray-100 rounded-[2rem] animate-pulse"></div>)
            ) : recommendations.map((rec, i) => (
              <div key={i} className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm hover:shadow-xl transition-all group relative overflow-hidden">
                <div className="absolute top-0 right-0 w-24 h-24 bg-orange-50 rounded-bl-[4rem] -mr-8 -mt-8 group-hover:scale-150 transition-transform"></div>
                <div className="relative z-10">
                  <div className="text-4xl mb-4">🌍</div>
                  <h3 className="text-xl font-extrabold text-gray-900 mb-2">{rec.name}</h3>
                  <div className="inline-block px-3 py-1 bg-green-50 text-green-600 rounded-full text-xs font-bold mb-4">
                    {rec.matchScore}% Match
                  </div>
                  <p className="text-sm text-gray-500 leading-relaxed italic mb-6">"{rec.reason}"</p>
                  <button onClick={() => onNavigate('explore')} className="text-orange-500 font-bold text-sm hover:underline">Explore Marketplace →</button>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Featured Locations */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-4">
          <div className="max-w-xl">
            <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4 tracking-tight leading-tight">Trending Globally</h2>
            <p className="text-gray-500 text-lg">Our community's favorite picks for this season. Handpicked for quality and value.</p>
          </div>
          <button 
            onClick={() => onNavigate('explore')}
            className="px-8 py-3 bg-white border border-gray-100 rounded-2xl text-gray-800 font-bold hover:shadow-md transition-all flex items-center gap-3"
          >
            Browse All Marketplace 🎟️
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {LOCATIONS.slice(0, 3).map((loc) => (
            <div 
              key={loc.id} 
              className="group cursor-pointer"
              onClick={() => onShowLocation(loc)}
            >
              <div className="relative h-[32rem] rounded-[3rem] overflow-hidden shadow-2xl mb-6">
                <img 
                  src={loc.image} 
                  alt={loc.name} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent"></div>
                <div className="absolute bottom-0 left-0 right-0 p-10">
                  <div className="flex items-center gap-2 mb-4">
                    <div className="glass px-3 py-1 rounded-full text-[10px] font-bold text-white uppercase tracking-widest">
                      {loc.category}
                    </div>
                    <div className="bg-orange-500 px-3 py-1 rounded-full text-[10px] font-bold text-white uppercase tracking-widest">
                      🔥 Top Choice
                    </div>
                  </div>
                  <h3 className="text-4xl font-extrabold text-white mb-2 tracking-tight">{loc.name}</h3>
                  <div className="flex items-center text-orange-400 text-lg font-bold gap-4">
                    <span>⭐ {loc.rating}</span>
                    <span className="text-white/40 text-sm font-medium">Starting ${loc.priceLevel === 'BUDGET' ? '40' : loc.priceLevel === 'MID' ? '120' : '400'}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Community / Social Proof Section */}
      <section className="py-24 bg-gray-900 text-white overflow-hidden relative">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-extrabold mb-6 tracking-tight">Community Stories</h2>
            <p className="text-gray-400 text-xl max-w-2xl mx-auto">See how families and solo travelers are syncing their worlds with WanderSync.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { name: "@travel_sarah", text: "Finally a platform that doesn't make me cry when booking multiple transport legs! ❤️", img: "https://i.pravatar.cc/150?u=sarah" },
              { name: "@nomad_mike", text: "The AI Planner actually suggested a hidden temple in Kyoto I've never seen online.", img: "https://i.pravatar.cc/150?u=mike" },
              { name: "@family_trips", text: "Best budget options for a family of five. The interface is just so satisfying to use.", img: "https://i.pravatar.cc/150?u=family" },
              { name: "@global_jen", text: "Synced my flight, hotel, and local food stops in 10 minutes. Game changer.", img: "https://i.pravatar.cc/150?u=jen" }
            ].map((story, i) => (
              <div key={i} className="bg-white/5 backdrop-blur-md p-8 rounded-[2rem] border border-white/10 hover:bg-white/10 transition-all cursor-default group">
                <div className="flex items-center gap-4 mb-6">
                  <img src={story.img} className="w-12 h-12 rounded-full border-2 border-orange-500" alt={story.name} />
                  <span className="font-bold text-orange-400">{story.name}</span>
                </div>
                <p className="text-gray-300 leading-relaxed italic">"{story.text}"</p>
                <div className="mt-8 flex gap-1 opacity-40 group-hover:opacity-100 transition-opacity">
                  {[1,2,3,4,5].map(s => <span key={s} className="text-orange-500">★</span>)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Platform Banner (Already in file, slightly refined) */}
      <section className="bg-orange-50 py-32 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-20">
          <div className="flex-1">
            <span className="text-orange-600 font-bold uppercase tracking-widest text-sm block mb-4">The Unified Vision</span>
            <h2 className="text-4xl md:text-6xl font-extrabold text-gray-900 mb-8 leading-tight tracking-tight">
              One Dashboard. <br />Infinite Adventures.
            </h2>
            <p className="text-gray-600 text-xl mb-10 leading-relaxed max-w-xl">
              Forget the "tab fatigue". We've engineered the perfect interface to bridge the gap between dreaming and doing.
            </p>
            <div className="grid grid-cols-2 gap-8 mb-12">
              <div className="flex items-center gap-4 group">
                <div className="w-14 h-14 bg-white rounded-3xl flex items-center justify-center text-2xl shadow-xl group-hover:scale-110 transition-transform">🚂</div>
                <div className="flex flex-col">
                  <span className="font-bold text-gray-900">Multi-modal</span>
                  <span className="text-xs text-gray-400">All transport types</span>
                </div>
              </div>
              <div className="flex items-center gap-4 group">
                <div className="w-14 h-14 bg-white rounded-3xl flex items-center justify-center text-2xl shadow-xl group-hover:scale-110 transition-transform">🏠</div>
                <div className="flex flex-col">
                  <span className="font-bold text-gray-900">Curated Stays</span>
                  <span className="text-xs text-gray-400">Verified properties</span>
                </div>
              </div>
              <div className="flex items-center gap-4 group">
                <div className="w-14 h-14 bg-white rounded-3xl flex items-center justify-center text-2xl shadow-xl group-hover:scale-110 transition-transform">🤖</div>
                <div className="flex flex-col">
                  <span className="font-bold text-gray-900">AI Brain</span>
                  <span className="text-xs text-gray-400">Optimized routes</span>
                </div>
              </div>
              <div className="flex items-center gap-4 group">
                <div className="w-14 h-14 bg-white rounded-3xl flex items-center justify-center text-2xl shadow-xl group-hover:scale-110 transition-transform">🍱</div>
                <div className="flex flex-col">
                  <span className="font-bold text-gray-900">Local Eats</span>
                  <span className="text-xs text-gray-400">Authentic logic</span>
                </div>
              </div>
            </div>
            <button 
              onClick={() => onNavigate('planner')}
              className="px-12 py-5 gradient-bg text-white rounded-[1.8rem] font-bold shadow-2xl shadow-orange-200 hover:scale-105 transition-all text-lg"
            >
              Start AI Planning
            </button>
          </div>
          <div className="flex-1 relative">
            <div className="absolute -inset-10 bg-gradient-to-tr from-orange-500/30 to-red-500/30 rounded-full blur-[100px] animate-pulse"></div>
            <img 
              src="https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&q=80" 
              className="rounded-[4rem] shadow-2xl relative z-10 w-full object-cover h-[45rem] border-8 border-white" 
              alt="Travel Planning"
            />
            <div className="absolute -bottom-10 -left-10 glass p-8 rounded-[2rem] z-20 shadow-2xl border-white animate-in slide-in-from-left-10 duration-1000">
               <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center text-white text-xl">✓</div>
                  <div>
                    <span className="block font-bold text-gray-900">Trip Confirmed</span>
                    <span className="text-xs text-gray-400 font-bold uppercase tracking-widest">WanderSync Verified</span>
                  </div>
               </div>
               <div className="flex -space-x-3">
                 {[1,2,3,4].map(i => <img key={i} className="w-10 h-10 rounded-full border-2 border-white" src={`https://i.pravatar.cc/100?u=${i}`} />)}
                 <div className="w-10 h-10 rounded-full border-2 border-white bg-gray-100 flex items-center justify-center text-[10px] font-bold text-gray-400">+5</div>
               </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
