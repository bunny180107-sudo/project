export interface Message {
  id: string;
  text: string;
  sender: 'user' | 'ai';
  timestamp: Date;
  type: 'text' | 'voice' | 'image';
  imageUrl?: string;
  audioUrl?: string;
}

export interface UserProfile {
  name: string;
  phone: string;
  language: 'malayalam' | 'english';
  primaryCrops: string[];
  farmSize: string;
  district: string;
  location?: Location;
}

export interface Location {
  latitude: number;
  longitude: number;
  district: string;
  state: string;
}

export interface CropInfo {
  name: string;
  season: string;
  diseases: string[];
  pests: string[];
  fertilizers: string[];
}