import axios, { AxiosInstance, AxiosResponse } from 'axios';
import * as Keychain from 'react-native-keychain';

// API base URL
const API_BASE_URL = 'http://localhost:3000/api';

// Create axios instance
const apiClient: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
apiClient.interceptors.request.use(
  async (config) => {
    try {
      const credentials = await Keychain.getGenericPassword();
      if (credentials) {
        console.log('🔑 Token retrieved from Keychain for API request');
        config.headers.Authorization = `Bearer ${credentials.password}`;
      } else {
        console.log('⚠️ No token found in Keychain');
      }
    } catch (error) {
      console.error('Error getting auth token:', error);
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle errors
apiClient.interceptors.response.use(
  (response: AxiosResponse) => {
    return response;
  },
  (error) => {
    if (error.response?.status === 401) {
      // Handle unauthorized access
      console.error('Unauthorized access - token may have expired');
    }
    return Promise.reject(error);
  }
);

// Auth API endpoints
export const authAPI = {
  // Login
  login: async (email: string, password: string) => {
    const response = await apiClient.post('/auth/login', { email, password });
    // Store token securely after successful login
    if (response.data?.token) {
      await apiUtils.setAuthToken(response.data.token);
    }
    return response;
  },

  // Register
  register: async (userData: {
    email: string;
    password: string;
    firstName: string;
    lastName: string;
    username: string;
    gender?: 'male' | 'female' | 'other';
    phoneNumber: string;
    dateOfBirth?: string;
    role: 'passenger' | 'driver';
    preferredPaymentMethod?: string;
    emergencyContact?: {
      name: string;
      phoneNumber: string;
      relationship: string;
    };
    profilePicture?: string;
    licenseNumber?: string;
    licenseExpiryDate?: string;
    vehicleDetails?: {
      make: string;
      model: string;
      year: number;
      color: string;
      licensePlate: string;
      insuranceNumber: string;
      insuranceExpiryDate: string;
    };
    bankDetails?: {
      accountNumber: string;
      bankName: string;
      accountName: string;
    };
    documents?: {
      driverLicense: string;
      vehicleRegistration: string;
      insuranceCertificate: string;
      backgroundCheck: string;
    };
  }) => {
    const endpoint = userData.role === 'driver' ? '/auth/register/driver' : '/auth/register/passenger';
    const response = await apiClient.post(endpoint, userData);
    // Store token securely after successful registration
    if (response.data?.token) {
      await apiUtils.setAuthToken(response.data.token);
    }
    return response;
  },

  // Get profile
  getProfile: async () => {
    return apiClient.get('/auth/profile');
  },

  // Update profile
  updateProfile: async (userData: Partial<{
    name: string;
    email: string;
    phoneNumber: string;
    vehicleType: string;
    licenseNumber: string;
  }>) => {
    return apiClient.put('/auth/profile', userData);
  },

  // Logout
  logout: async () => {
    const response = await apiClient.post('/auth/logout');
    // Clear token after successful logout
    await apiUtils.clearAuthToken();
    return response;
  },
};

// Orders API endpoints
export const ordersAPI = {
  // Get all orders for rider
  getOrders: async () => {
    return apiClient.get('/orders/rider');
  },

  // Get order details
  getOrderDetails: async (orderId: string) => {
    return apiClient.get(`/orders/${orderId}`);
  },

  // Accept order
  acceptOrder: async (orderId: string) => {
    return apiClient.post(`/orders/${orderId}/accept`);
  },

  // Reject order
  rejectOrder: async (orderId: string) => {
    return apiClient.post(`/orders/${orderId}/reject`);
  },

  // Update order status
  updateOrderStatus: async (orderId: string, status: string) => {
    return apiClient.put(`/orders/${orderId}/status`, { status });
  },

  // Mark order as delivered
  markAsDelivered: async (orderId: string) => {
    return apiClient.post(`/orders/${orderId}/deliver`);
  },
};

// Earnings API endpoints
export const earningsAPI = {
  // Get earnings summary
  getEarnings: async () => {
    return apiClient.get('/earnings/summary');
  },

  // Get earnings history
  getEarningsHistory: async (limit: number = 10, offset: number = 0) => {
    return apiClient.get(`/earnings/history?limit=${limit}&offset=${offset}`);
  },

  // Get payout history
  getPayoutHistory: async () => {
    return apiClient.get('/earnings/payouts');
  },
};

// General API utilities
export const apiUtils = {
  // Set auth token manually
  setAuthToken: async (token: string): Promise<boolean> => {
    try {
      await Keychain.setGenericPassword('auth_token', token);
      console.log('✅ Token saved to Keychain successfully');
      return true;
    } catch (error) {
      console.error('Error setting auth token:', error);
      return false;
    }
  },

  // Clear auth token
  clearAuthToken: async (): Promise<boolean> => {
    try {
      await Keychain.resetGenericPassword();
      return true;
    } catch (error) {
      console.error('Error clearing auth token:', error);
      return false;
    }
  },

  // Set custom base URL
  setBaseURL: (url: string) => {
    apiClient.defaults.baseURL = url;
  },

  // Get current auth token
  getAuthToken: async (): Promise<string | null> => {
    try {
      const credentials = await Keychain.getGenericPassword();
      if (credentials) {
        return credentials.password;
      }
      return null;
    } catch (error) {
      console.error('Error getting auth token:', error);
      return null;
    }
  },
};

export default apiClient;