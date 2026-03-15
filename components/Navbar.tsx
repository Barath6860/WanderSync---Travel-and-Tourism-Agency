
import React, { useState } from 'react';
import { User } from '../types';

interface NavbarProps {
  onNavigate: (page: string) => void;
  currentPage: string;
  user: User | null;
  onSignInClick: () => void;
  onSignOut: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ onNavigate, currentPage, user, onSignInClick, onSignOut }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'explore', label: 'Explore' },
    { id: 'planner', label: 'AI Planner' },
    { id: 'bookings', label: 'My Trips' }
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass px-6 py-4 flex items-center justify-between shadow-sm">
      <div 
        className="flex items-center space-x-2 cursor-pointer"
        onClick={() => onNavigate('home')}
      >
        <div className="w-10 h-10 gradient-bg rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg">
          W
        </div>
        <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-orange-500 to-red-600">
          WanderSync
        </span>
      </div>

      {/* Desktop Links */}
      <div className="hidden md:flex items-center space-x-8">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onNavigate(item.id)}
            className={`text-sm font-semibold transition-colors ${
              currentPage === item.id ? 'text-orange-500' : 'text-gray-600 hover:text-orange-400'
            }`}
          >
            {item.label}
          </button>
        ))}

        {user ? (
          <div className="relative">
            <button 
              onClick={() => setShowProfileMenu(!showProfileMenu)}
              className="flex items-center gap-2 p-1 pr-3 rounded-full hover:bg-gray-50 transition-colors"
            >
              <img src={user.avatar} alt={user.name} className="w-8 h-8 rounded-full shadow-sm bg-orange-100" />
              <span className="text-sm font-bold text-gray-700">{user.name.split(' ')[0]}</span>
            </button>

            {showProfileMenu && (
              <>
                <div className="fixed inset-0 z-[-1]" onClick={() => setShowProfileMenu(false)}></div>
                <div className="absolute top-full right-0 mt-2 w-48 bg-white rounded-2xl shadow-xl border border-gray-100 p-2 animate-in fade-in slide-in-from-top-2">
                  <button 
                    onClick={() => {
                      onNavigate('profile');
                      setShowProfileMenu(false);
                    }}
                    className="w-full text-left px-4 py-2 text-sm font-medium text-gray-600 hover:bg-gray-50 hover:text-orange-500 rounded-xl"
                  >
                    Profile Settings
                  </button>
                  <button 
                    onClick={() => {
                      onSignOut();
                      setShowProfileMenu(false);
                    }}
                    className="w-full text-left px-4 py-2 text-sm font-bold text-red-500 hover:bg-red-50 rounded-xl"
                  >
                    Sign Out
                  </button>
                </div>
              </>
            )}
          </div>
        ) : (
          <button 
            onClick={onSignInClick}
            className="px-6 py-2 rounded-full gradient-bg text-white text-sm font-bold shadow-md hover:scale-105 transition-transform"
          >
            Sign In
          </button>
        )}
      </div>

      {/* Mobile Toggle */}
      <button 
        className="md:hidden p-2 text-gray-600"
        onClick={() => setIsOpen(!isOpen)}
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
        </svg>
      </button>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="absolute top-full left-0 right-0 bg-white border-b border-gray-100 p-6 flex flex-col space-y-4 md:hidden shadow-xl animate-in fade-in slide-in-from-top-4">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                onNavigate(item.id);
                setIsOpen(false);
              }}
              className={`text-lg font-bold text-left ${
                currentPage === item.id ? 'text-orange-500' : 'text-gray-600'
              }`}
            >
              {item.label}
            </button>
          ))}
          <div className="pt-4 border-t border-gray-50">
            {user ? (
              <div className="flex flex-col gap-4">
                <div className="flex items-center gap-3">
                  <img src={user.avatar} className="w-10 h-10 rounded-full" />
                  <span className="font-bold text-gray-900">{user.name}</span>
                </div>
                <button 
                  onClick={() => {
                    onNavigate('profile');
                    setIsOpen(false);
                  }}
                  className="w-full py-3 text-center text-orange-500 font-bold bg-orange-50 rounded-xl"
                >
                  Profile Settings
                </button>
                <button 
                  onClick={() => {
                    onSignOut();
                    setIsOpen(false);
                  }}
                  className="w-full py-3 text-center text-red-500 font-bold bg-red-50 rounded-xl"
                >
                  Sign Out
                </button>
              </div>
            ) : (
              <button 
                onClick={() => {
                  onSignInClick();
                  setIsOpen(false);
                }}
                className="w-full py-3 rounded-xl gradient-bg text-white font-bold"
              >
                Sign In
              </button>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
