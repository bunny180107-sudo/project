import { UserProfile } from '../types';

const STORAGE_KEY = 'digital-krishi-profile';

export const storeProfile = (profile: UserProfile): void => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
  } catch (error) {
    console.error('Error storing profile:', error);
  }
};

export const getStoredProfile = (): UserProfile | null => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : null;
  } catch (error) {
    console.error('Error retrieving profile:', error);
    return null;
  }
};

export const clearStoredProfile = (): void => {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.error('Error clearing profile:', error);
  }
};