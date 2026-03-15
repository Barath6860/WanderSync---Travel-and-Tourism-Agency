
import React from 'react';
import { BookingOption, BookingType } from '../types';

interface BookingCardProps {
  option: BookingOption;
  onSelect: (option: BookingOption) => void;
  hideButton?: boolean;
}

const BookingCard: React.FC<BookingCardProps> = ({ option, onSelect, hideButton = false }) => {
  const getTypeIcon = (type: BookingType) => {
    switch (type) {
      case BookingType.FLIGHT: return '✈️';
      case BookingType.TRAIN: return '🚄';
      case BookingType.BUS: return '🚌';
      case BookingType.STAY: return '🏨';
      default: return '🎟️';
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow group flex flex-col h-full">
      <div className="relative h-48 overflow-hidden shrink-0">
        <img 
          src={option.image} 
          alt={option.title} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
        />
        <div className="absolute top-4 left-4 glass px-3 py-1 rounded-full text-sm font-bold flex items-center gap-1 shadow-sm">
          {getTypeIcon(option.type)} {option.type}
        </div>
      </div>
      <div className="p-5 flex flex-col flex-1">
        <div className="flex justify-between items-start mb-2">
          <h3 className="font-bold text-lg text-gray-800 leading-tight group-hover:text-orange-600 transition-colors">{option.title}</h3>
          <div className="flex items-center text-orange-500 font-bold bg-orange-50 px-2 py-0.5 rounded-lg text-sm">
            <span className="text-xs mr-1">⭐</span> {option.rating}
          </div>
        </div>
        <p className="text-sm text-gray-500 mb-4">{option.provider} • {option.location}</p>
        
        <div className="flex flex-wrap gap-2 mb-4">
          {option.details.map((detail, idx) => (
            <span key={idx} className="text-[10px] uppercase tracking-wider font-bold bg-gray-50 text-gray-400 px-2 py-1 rounded">
              {detail}
            </span>
          ))}
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-gray-50 mt-auto">
          <div>
            <span className="text-xs text-gray-400 block uppercase font-bold tracking-tighter">Total Price</span>
            <span className="text-xl font-bold text-gray-900">${option.price}</span>
            <span className="text-xs text-gray-500 ml-1">{option.currency}</span>
          </div>
          {!hideButton && (
            <button 
              onClick={() => onSelect(option)}
              className="px-6 py-2 rounded-xl bg-orange-500 text-white font-bold hover:bg-orange-600 transition-colors shadow-lg shadow-orange-100 active:scale-95"
            >
              Book Now
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default BookingCard;
