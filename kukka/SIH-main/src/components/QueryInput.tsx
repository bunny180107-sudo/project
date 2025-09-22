import React, { useState, useRef } from 'react';
import { Send, Mic, Camera, StopCircle, Upload } from 'lucide-react';
import { Message, UserProfile, Location } from '../types';
import VoiceRecorder from './VoiceRecorder';

interface QueryInputProps {
  onSendMessage: (message: Message) => void;
  userProfile: UserProfile | null;
  currentLocation: Location | null;
  disabled: boolean;
}

const QueryInput: React.FC<QueryInputProps> = ({ 
  onSendMessage, 
  userProfile, 
  currentLocation, 
  disabled 
}) => {
  const [inputText, setInputText] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleSendText = () => {
    if (inputText.trim() && !disabled) {
      const message: Message = {
        id: Date.now().toString(),
        text: inputText.trim(),
        sender: 'user',
        timestamp: new Date(),
        type: 'text'
      };
      onSendMessage(message);
      setInputText('');
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendText();
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      const message: Message = {
        id: Date.now().toString(),
        text: userProfile?.language === 'malayalam' 
          ? 'ചിത്രം അപ്‌ലോഡ് ചെയ്തു. ദയവായി വിശകലനം ചെയ്യൂ.'
          : 'Image uploaded. Please analyze this crop issue.',
        sender: 'user',
        timestamp: new Date(),
        type: 'image',
        imageUrl
      };
      onSendMessage(message);
    }
  };

  const handleVoiceComplete = (audioBlob: Blob) => {
    const audioUrl = URL.createObjectURL(audioBlob);
    const message: Message = {
      id: Date.now().toString(),
      text: userProfile?.language === 'malayalam'
        ? 'വോയ്‌സ് മെസേജ് അയച്ചു'
        : 'Voice message sent',
      sender: 'user',
      timestamp: new Date(),
      type: 'voice',
      audioUrl
    };
    onSendMessage(message);
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg">
      <div className="container mx-auto px-4 py-4 max-w-4xl">
        <div className="flex items-end space-x-3">
          {/* Image Upload */}
          <button
            onClick={() => fileInputRef.current?.click()}
            disabled={disabled}
            className="flex-shrink-0 p-3 bg-gray-100 hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed rounded-full transition-colors"
            title={userProfile?.language === 'malayalam' ? 'ചിത്രം അപ്‌ലോഡ് ചെയ്യൂ' : 'Upload Image'}
          >
            <Camera className="w-5 h-5 text-gray-600" />
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleImageUpload}
            className="hidden"
          />

          {/* Text Input */}
          <div className="flex-1 min-w-0">
            <textarea
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder={userProfile?.language === 'malayalam' 
                ? 'നിങ്ങളുടെ ചോദ്യം ടൈപ്പ് ചെയ്യൂ...'
                : 'Type your farming question...'
              }
              disabled={disabled}
              className="w-full p-3 border border-gray-300 rounded-2xl resize-none focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent disabled:opacity-50"
              rows={1}
              style={{ minHeight: '44px', maxHeight: '120px' }}
            />
          </div>

          {/* Voice Recorder */}
          <VoiceRecorder
            onVoiceComplete={handleVoiceComplete}
            disabled={disabled}
            userProfile={userProfile}
          />

          {/* Send Button */}
          <button
            onClick={handleSendText}
            disabled={!inputText.trim() || disabled}
            className="flex-shrink-0 p-3 bg-green-500 hover:bg-green-600 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-full transition-colors"
          >
            <Send className="w-5 h-5" />
          </button>
        </div>

        {/* Quick Actions */}
        <div className="mt-3 flex flex-wrap gap-2">
          {[
            userProfile?.language === 'malayalam' 
              ? { text: 'കീടനാശിനി ശുപാർശ', query: 'എന്റെ വിളയിൽ കീടങ്ങൾ ഉണ്ട്. എന്ത് ചെയ്യണം?' }
              : { text: 'Pest Control', query: 'What pesticide should I use for my crops?' },
            userProfile?.language === 'malayalam'
              ? { text: 'കാലാവസ്ഥ റിപ്പോർട്ട്', query: 'ഈ ആഴ്ച കാലാവസ്ഥ എങ്ങനെയായിരിക്കും?' }
              : { text: 'Weather Report', query: 'What will the weather be like this week?' },
            userProfile?.language === 'malayalam'
              ? { text: 'വള ഉപദേശം', query: 'എന്റെ വിളയ്ക്ക് എന്ത് വളം വേണം?' }
              : { text: 'Fertilizer Advice', query: 'What fertilizer do I need for my crops?' }
          ].map((action, index) => (
            <button
              key={index}
              onClick={() => setInputText(action.query)}
              disabled={disabled}
              className="px-3 py-1.5 text-sm bg-green-50 hover:bg-green-100 text-green-700 rounded-full border border-green-200 transition-colors disabled:opacity-50"
            >
              {action.text}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default QueryInput;