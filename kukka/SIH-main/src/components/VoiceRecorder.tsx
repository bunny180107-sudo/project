import React, { useState, useRef } from 'react';
import { Mic, StopCircle, Play, Trash2 } from 'lucide-react';
import { UserProfile } from '../types';

interface VoiceRecorderProps {
  onVoiceComplete: (audioBlob: Blob) => void;
  disabled: boolean;
  userProfile: UserProfile | null;
}

const VoiceRecorder: React.FC<VoiceRecorderProps> = ({ 
  onVoiceComplete, 
  disabled, 
  userProfile 
}) => {
  const [isRecording, setIsRecording] = useState(false);
  const [recordedBlob, setRecordedBlob] = useState<Blob | null>(null);
  const [recordingTime, setRecordingTime] = useState(0);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;

      const chunks: Blob[] = [];
      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          chunks.push(event.data);
        }
      };

      mediaRecorder.onstop = () => {
        const blob = new Blob(chunks, { type: 'audio/webm' });
        setRecordedBlob(blob);
        stream.getTracks().forEach(track => track.stop());
      };

      mediaRecorder.start();
      setIsRecording(true);
      setRecordingTime(0);

      // Start timer
      timerRef.current = setInterval(() => {
        setRecordingTime(prev => prev + 1);
      }, 1000);
    } catch (error) {
      console.error('Error accessing microphone:', error);
      alert(userProfile?.language === 'malayalam'
        ? 'മൈക്രോഫോൺ ആക്‌സസ് ചെയ്യാൻ കഴിയുന്നില്ല'
        : 'Unable to access microphone'
      );
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    }
  };

  const sendRecording = () => {
    if (recordedBlob) {
      onVoiceComplete(recordedBlob);
      resetRecording();
    }
  };

  const resetRecording = () => {
    setRecordedBlob(null);
    setRecordingTime(0);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  if (recordedBlob) {
    return (
      <div className="flex items-center space-x-2">
        <audio 
          src={URL.createObjectURL(recordedBlob)} 
          controls 
          className="h-10"
        />
        <button
          onClick={sendRecording}
          className="p-2 bg-green-500 hover:bg-green-600 text-white rounded-full transition-colors"
          title={userProfile?.language === 'malayalam' ? 'അയക്കൂ' : 'Send'}
        >
          <Play className="w-4 h-4" />
        </button>
        <button
          onClick={resetRecording}
          className="p-2 bg-red-500 hover:bg-red-600 text-white rounded-full transition-colors"
          title={userProfile?.language === 'malayalam' ? 'ഇല്ലാതാക്കൂ' : 'Delete'}
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>
    );
  }

  return (
    <div className="flex items-center">
      {isRecording ? (
        <div className="flex items-center space-x-2">
          <div className="flex items-center space-x-1 text-red-500 text-sm">
            <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
            <span>{formatTime(recordingTime)}</span>
          </div>
          <button
            onClick={stopRecording}
            className="p-3 bg-red-500 hover:bg-red-600 text-white rounded-full transition-colors"
          >
            <StopCircle className="w-5 h-5" />
          </button>
        </div>
      ) : (
        <button
          onClick={startRecording}
          disabled={disabled}
          className="flex-shrink-0 p-3 bg-blue-500 hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-full transition-colors"
          title={userProfile?.language === 'malayalam' ? 'വോയ്‌സ് റെക്കോർഡ് ചെയ്യൂ' : 'Record Voice'}
        >
          <Mic className="w-5 h-5" />
        </button>
      )}
    </div>
  );
};

export default VoiceRecorder;