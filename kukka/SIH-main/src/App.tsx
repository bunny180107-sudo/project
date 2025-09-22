import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import ChatInterface from './components/ChatInterface';
import QueryInput from './components/QueryInput';
import LocationSelector from './components/LocationSelector';
import ProfileSetup from './components/ProfileSetup';
import { Message, UserProfile, Location } from './types';
import { getStoredProfile, storeProfile } from './utils/storage';

function App() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [currentLocation, setCurrentLocation] = useState<Location | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [showProfileSetup, setShowProfileSetup] = useState(false);

  useEffect(() => {
    const profile = getStoredProfile();
    if (profile) {
      setUserProfile(profile);
    } else {
      setShowProfileSetup(true);
    }
  }, []);

  const handleProfileComplete = (profile: UserProfile) => {
    setUserProfile(profile);
    storeProfile(profile);
    setShowProfileSetup(false);
    
    // Add welcome message
    setMessages([{
      id: Date.now().toString(),
      text: profile.language === 'malayalam' 
        ? `നമസ്കാരം ${profile.name}! നിങ്ങളുടെ കാർഷിക ഉപദേശകൻ ഇവിടെയുണ്ട്. എന്തെങ്കിലും സംശയങ്ങൾ ചോദിക്കൂ.`
        : `Hello ${profile.name}! Your Digital Krishi Officer is here to help. What would you like to know?`,
      sender: 'ai',
      timestamp: new Date(),
      type: 'text'
    }]);
  };

  const handleSendMessage = async (message: Message) => {
    setMessages(prev => [...prev, message]);
    setIsLoading(true);

    try {
      // Simulate AI processing
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const response = await generateAIResponse(message, userProfile, currentLocation);
      setMessages(prev => [...prev, response]);
    } catch (error) {
      console.error('Error processing message:', error);
      const errorResponse: Message = {
        id: (Date.now() + 1).toString(),
        text: userProfile?.language === 'malayalam'
          ? 'ക്ഷമിക്കണം, ഒരു പ്രശ്നം ഉണ്ടായി. ദയവായി വീണ്ടും ശ്രമിക്കൂ.'
          : 'Sorry, there was an error processing your request. Please try again.',
        sender: 'ai',
        timestamp: new Date(),
        type: 'text'
      };
      setMessages(prev => [...prev, errorResponse]);
    } finally {
      setIsLoading(false);
    }
  };

  const generateAIResponse = async (
    message: Message, 
    profile: UserProfile | null, 
    location: Location | null
  ): Promise<Message> => {
    // Mock AI response generation
    const ismalayalam = profile?.language === 'malayalam';
    
    let responseText = '';
    
    if (message.type === 'image') {
      responseText = ismalayalam
        ? 'ചിത്രം വിശകലനം ചെയ്യുന്നു... ഇത് ഇലപ്പൊള്ളൽ രോഗമാണെന്ന് തോന്നുന്നു. കോപ്പർ ഓക്സിക്ലോറൈഡ് സ്പ്രേ ചെയ്യാൻ ശുപാർശ ചെയ്യുന്നു.'
        : 'Analyzing image... This appears to be leaf blight. I recommend applying copper oxychloride spray.';
    } else if (message.type === 'voice') {
      responseText = ismalayalam
        ? 'ശബ്ദ സന്ദേശം കേട്ടു. നിങ്ങളുടെ വിത്ത് സംബന്ധിയായ പ്രശ്നത്തിന് ഞാൻ സഹായിക്കാം.'
        : 'Voice message received. I can help you with your seed-related query.';
    } else {
      // Text message responses
      const lowerText = message.text.toLowerCase();
      
      if (lowerText.includes('pest') || lowerText.includes('കീട')) {
        responseText = ismalayalam
          ? 'കീടങ്ങളെ നിയന്ത്രിക്കാൻ ജൈവ കീടനാശിനികൾ ഉപയോഗിക്കാൻ ശുപാർശ ചെയ്യുന്നു. നീം ഓയിൽ സ്പ്രേ ചെയ്യൂ.'
          : 'For pest control, I recommend using organic pesticides. Apply neem oil spray every 7 days.';
      } else if (lowerText.includes('weather') || lowerText.includes('കാലാവസ്ഥ')) {
        responseText = ismalayalam
          ? 'അടുത്ത ആഴ്ച മഴ പ്രതീക്ഷിക്കുന്നു. വിതയ്ക്കാൻ നല്ല സമയം. നെൽകൃഷിക്ക് തയ്യാറാകൂ.'
          : 'Rain is expected next week. Good time for sowing. Prepare for rice cultivation.';
      } else if (lowerText.includes('fertilizer') || lowerText.includes('വളം')) {
        responseText = ismalayalam
          ? 'NPK വളം 19:19:19 അനുപാതത്തിൽ ഉപയോഗിക്കൂ. ജൈവവളവും നല്ലതാണ്.'
          : 'Use NPK fertilizer in 19:19:19 ratio. Organic fertilizers are also recommended.';
      } else {
        responseText = ismalayalam
          ? 'നിങ്ങളുടെ ചോദ്യം മനസ്സിലായി. കൂടുതൽ വിവരങ്ങൾക്ക് കാർഷിക ഓഫീസറെ സമീപിക്കൂ.'
          : 'I understand your query. For detailed information, please contact your local agricultural officer.';
      }
    }

    return {
      id: (Date.now() + 1).toString(),
      text: responseText,
      sender: 'ai',
      timestamp: new Date(),
      type: 'text'
    };
  };

  if (showProfileSetup) {
    return <ProfileSetup onComplete={handleProfileComplete} />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100">
      <Header 
        userProfile={userProfile}
        onProfileEdit={() => setShowProfileSetup(true)}
      />
      
      {!currentLocation && (
        <LocationSelector onLocationSelect={setCurrentLocation} />
      )}
      
      <div className="container mx-auto px-4 pt-20 pb-32 max-w-4xl">
        <ChatInterface 
          messages={messages} 
          isLoading={isLoading}
          userProfile={userProfile}
        />
      </div>

      <QueryInput 
        onSendMessage={handleSendMessage}
        userProfile={userProfile}
        currentLocation={currentLocation}
        disabled={isLoading}
      />
    </div>
  );
}

export default App;