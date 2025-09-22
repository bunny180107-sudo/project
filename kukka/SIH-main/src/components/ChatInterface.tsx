import React, { useRef, useEffect } from 'react';
import { Bot, User, Clock, CheckCircle } from 'lucide-react';
import { Message, UserProfile } from '../types';

interface ChatInterfaceProps {
  messages: Message[];
  isLoading: boolean;
  userProfile: UserProfile | null;
}

const ChatInterface: React.FC<ChatInterfaceProps> = ({ messages, isLoading, userProfile }) => {
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit',
      hour12: true 
    });
  };

  return (
    <div className="space-y-4">
      {messages.length === 0 && (
        <div className="text-center py-12">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Bot className="w-10 h-10 text-green-600" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            {userProfile?.language === 'malayalam' 
              ? 'സ്വാഗതം! എന്തെങ്കിലും ചോദ്യങ്ങൾ ചോദിക്കൂ'
              : 'Welcome! Ask me anything about farming'
            }
          </h3>
          <p className="text-gray-600 text-sm max-w-md mx-auto">
            {userProfile?.language === 'malayalam'
              ? 'കീടനാശിനികൾ, വളം, കാലാവസ്ഥ, വിളകൾ - എന്തിനെയും പറ്റി ചോദിക്കാം'
              : 'Ask about pests, fertilizers, weather, crops - anything related to farming'
            }
          </p>
        </div>
      )}

      {messages.map((message) => (
        <div
          key={message.id}
          className={`flex items-start space-x-3 ${
            message.sender === 'user' ? 'flex-row-reverse space-x-reverse' : ''
          }`}
        >
          <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
            message.sender === 'user' 
              ? 'bg-blue-500' 
              : 'bg-green-500'
          }`}>
            {message.sender === 'user' ? (
              <User className="w-4 h-4 text-white" />
            ) : (
              <Bot className="w-4 h-4 text-white" />
            )}
          </div>

          <div className={`flex-1 max-w-xs sm:max-w-md ${
            message.sender === 'user' ? 'text-right' : ''
          }`}>
            <div className={`inline-block p-3 rounded-2xl shadow-sm ${
              message.sender === 'user'
                ? 'bg-blue-500 text-white rounded-tr-sm'
                : 'bg-white text-gray-900 rounded-tl-sm border border-gray-100'
            }`}>
              {message.type === 'image' && message.imageUrl && (
                <div className="mb-2">
                  <img 
                    src={message.imageUrl} 
                    alt="Uploaded crop image"
                    className="rounded-lg max-w-full h-auto"
                  />
                </div>
              )}
              
              {message.type === 'voice' && message.audioUrl && (
                <div className="mb-2">
                  <audio controls className="w-full">
                    <source src={message.audioUrl} type="audio/webm" />
                  </audio>
                </div>
              )}

              <p className="text-sm whitespace-pre-wrap">{message.text}</p>
            </div>
            
            <div className={`flex items-center mt-1 space-x-1 text-xs text-gray-500 ${
              message.sender === 'user' ? 'justify-end' : ''
            }`}>
              <Clock className="w-3 h-3" />
              <span>{formatTime(message.timestamp)}</span>
              {message.sender === 'user' && (
                <CheckCircle className="w-3 h-3 text-blue-500" />
              )}
            </div>
          </div>
        </div>
      ))}

      {isLoading && (
        <div className="flex items-start space-x-3">
          <div className="flex-shrink-0 w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
            <Bot className="w-4 h-4 text-white" />
          </div>
          <div className="flex-1 max-w-xs">
            <div className="bg-white p-3 rounded-2xl rounded-tl-sm border border-gray-100 shadow-sm">
              <div className="flex space-x-1">
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-pulse"></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-pulse" style={{ animationDelay: '0.2s' }}></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-pulse" style={{ animationDelay: '0.4s' }}></div>
              </div>
            </div>
          </div>
        </div>
      )}

      <div ref={messagesEndRef} />
    </div>
  );
};

export default ChatInterface;