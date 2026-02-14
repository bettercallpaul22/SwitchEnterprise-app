import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { authAPI } from '../../utils/apiClient';

// Types
export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  username: string;
  gender?: 'male' | 'female' | 'other';
  phoneNumber: string;
  dateOfBirth?: string;
  role: 'passenger' | 'driver';
  profilePicture?: string;
  preferredPaymentMethod?: string;
  emergencyContact?: {
    name: string;
    phoneNumber: string;
    relationship: string;
  };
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
  rating?: number;
  totalRides?: number;
  isActive: boolean;
  isAvailable?: boolean;
  walletBalance?: number;
  createdAt: string;
  updatedAt: string;
}

export interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
}

// API base URL
const API_BASE_URL = 'http://localhost:3000/api';

// Async thunks for API calls
export const loginUser = createAsyncThunk(
  'auth/login',
  async (credentials: { email: string; password: string; role: 'passenger' | 'driver' }, { rejectWithValue }) => {
    try {
      const response = await authAPI.login(credentials.email, credentials.password);
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Login failed');
    }
  }
);

export const registerPassenger = createAsyncThunk(
  'auth/registerPassenger',
  async (userData: {
    email: string;
    password: string;
    firstName: string;
    lastName: string;
    username: string;
    gender?: 'male' | 'female' | 'other';
    phoneNumber: string;
    dateOfBirth?: string;
    preferredPaymentMethod?: string;
    emergencyContact?: {
      name: string;
      phoneNumber: string;
      relationship: string;
    };
    profilePicture?: string;
  }, { rejectWithValue }) => {
    try {
      const response = await authAPI.register({
        email: userData.email,
        password: userData.password,
        firstName: userData.firstName,
        lastName: userData.lastName,
        username: userData.username,
        gender: userData.gender,
        phoneNumber: userData.phoneNumber,
        dateOfBirth: userData.dateOfBirth,
        role: 'passenger',
        preferredPaymentMethod: userData.preferredPaymentMethod,
        emergencyContact: userData.emergencyContact,
        profilePicture: userData.profilePicture
      });
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Registration failed');
    }
  }
);

export const registerDriver = createAsyncThunk(
  'auth/registerDriver',
  async (userData: {
    email: string;
    password: string;
    firstName: string;
    lastName: string;
    phoneNumber: string;
    dateOfBirth: string;
    licenseNumber: string;
    licenseExpiryDate: string;
    vehicleDetails: {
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
    documents: {
      driverLicense: string;
      vehicleRegistration: string;
      insuranceCertificate: string;
      backgroundCheck: string;
    };
    profilePicture?: string;
  }, { rejectWithValue }) => {
    try {
      const response = await authAPI.register({
        email: userData.email,
        password: userData.password,
        firstName: userData.firstName,
        lastName: userData.lastName,
        username: `${userData.firstName}${userData.lastName}`.toLowerCase(),
        phoneNumber: userData.phoneNumber,
        dateOfBirth: userData.dateOfBirth,
        role: 'driver',
        licenseNumber: userData.licenseNumber,
        licenseExpiryDate: userData.licenseExpiryDate,
        vehicleDetails: userData.vehicleDetails,
        bankDetails: userData.bankDetails,
        documents: userData.documents,
        profilePicture: userData.profilePicture
      });
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Registration failed');
    }
  }
);

// Initial state
const initialState: AuthState = {
  user: null,
  token: null,
  isAuthenticated: false,
  isLoading: false,
  error: null,
};

// Auth slice
const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    logout: (state) => {
      state.user = null;
      state.token = null;
      state.isAuthenticated = false;
      state.error = null;
    },
    clearError: (state) => {
      state.error = null;
    },
    setCredentials: (state, action) => {
      const { user, token } = action.payload;
      state.user = user;
      state.token = token;
      state.isAuthenticated = true;
    },
  },
  extraReducers: (builder) => {
    // Login
    builder
      .addCase(loginUser.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.isLoading = false;
        state.user = action.payload.data.user;
        state.token = action.payload.data.token;
        state.isAuthenticated = true;
        state.error = null;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
        state.isAuthenticated = false;
      });

    // Register Passenger
    builder
      .addCase(registerPassenger.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(registerPassenger.fulfilled, (state, action) => {
        state.isLoading = false;
        state.user = action.payload.data;
        state.error = null;
      })
      .addCase(registerPassenger.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });

    // Register Driver
    builder
      .addCase(registerDriver.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(registerDriver.fulfilled, (state, action) => {
        state.isLoading = false;
        state.user = action.payload.data;
        state.error = null;
      })
      .addCase(registerDriver.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });
  },
});

// Export actions
export const { logout, clearError, setCredentials } = authSlice.actions;

// Export reducer
export default authSlice.reducer;