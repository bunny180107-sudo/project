import React from 'react';
import { Menu, User, MapPin } from 'lucide-react';
import { UserProfile } from '../types';

interface HeaderProps {
  userProfile: UserProfile | null;
  onProfileEdit: () => void;
}

const Header: React.FC<HeaderProps> = ({ userProfile, onProfileEdit }) => {
  return (
    <header className="fixed top-0 left-0 right-0 bg-white shadow-sm z-50 border-b border-green-100">
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-green-600 rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-lg">🌱</span>
            </div>
            <div>
              <h1 className="text-lg font-bold text-gray-900">
                Digital Krishi Officer
              </h1>
              <p className="text-xs text-green-600">
                {userProfile?.language === 'malayalam' ? 'ഡിജിറ്റൽ കൃഷി ഓഫീസർ' : 'Your AI Farm Advisor'}
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            {userProfile?.district && (
              <div className="flex items-center space-x-1 text-sm text-gray-600">
                <MapPin className="w-4 h-4" />
                <span>{userProfile.district}</span>
              </div>
            )}
            
            <button
              onClick={onProfileEdit}
              className="p-2 rounded-full hover:bg-gray-100 transition-colors"
            >
              <User className="w-5 h-5 text-gray-600" />
            </button>
            
            <button className="p-2 rounded-full hover:bg-gray-100 transition-colors">
              <Menu className="w-5 h-5 text-gray-600" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;