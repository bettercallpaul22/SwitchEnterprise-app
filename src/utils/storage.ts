import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Keychain from 'react-native-keychain';

// Keys for storage
const STORAGE_KEYS = {
  USER_DATA: 'user_data',
  AUTH_TOKEN: 'auth_token',
  IS_ONBOARDED: 'is_onboarded',
};

// User data interface
export interface UserData {
  id: string;
  name: string;
  email?: string;
  createdAt: string;
}

// Secure storage for sensitive data (tokens, etc.)
export const secureStorage = {
  // Store auth token securely
  setAuthToken: async (token: string): Promise<boolean> => {
    try {
      await Keychain.setGenericPassword(STORAGE_KEYS.AUTH_TOKEN, token);
      return true;
    } catch (error) {
      console.error('Error storing auth token:', error);
      return false;
    }
  },

  // Get auth token securely
  getAuthToken: async (): Promise<string | null> => {
    try {
      const credentials = await Keychain.getGenericPassword();
      if (credentials) {
        return credentials.password;
      }
      return null;
    } catch (error) {
      console.error('Error retrieving auth token:', error);
      return null;
    }
  },

  // Remove auth token
  removeAuthToken: async (): Promise<boolean> => {
    try {
      await Keychain.resetGenericPassword();
      return true;
    } catch (error) {
      console.error('Error removing auth token:', error);
      return false;
    }
  },
};

// Regular storage for non-sensitive data
export const storage = {
  // Store user data
  setUserData: async (userData: UserData): Promise<boolean> => {
    try {
      await AsyncStorage.setItem(STORAGE_KEYS.USER_DATA, JSON.stringify(userData));
      return true;
    } catch (error) {
      console.error('Error storing user data:', error);
      return false;
    }
  },

  // Get user data
  getUserData: async (): Promise<UserData | null> => {
    try {
      const data = await AsyncStorage.getItem(STORAGE_KEYS.USER_DATA);
      if (data) {
        return JSON.parse(data);
      }
      return null;
    } catch (error) {
      console.error('Error retrieving user data:', error);
      return null;
    }
  },

  // Remove user data
  removeUserData: async (): Promise<boolean> => {
    try {
      await AsyncStorage.removeItem(STORAGE_KEYS.USER_DATA);
      return true;
    } catch (error) {
      console.error('Error removing user data:', error);
      return false;
    }
  },

  // Set onboarding status
  setOnboarded: async (isOnboarded: boolean): Promise<boolean> => {
    try {
      await AsyncStorage.setItem(STORAGE_KEYS.IS_ONBOARDED, JSON.stringify(isOnboarded));
      return true;
    } catch (error) {
      console.error('Error storing onboarding status:', error);
      return false;
    }
  },

  // Get onboarding status
  getOnboarded: async (): Promise<boolean> => {
    try {
      const data = await AsyncStorage.getItem(STORAGE_KEYS.IS_ONBOARDED);
      if (data) {
        return JSON.parse(data);
      }
      return false;
    } catch (error) {
      console.error('Error retrieving onboarding status:', error);
      return false;
    }
  },

  // Clear all storage (logout)
  clearAll: async (): Promise<boolean> => {
    try {
      await Promise.all([
        AsyncStorage.removeItem(STORAGE_KEYS.USER_DATA),
        AsyncStorage.removeItem(STORAGE_KEYS.IS_ONBOARDED),
        secureStorage.removeAuthToken(),
      ]);
      return true;
    } catch (error) {
      console.error('Error clearing storage:', error);
      return false;
    }
  },
};

// Auth state management
export const authState = {
  // Check if user is authenticated
  isAuthenticated: async (): Promise<boolean> => {
    try {
      const token = await secureStorage.getAuthToken();
      const userData = await storage.getUserData();
      return !!(token && userData);
    } catch (error) {
      console.error('Error checking authentication:', error);
      return false;
    }
  },

  // Login user
  login: async (userData: UserData, token: string): Promise<boolean> => {
    try {
      const [tokenStored, userStored] = await Promise.all([
        secureStorage.setAuthToken(token),
        storage.setUserData(userData),
      ]);
      
      return tokenStored && userStored;
    } catch (error) {
      console.error('Error during login:', error);
      return false;
    }
  },

  // Logout user
  logout: async (): Promise<boolean> => {
    try {
      return await storage.clearAll();
    } catch (error) {
      console.error('Error during logout:', error);
      return false;
    }
  },

  // Get current user
  getCurrentUser: async (): Promise<UserData | null> => {
    return await storage.getUserData();
  },
};

export default {
  secureStorage,
  storage,
  authState,
};