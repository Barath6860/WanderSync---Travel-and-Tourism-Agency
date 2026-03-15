
import React, { useState } from 'react';
import { LocationInfo, Review } from '../types';

interface LocationModalProps {
  location: LocationInfo | null;
  onClose: () => void;
  onPlanTrip: (destination: string) => void;
  onAddReview?: (locationId: string, review: Review) => void;
}

const LocationModal: React.FC<LocationModalProps> = ({ location, onClose, onPlanTrip, onAddReview }) => {
  const [newComment, setNewComment] = useState('');
  const [newRating, setNewRating] = useState(5);

  if (!location) return null;

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim()) return;
    
    const review: Review = {
      id: Math.random().toString(36).substr(2, 9),
      user: "Current User", // In a real app, this would be the logged-in user's name
      rating: newRating,
      comment: newComment,
      date: new Date().toISOString().split('T')[0]
    };

    onAddReview?.(location.id, review);
    setNewComment('');
    alert("Review submitted! Thank you for sharing your experience.");
  };

  const handleShare = (platform: string) => {
    const url = window.location.href;
    const text = `Check out ${location.name} on WanderSync!`;
    
    switch(platform) {
      case 'twitter':
        window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`);
        break;
      case 'facebook':
        window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`);
        break;
      case 'copy':
        navigator.clipboard.writeText(url);
        alert("Link copied to clipboard!");
        break;
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-md" onClick={onClose}></div>
      <div className="relative w-full max-w-5xl bg-white rounded-[2.5rem] shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300 max-h-[90vh] flex flex-col md:flex-row">
        
        {/* Image Section */}
        <div className="md:w-1/2 h-64 md:h-auto relative shrink-0">
          <img src={location.image} alt={location.name} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
          <div className="absolute bottom-8 left-8 right-8 text-white">
            <span className="glass px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest mb-2 inline-block">
              {location.category}
            </span>
            <h2 className="text-4xl font-extrabold leading-tight">{location.name}</h2>
          </div>
        </div>

        {/* Info Section */}
        <div className="md:w-1/2 p-8 md:p-12 overflow-y-auto bg-white flex flex-col no-scrollbar">
          <div className="flex justify-between items-center mb-8">
            <div className="flex items-center gap-3">
              <span className="text-orange-500 font-bold text-3xl">⭐ {location.rating}</span>
              <div className="text-gray-400 text-sm">
                <span className="block font-bold text-gray-900">{location.reviews.length} Verified Reviews</span>
                Travelers' Choice 2024
              </div>
            </div>
            <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition-colors bg-gray-50 p-2 rounded-full">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <div className="prose prose-sm text-gray-600 mb-10">
            <p className="text-lg leading-relaxed text-gray-500">{location.description}</p>
          </div>

          {/* Social Share Bar */}
          <div className="mb-10 p-6 bg-gray-50 rounded-3xl border border-gray-100 flex items-center justify-between">
            <span className="text-sm font-bold text-gray-400 uppercase tracking-widest">Share this spot</span>
            <div className="flex gap-3">
              <button onClick={() => handleShare('twitter')} className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm hover:text-blue-400 transition-colors">𝕏</button>
              <button onClick={() => handleShare('facebook')} className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm hover:text-blue-600 transition-colors">f</button>
              <button onClick={() => handleShare('copy')} className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm hover:text-orange-500 transition-colors">🔗</button>
            </div>
          </div>

          <div className="mb-10">
            <h4 className="text-sm font-bold text-gray-900 uppercase tracking-widest mb-4">Top Amenities</h4>
            <div className="flex flex-wrap gap-2">
              {location.amenities.map((amenity, idx) => (
                <span key={idx} className="bg-orange-50 text-orange-600 px-4 py-2 rounded-xl text-sm font-medium border border-orange-100 flex items-center gap-2">
                  <span className="text-lg">✨</span> {amenity}
                </span>
              ))}
            </div>
          </div>

          {/* Community Reviews Section */}
          <div className="mb-10">
            <div className="flex justify-between items-center mb-6">
              <h4 className="text-sm font-bold text-gray-900 uppercase tracking-widest">Traveler Feed</h4>
              <span className="text-xs text-orange-500 font-bold">Write a Review</span>
            </div>
            
            <div className="space-y-4 mb-8">
              {location.reviews.length > 0 ? (
                location.reviews.map((review) => (
                  <div key={review.id} className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
                    <div className="flex justify-between items-center mb-3">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-orange-100 text-orange-500 flex items-center justify-center text-xs font-bold">
                          {review.user[0]}
                        </div>
                        <span className="font-bold text-gray-800 text-sm">{review.user}</span>
                      </div>
                      <span className="text-orange-500 text-xs font-bold bg-orange-50 px-2 py-1 rounded-lg">{'★'.repeat(review.rating)}</span>
                    </div>
                    <p className="text-sm text-gray-500 leading-relaxed">"{review.comment}"</p>
                    <span className="text-[10px] text-gray-300 mt-3 block uppercase font-bold tracking-tighter">{review.date}</span>
                  </div>
                ))
              ) : (
                <p className="text-sm text-gray-400 italic">No reviews yet. Be the first to visit!</p>
              )}
            </div>

            {/* Post Review Form */}
            <form onSubmit={handleSubmitReview} className="bg-gray-50 p-6 rounded-3xl border border-gray-100">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-xs font-bold text-gray-400 uppercase">Rate your stay:</span>
                <div className="flex gap-1">
                  {[1,2,3,4,5].map(star => (
                    <button 
                      key={star} 
                      type="button" 
                      onClick={() => setNewRating(star)}
                      className={`text-xl transition-colors ${star <= newRating ? 'text-orange-500' : 'text-gray-200'}`}
                    >
                      ★
                    </button>
                  ))}
                </div>
              </div>
              <textarea 
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                placeholder="Share details of your own experience..."
                className="w-full p-4 rounded-2xl bg-white border border-gray-100 text-sm focus:ring-2 focus:ring-orange-500 outline-none transition-all h-24 resize-none mb-4"
              />
              <button type="submit" className="w-full py-3 bg-white border border-orange-100 text-orange-500 font-bold rounded-2xl hover:bg-orange-50 transition-colors">
                Post Review 🚀
              </button>
            </form>
          </div>

          <div className="mt-auto pt-6 flex gap-4">
            <button 
              onClick={() => onPlanTrip(location.name)}
              className="flex-1 py-4 gradient-bg text-white font-bold rounded-2xl shadow-xl hover:scale-[1.02] active:scale-95 transition-transform flex items-center justify-center gap-3"
            >
              <span className="text-xl">🤖</span> Plan Trip with AI
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LocationModal;
