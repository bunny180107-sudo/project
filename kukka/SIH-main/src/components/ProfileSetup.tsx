import React, { useState } from 'react';
import { User, Phone, MapPin, Wheat } from 'lucide-react';
import { UserProfile } from '../types';

interface ProfileSetupProps {
  onComplete: (profile: UserProfile) => void;
}

const ProfileSetup: React.FC<ProfileSetupProps> = ({ onComplete }) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    language: 'malayalam' as 'malayalam' | 'english',
    primaryCrops: [] as string[],
    farmSize: '',
    district: ''
  });

  const [currentStep, setCurrentStep] = useState(0);

  const keralaDistricts = [
    'Thiruvananthapuram', 'Kollam', 'Pathanamthitta', 'Alappuzha',
    'Kottayam', 'Idukki', 'Ernakulam', 'Thrissur', 'Palakkad',
    'Malappuram', 'Kozhikode', 'Wayanad', 'Kannur', 'Kasaragod'
  ];

  const commonCrops = [
    { malayalam: 'നെല്ല്', english: 'Rice' },
    { malayalam: 'തെങ്ങ്', english: 'Coconut' },
    { malayalam: 'റബ്ബർ', english: 'Rubber' },
    { malayalam: 'വാഴ', english: 'Banana' },
    { malayalam: 'കരിമ്പ്', english: 'Sugarcane' },
    { malayalam: 'കുരുമുളക്', english: 'Pepper' },
    { malayalam: 'ഏലം', english: 'Cardamom' },
    { malayalam: 'വെള്ളരി', english: 'Cucumber' },
    { malayalam: 'തക്കാളി', english: 'Tomato' },
    { malayalam: 'ഉള്ളി', english: 'Onion' }
  ];

  const farmSizes = [
    { malayalam: '1 ഏക്കറിൽ താഴെ', english: 'Less than 1 acre' },
    { malayalam: '1-5 ഏക്കർ', english: '1-5 acres' },
    { malayalam: '5-10 ഏക്കർ', english: '5-10 acres' },
    { malayalam: '10 ഏക്കറിൽ കൂടുതൽ', english: 'More than 10 acres' }
  ];

  const steps = [
    {
      title: formData.language === 'malayalam' ? 'വ്യക്തിഗത വിവരങ്ങൾ' : 'Personal Information',
      component: (
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              {formData.language === 'malayalam' ? 'പേര്' : 'Name'}
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
              className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              placeholder={formData.language === 'malayalam' ? 'നിങ്ങളുടെ പേര്' : 'Your name'}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              {formData.language === 'malayalam' ? 'ഫോൺ നമ്പർ' : 'Phone Number'}
            </label>
            <input
              type="tel"
              value={formData.phone}
              onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
              className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              placeholder="+91 9876543210"
            />
          </div>
        </div>
      )
    },
    {
      title: formData.language === 'malayalam' ? 'സ്ഥാനം' : 'Location',
      component: (
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              {formData.language === 'malayalam' ? 'ജില്ല' : 'District'}
            </label>
            <select
              value={formData.district}
              onChange={(e) => setFormData(prev => ({ ...prev, district: e.target.value }))}
              className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
            >
              <option value="">{formData.language === 'malayalam' ? 'ജില്ല തിരഞ്ഞെടുക്കൂ' : 'Select District'}</option>
              {keralaDistricts.map(district => (
                <option key={district} value={district}>{district}</option>
              ))}
            </select>
          </div>
        </div>
      )
    },
    {
      title: formData.language === 'malayalam' ? 'കാർഷിക വിവരങ്ങൾ' : 'Farm Information',
      component: (
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {formData.language === 'malayalam' ? 'പ്രധാന വിളകൾ' : 'Primary Crops'}
            </label>
            <div className="grid grid-cols-2 gap-2 max-h-40 overflow-y-auto">
              {commonCrops.map((crop, index) => (
                <label key={index} className="flex items-center space-x-2 p-2 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.primaryCrops.includes(crop.english)}
                    onChange={(e) => {
                      if (e.target.checked) {
                        setFormData(prev => ({ 
                          ...prev, 
                          primaryCrops: [...prev.primaryCrops, crop.english] 
                        }));
                      } else {
                        setFormData(prev => ({ 
                          ...prev, 
                          primaryCrops: prev.primaryCrops.filter(c => c !== crop.english) 
                        }));
                      }
                    }}
                    className="rounded"
                  />
                  <span className="text-sm">
                    {formData.language === 'malayalam' ? crop.malayalam : crop.english}
                  </span>
                </label>
              ))}
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              {formData.language === 'malayalam' ? 'കൃഷിഭൂമിയുടെ വലുപ്പം' : 'Farm Size'}
            </label>
            <select
              value={formData.farmSize}
              onChange={(e) => setFormData(prev => ({ ...prev, farmSize: e.target.value }))}
              className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
            >
              <option value="">{formData.language === 'malayalam' ? 'വലുപ്പം തിരഞ്ഞെടുക്കൂ' : 'Select Size'}</option>
              {farmSizes.map((size, index) => (
                <option key={index} value={size.english}>
                  {formData.language === 'malayalam' ? size.malayalam : size.english}
                </option>
              ))}
            </select>
          </div>
        </div>
      )
    }
  ];

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      onComplete(formData as UserProfile);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const isStepValid = () => {
    switch (currentStep) {
      case 0:
        return formData.name.trim() && formData.phone.trim();
      case 1:
        return formData.district.trim();
      case 2:
        return formData.primaryCrops.length > 0 && formData.farmSize.trim();
      default:
        return false;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl p-8 max-w-md w-full">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Wheat className="w-8 h-8 text-green-600" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Digital Krishi Officer</h1>
          <p className="text-gray-600">
            {formData.language === 'malayalam' ? 'ഡിജിറ്റൽ കൃഷി ഓഫീസർ' : 'Your AI Farm Advisor'}
          </p>
        </div>

        {/* Language Selection */}
        {currentStep === 0 && (
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">Language / ഭാഷ</label>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => setFormData(prev => ({ ...prev, language: 'malayalam' }))}
                className={`p-3 rounded-lg border transition-colors ${
                  formData.language === 'malayalam'
                    ? 'bg-green-500 text-white border-green-500'
                    : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
                }`}
              >
                മലയാളം
              </button>
              <button
                onClick={() => setFormData(prev => ({ ...prev, language: 'english' }))}
                className={`p-3 rounded-lg border transition-colors ${
                  formData.language === 'english'
                    ? 'bg-green-500 text-white border-green-500'
                    : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
                }`}
              >
                English
              </button>
            </div>
          </div>
        )}

        {/* Progress Bar */}
        <div className="mb-6">
          <div className="flex items-center justify-between text-sm text-gray-500 mb-2">
            <span>{formData.language === 'malayalam' ? 'ഘട്ടം' : 'Step'} {currentStep + 1} of {steps.length}</span>
            <span>{Math.round(((currentStep + 1) / steps.length) * 100)}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className="bg-green-500 h-2 rounded-full transition-all duration-300"
              style={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
            />
          </div>
        </div>

        {/* Current Step */}
        <div className="mb-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">
            {steps[currentStep].title}
          </h2>
          {steps[currentStep].component}
        </div>

        {/* Navigation */}
        <div className="flex justify-between">
          <button
            onClick={handlePrevious}
            disabled={currentStep === 0}
            className="px-4 py-2 text-gray-600 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {formData.language === 'malayalam' ? 'പിന്നോട്ട്' : 'Previous'}
          </button>
          <button
            onClick={handleNext}
            disabled={!isStepValid()}
            className="px-6 py-2 bg-green-500 hover:bg-green-600 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-lg transition-colors"
          >
            {currentStep === steps.length - 1 
              ? (formData.language === 'malayalam' ? 'പൂർത്തിയാക്കൂ' : 'Complete')
              : (formData.language === 'malayalam' ? 'അടുത്തത്' : 'Next')
            }
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProfileSetup;