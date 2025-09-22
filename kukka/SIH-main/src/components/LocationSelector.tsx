import React, { useState } from 'react';
import { MapPin, ChevronDown } from 'lucide-react';
import { Location } from '../types';

interface LocationSelectorProps {
  onLocationSelect: (location: Location) => void;
}

const LocationSelector: React.FC<LocationSelectorProps> = ({ onLocationSelect }) => {
  const [selectedDistrict, setSelectedDistrict] = useState('');
  const [isOpen, setIsOpen] = useState(false);

  const keralaDistricts = [
    'Thiruvananthapuram', 'Kollam', 'Pathanamthitta', 'Alappuzha',
    'Kottayam', 'Idukki', 'Ernakulam', 'Thrissur', 'Palakkad',
    'Malappuram', 'Kozhikode', 'Wayanad', 'Kannur', 'Kasaragod'
  ];

  const handleDistrictSelect = (district: string) => {
    setSelectedDistrict(district);
    setIsOpen(false);
    
    // Mock location data - in real app, would use geocoding
    const location: Location = {
      latitude: 10.8505,
      longitude: 76.2711,
      district,
      state: 'Kerala'
    };
    
    onLocationSelect(location);
  };

  const getCurrentLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const location: Location = {
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
            district: 'Current Location',
            state: 'Kerala'
          };
          onLocationSelect(location);
        },
        (error) => {
          console.error('Error getting location:', error);
          alert('Unable to get current location. Please select manually.');
        }
      );
    }
  };

  return (
    <div className="bg-white border-b border-gray-200 shadow-sm">
      <div className="container mx-auto px-4 py-4 max-w-4xl">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <MapPin className="w-5 h-5 text-green-600" />
            <span className="text-sm font-medium text-gray-700">
              Select your location for better recommendations
            </span>
          </div>
          
          <div className="flex items-center space-x-2">
            <button
              onClick={getCurrentLocation}
              className="px-3 py-1.5 text-sm bg-green-500 hover:bg-green-600 text-white rounded-lg transition-colors"
            >
              Use Current
            </button>
            
            <div className="relative">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="flex items-center space-x-2 px-3 py-1.5 text-sm bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <span>{selectedDistrict || 'Select District'}</span>
                <ChevronDown className="w-4 h-4" />
              </button>
              
              {isOpen && (
                <div className="absolute right-0 mt-1 w-48 bg-white border border-gray-200 rounded-lg shadow-lg z-10 max-h-60 overflow-y-auto">
                  {keralaDistricts.map((district) => (
                    <button
                      key={district}
                      onClick={() => handleDistrictSelect(district)}
                      className="w-full text-left px-3 py-2 text-sm hover:bg-gray-100 transition-colors"
                    >
                      {district}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LocationSelector;