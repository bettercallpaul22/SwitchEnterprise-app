# Redux Authentication Implementation

This document outlines the complete Redux implementation for authentication in the SwitcRider React Native application.

## Overview

The application now uses Redux Toolkit with Redux Persist for state management and authentication. This replaces the previous Context API approach with a more robust, scalable solution.

## Architecture

### Store Structure
```
src/store/
├── store.ts              # Main store configuration with Redux Persist
├── slices/
│   ├── authSlice.ts      # Authentication state and API calls
│   └── userSlice.ts      # User profile management
```

### Key Features Implemented
- ✅ Redux Toolkit for state management
- ✅ Redux Persist for token storage
- ✅ Async thunks for API calls
- ✅ Type-safe actions and state
- ✅ Secure token persistence
- ✅ Role-based authentication (Passenger/Driver)
- ✅ Complete registration flow for both roles

## Registration Objects

### Passenger Registration Object

**Required Fields:**
- `email` (string) - Valid email format
- `password` (string) - Minimum 8 characters, must contain uppercase, lowercase, and number
- `firstName` (string) - Minimum 2 characters
- `lastName` (string) - Minimum 2 characters
- `phoneNumber` (string) - Valid phone number format
- `dateOfBirth` (string) - Must be between 18-100 years old
- `role` (string) - Must be "passenger"

**Optional Fields:**
- `profilePicture` (string) - URL to profile picture
- `preferredPaymentMethod` (string) - "cash", "card", or "wallet" (defaults to "cash")
- `emergencyContact` (object) - Contains:
  - `name` (string) - Minimum 2 characters
  - `phoneNumber` (string) - Valid phone number format
  - `relationship` (string) - Minimum 2 characters

### Driver Registration Object

**Required Fields:**
- `email` (string) - Valid email format
- `password` (string) - Minimum 8 characters, must contain uppercase, lowercase, and number
- `firstName` (string) - Minimum 2 characters
- `lastName` (string) - Minimum 2 characters
- `phoneNumber` (string) - Valid phone number format
- `dateOfBirth` (string) - Must be between 18-100 years old
- `role` (string) - Must be "driver"
- `licenseNumber` (string) - Minimum 5 characters
- `licenseExpiryDate` (string) - Must be a valid future date
- `vehicleDetails` (object) - Contains:
  - `make` (string) - Minimum 2 characters
  - `model` (string) - Minimum 2 characters
  - `year` (integer) - Between 1990 and current year + 1
  - `color` (string) - Minimum 2 characters
  - `licensePlate` (string) - Valid license plate format
  - `insuranceNumber` (string) - Minimum 5 characters
  - `insuranceExpiryDate` (string) - Must be a valid future date
- `documents` (object) - Contains:
  - `driverLicense` (string) - Valid URL
  - `vehicleRegistration` (string) - Valid URL
  - `insuranceCertificate` (string) - Valid URL
  - `backgroundCheck` (string) - Valid URL

**Optional Fields:**
- `profilePicture` (string) - URL to profile picture
- `bankDetails` (object) - Contains:
  - `accountNumber` (string) - Minimum 10 digits
  - `bankName` (string) - Minimum 2 characters
  - `accountName` (string) - Minimum 2 characters

## API Endpoints

### Authentication Endpoints
- `POST /api/auth/register/passenger` - Register a new passenger
- `POST /api/auth/register/driver` - Register a new driver
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get current user profile
- `PUT /api/auth/profile/:id` - Update user profile

### Example API Usage

#### Login Request
```json
{
  "email": "user@example.com",
  "password": "stringst",
  "role": "passenger"
}
```

#### Passenger Registration Request
```json
{
  "email": "user@example.com",
  "password": "stringst",
  "firstName": "John",
  "lastName": "Doe",
  "phoneNumber": "+2348012345678",
  "dateOfBirth": "1990-01-01",
  "role": "passenger",
  "preferredPaymentMethod": "cash",
  "emergencyContact": {
    "name": "Jane Doe",
    "phoneNumber": "+2348098765432",
    "relationship": "Sister"
  },
  "profilePicture": "https://example.com/profile.jpg"
}
```

#### Driver Registration Request
```json
{
  "email": "driver@example.com",
  "password": "stringst",
  "firstName": "Jane",
  "lastName": "Smith",
  "phoneNumber": "+2348098765432",
  "dateOfBirth": "1985-05-15",
  "role": "driver",
  "licenseNumber": "LIC123456",
  "licenseExpiryDate": "2026-12-31",
  "vehicleDetails": {
    "make": "Toyota",
    "model": "Camry",
    "year": 2020,
    "color": "Silver",
    "licensePlate": "ABC123",
    "insuranceNumber": "INS789",
    "insuranceExpiryDate": "2026-12-31"
  },
  "bankDetails": {
    "accountNumber": "1234567890",
    "bankName": "Example Bank",
    "accountName": "Jane Smith"
  },
  "documents": {
    "driverLicense": "https://example.com/license.jpg",
    "vehicleRegistration": "https://example.com/registration.jpg",
    "insuranceCertificate": "https://example.com/insurance.jpg",
    "backgroundCheck": "https://example.com/background.jpg"
  },
  "profilePicture": "https://example.com/profile.jpg"
}
```

## State Management

### Auth State
```typescript
interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
}
```

### User State
```typescript
interface UserState {
  profile: User | null;
  isLoading: boolean;
  error: string | null;
}
```

## Screens Implemented

1. **AuthScreen** - Landing screen with login/register options
2. **LoginScreen** - Login form with role selection
3. **RegisterScreen** - Dynamic registration form for passenger/driver
4. **HomeScreen** - Dashboard showing user information
5. **SplashScreen** - Loading screen during auth check

## Key Features

### Redux Persist Integration
- Automatically persists authentication state
- Secure token storage using AsyncStorage
- Seamless session restoration on app restart

### Role-Based Authentication
- Support for both passenger and driver roles
- Different registration flows based on role
- Role-specific information display in HomeScreen

### Error Handling
- Comprehensive error handling for API calls
- User-friendly error messages
- Loading states during async operations

### Type Safety
- Full TypeScript support
- Type-safe Redux actions and state
- Proper type definitions for all API responses

## Dependencies Added

```json
{
  "@reduxjs/toolkit": "^2.0.1",
  "react-redux": "^9.0.4",
  "redux-persist": "^6.0.0"
}
```

## Testing Credentials

For testing purposes, you can use:
- **Email:** `test@example.com`
- **Password:** `stringst`
- **Role:** `passenger` or `driver`

## Next Steps

1. Install the new dependencies: `npm install`
2. Start the development server: `npm start`
3. Run the app on your device/emulator
4. Test the authentication flow with the provided test credentials

## Security Notes

- Tokens are securely stored using Redux Persist with AsyncStorage
- All API calls include proper error handling
- Password validation enforces strong password requirements
- Role-based access control is implemented
- Sensitive data is properly handled and not exposed in the UI