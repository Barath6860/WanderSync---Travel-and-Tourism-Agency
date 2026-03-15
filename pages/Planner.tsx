
import React, { useState } from 'react';
import { generateItinerary } from '../services/geminiService';
import { TripPlan } from '../types';

const Planner: React.FC = () => {
  const [destination, setDestination] = useState('');
  const [duration, setDuration] = useState(3);
  const [budget, setBudget] = useState('MID');
  const [preferences, setPreferences] = useState('');
  const [loading, setLoading] = useState(false);
  const [plan, setPlan] = useState<TripPlan | null>(null);
  const [error, setError] = useState('');

  const handleGenerate = async () => {
    if (!destination) return alert('Please enter a destination');
    setLoading(true);
    setError('');
    try {
      const result = await generateItinerary(destination, duration, budget, preferences);
      setPlan(result);
    } catch (err) {
      setError('Something went wrong. Ensure your API Key is set correctly.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="pt-28 pb-20 px-6 max-w-7xl mx-auto min-h-screen">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4 tracking-tight">AI Trip Architect</h1>
        <p className="text-gray-500 max-w-2xl mx-auto text-lg font-medium">
          Let our advanced intelligence build your perfect itinerary in seconds. 
          Optimized for foreigners and budget-conscious families.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Input Panel */}
        <div className="lg:col-span-1">
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 sticky top-28">
            <h3 className="text-xl font-bold mb-6 text-gray-800 flex items-center gap-2">
              <span className="text-2xl">🛠️</span> Configure Trip
            </h3>
            
            <div className="space-y-6">
              <div>
                <label className="block text-xs font-bold uppercase text-gray-400 mb-2">Destination</label>
                <input 
                  type="text" 
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  placeholder="e.g. Bali, Indonesia"
                  className="w-full px-4 py-3 rounded-xl bg-gray-50 border-none focus:ring-2 focus:ring-orange-500 transition-all outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-gray-400 mb-2">Duration (Days)</label>
                <input 
                  type="number" 
                  min="1"
                  max="14"
                  value={duration}
                  onChange={(e) => setDuration(parseInt(e.target.value))}
                  className="w-full px-4 py-3 rounded-xl bg-gray-50 border-none focus:ring-2 focus:ring-orange-500 transition-all outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-gray-400 mb-2">Budget Level</label>
                <div className="flex gap-2">
                  {['BUDGET', 'MID', 'LUXURY'].map((b) => (
                    <button
                      key={b}
                      onClick={() => setBudget(b)}
                      className={`flex-1 py-2 rounded-lg text-xs font-bold transition-all ${
                        budget === b ? 'bg-orange-500 text-white shadow-md' : 'bg-gray-100 text-gray-500'
                      }`}
                    >
                      {b}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-gray-400 mb-2">Preferences / Interests</label>
                <textarea 
                  value={preferences}
                  onChange={(e) => setPreferences(e.target.value)}
                  placeholder="e.g. Vegetarian food, focus on nature, kid-friendly activities"
                  className="w-full px-4 py-3 rounded-xl bg-gray-50 border-none focus:ring-2 focus:ring-orange-500 transition-all outline-none h-32 resize-none"
                />
              </div>

              <button 
                onClick={handleGenerate}
                disabled={loading}
                className="w-full py-4 gradient-bg text-white font-bold rounded-2xl shadow-lg shadow-orange-100 hover:scale-[1.02] transition-transform disabled:opacity-50"
              >
                {loading ? 'Thinking...' : 'Generate Itinerary ✨'}
              </button>
            </div>
          </div>
        </div>

        {/* Results Panel */}
        <div className="lg:col-span-2">
          {loading ? (
            <div className="bg-white rounded-3xl p-12 text-center shadow-sm border border-gray-100 h-full flex flex-col items-center justify-center">
              <div className="w-16 h-16 border-4 border-orange-500 border-t-transparent rounded-full animate-spin mb-6"></div>
              <h3 className="text-2xl font-bold text-gray-800 mb-2">Architecting Your Journey...</h3>
              <p className="text-gray-500">Curating the best local spots and optimizing routes.</p>
            </div>
          ) : plan ? (
            <div className="space-y-8 animate-in slide-in-from-bottom-6 duration-500">
              <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
                  <div>
                    <h2 className="text-3xl font-extrabold text-gray-900">{plan.destination}</h2>
                    <p className="text-gray-500">{plan.duration} Days • {plan.budget} Experience</p>
                  </div>
                  <button className="px-6 py-2 rounded-xl bg-orange-100 text-orange-600 font-bold text-sm flex items-center gap-2 hover:bg-orange-200 transition-all">
                    <span>💾</span> Save Itinerary
                  </button>
                </div>

                <div className="space-y-6">
                  {plan.itinerary.map((item, idx) => (
                    <div key={idx} className="flex gap-4 group">
                      <div className="flex flex-col items-center">
                        <div className="w-4 h-4 rounded-full bg-orange-500 border-4 border-orange-100"></div>
                        <div className="flex-1 w-0.5 bg-gray-100 mt-2"></div>
                      </div>
                      <div className="flex-1 pb-8">
                        <span className="text-xs font-bold text-orange-500 uppercase tracking-widest">{item.time}</span>
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mt-1">
                          <h4 className="text-lg font-bold text-gray-800 group-hover:text-orange-500 transition-colors">{item.activity}</h4>
                          <span className="text-sm font-bold bg-green-50 text-green-600 px-3 py-1 rounded-full">{item.cost}</span>
                        </div>
                        <p className="text-sm text-gray-500 mt-1 flex items-center gap-1">
                          📍 {item.location}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-8 pt-8 border-t border-gray-50">
                  <h4 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-4">Pro Recommendations</h4>
                  <div className="flex flex-wrap gap-2">
                    {plan.recommendations.map((rec, i) => (
                      <span key={i} className="px-4 py-2 bg-gray-50 text-gray-600 text-sm font-medium rounded-xl border border-gray-100">
                        💡 {rec}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-orange-50/50 rounded-3xl p-12 border-2 border-dashed border-orange-200 h-full flex flex-col items-center justify-center text-center">
              <div className="text-6xl mb-6 grayscale opacity-50">🌍</div>
              <h3 className="text-2xl font-bold text-gray-400 mb-2">Ready to explore?</h3>
              <p className="text-gray-400 max-w-sm">Fill out the form to generate your AI-optimized travel experience.</p>
              {error && <p className="mt-4 text-red-500 font-medium">⚠️ {error}</p>}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Planner;
