
import React, { useState, useEffect } from 'react';
import { User, UserPreferences } from '../types';

interface ProfileProps {
  user: User | null;
  onUpdateUser: (user: User) => void;
}

const Profile: React.FC<ProfileProps> = ({ user, onUpdateUser }) => {
  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [preferences, setPreferences] = useState<UserPreferences>(() => {
    const saved = localStorage.getItem('wandersync_prefs');
    return saved ? JSON.parse(saved) : {
      dietary: [],
      pace: 'MODERATE',
      interests: ['Nature', 'Culture']
    };
  });

  useEffect(() => {
    localStorage.setItem('wandersync_prefs', JSON.stringify(preferences));
  }, [preferences]);

  const handleSave = () => {
    if (user) {
      onUpdateUser({ ...user, name, email });
      alert("Profile updated successfully!");
    }
  };

  const toggleInterest = (interest: string) => {
    setPreferences(prev => ({
      ...prev,
      interests: prev.interests.includes(interest)
        ? prev.interests.filter(i => i !== interest)
        : [...prev.interests, interest]
    }));
  };

  if (!user) {
    return (
      <div className="pt-32 pb-20 px-6 text-center min-h-screen">
        <h2 className="text-2xl font-bold text-gray-400">Please sign in to view your profile.</h2>
      </div>
    );
  }

  return (
    <div className="pt-28 pb-20 px-6 max-w-4xl mx-auto min-h-screen animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="mb-12">
        <h1 className="text-4xl font-extrabold text-gray-900 mb-2 tracking-tight">Profile Settings</h1>
        <p className="text-gray-500 text-lg">Manage your personal information and travel preferences.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
        {/* Sidebar */}
        <div className="md:col-span-1 space-y-8">
          <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-gray-100 flex flex-col items-center text-center">
            <div className="relative mb-6">
              <img src={user.avatar} className="w-32 h-32 rounded-full border-4 border-orange-50 bg-orange-100" alt={user.name} />
              <button className="absolute bottom-0 right-0 bg-white shadow-lg p-2 rounded-full text-orange-500 border border-gray-100">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
                </svg>
              </button>
            </div>
            <h3 className="text-xl font-bold text-gray-900">{name}</h3>
            <p className="text-gray-400 text-sm mb-6">{email}</p>
            <div className="w-full pt-6 border-t border-gray-50 flex justify-center gap-8">
              <div className="text-center">
                <span className="block text-xl font-bold text-gray-900">12</span>
                <span className="text-[10px] uppercase font-bold text-gray-400">Trips</span>
              </div>
              <div className="text-center">
                <span className="block text-xl font-bold text-gray-900">5</span>
                <span className="text-[10px] uppercase font-bold text-gray-400">Reviews</span>
              </div>
            </div>
          </div>

          <div className="bg-orange-50 p-6 rounded-[2rem] border border-orange-100">
            <h4 className="font-bold text-orange-600 mb-2 flex items-center gap-2">
              <span>🤖</span> AI Tip
            </h4>
            <p className="text-sm text-orange-600/70 leading-relaxed italic">
              "Keeping your interests updated helps me suggest more accurate destinations for you!"
            </p>
          </div>
        </div>

        {/* Main Form */}
        <div className="md:col-span-2 space-y-10">
          <section className="bg-white p-10 rounded-[2.5rem] shadow-sm border border-gray-100">
            <h3 className="text-xl font-bold text-gray-900 mb-8">Personal Information</h3>
            <div className="space-y-6">
              <div>
                <label className="block text-xs font-bold uppercase text-gray-400 mb-2">Display Name</label>
                <input 
                  type="text" 
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-5 py-4 rounded-2xl bg-gray-50 border-none focus:ring-2 focus:ring-orange-500 transition-all outline-none font-medium"
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase text-gray-400 mb-2">Email Address</label>
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-5 py-4 rounded-2xl bg-gray-50 border-none focus:ring-2 focus:ring-orange-500 transition-all outline-none font-medium"
                />
              </div>
            </div>
          </section>

          <section className="bg-white p-10 rounded-[2.5rem] shadow-sm border border-gray-100">
            <h3 className="text-xl font-bold text-gray-900 mb-8">Travel Interests</h3>
            <div className="flex flex-wrap gap-3">
              {['Nature', 'City Life', 'Historical', 'Beach', 'Foodie', 'Adventure', 'Relaxation', 'Luxury', 'Budget'].map(interest => (
                <button
                  key={interest}
                  onClick={() => toggleInterest(interest)}
                  className={`px-6 py-3 rounded-2xl text-sm font-bold transition-all ${
                    preferences.interests.includes(interest)
                      ? 'bg-orange-500 text-white shadow-lg shadow-orange-100'
                      : 'bg-gray-50 text-gray-400 hover:bg-gray-100'
                  }`}
                >
                  {interest}
                </button>
              ))}
            </div>

            <h3 className="text-xl font-bold text-gray-900 mb-8 mt-12">Travel Pace</h3>
            <div className="flex gap-4">
              {(['RELAXED', 'MODERATE', 'INTENSE'] as const).map(p => (
                <button
                  key={p}
                  onClick={() => setPreferences({ ...preferences, pace: p })}
                  className={`flex-1 py-4 rounded-2xl text-xs font-bold transition-all border ${
                    preferences.pace === p
                      ? 'bg-orange-50 border-orange-200 text-orange-600'
                      : 'bg-white border-gray-100 text-gray-400'
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
          </section>

          <button 
            onClick={handleSave}
            className="w-full py-5 gradient-bg text-white font-bold rounded-[2rem] shadow-xl hover:scale-[1.02] active:scale-95 transition-all text-lg"
          >
            Save All Changes
          </button>
        </div>
      </div>
    </div>
  );
};

export default Profile;
