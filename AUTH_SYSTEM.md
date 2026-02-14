# SwitcRiderApp Authentication System

This document outlines the comprehensive authentication system implemented for the SwitcRiderApp, including secure storage, user management, and UI components.

## Overview

The authentication system provides a complete user authentication flow with secure storage using React Native Keychain, AsyncStorage for non-sensitive data, and a custom auth context for state management.

## Architecture

### Core Components

1. **Secure Storage** (`src/utils/storage.ts`)
   - Secure token storage using React Native Keychain
   - AsyncStorage for user data and preferences
   - Auth state management utilities

2. **Auth Context** (`src/context/AuthContext.tsx`)
   - React context for authentication state
   - Login/logout functionality
   - Authentication status checking

3. **Navigation** (`src/navigation/AppNavigator.tsx`)
   - Conditional navigation based on auth status
   - Splash screen for auth checking
   - Protected routes for authenticated users

## Screens

### 1. Splash Screen (`src/screens/SplashScreen.tsx`)
- **Purpose**: Initial loading screen that checks authentication status
- **Features**:
  - Animated logo and app name
  - 2-second delay to show splash animation
  - Automatic navigation based on auth status
  - Loading indicators

### 2. Auth Screen (`src/screens/AuthScreen.tsx`)
- **Purpose**: Combined login/register screen with toggle functionality
- **Features**:
  - Toggle between Login and Register modes
  - Preset name buttons for quick authentication
  - Custom name input field
  - Keyboard-aware layout
  - Form validation and error handling

### 3. Login Screen (`src/screens/LoginScreen.tsx`)
- **Purpose**: Dedicated login screen (alternative to auth screen)
- **Features**:
  - Welcome back messaging
  - Quick login with preset names
  - Custom name input
  - Clear instructions for demo usage

### 4. Register Screen (`src/screens/RegisterScreen.tsx`)
- **Purpose**: Dedicated registration screen (alternative to auth screen)
- **Features**:
  - Account creation messaging
  - Quick registration with preset names
  - Custom name input
  - Clear instructions for demo usage

### 5. Home Screen (`src/screens/HomeScreen.tsx`)
- **Purpose**: Main authenticated user dashboard
- **Features**:
  - User information display
  - Account status and last login
  - Quick action buttons
  - Logout functionality
  - Data refresh capability

## Security Features

### Secure Storage Implementation 
- **Tokens**: Stored using React Native Keychain (encrypted)
- **User Data**: Stored using AsyncStorage (non-sensitive)
- **Clear All**: Complete logout clears all stored data
- **Biometric Support**: Keychain supports biometric authentication

### Authentication Flow
1. **Splash Screen**: Checks for existing authentication
2. **Auto Navigation**: Redirects to appropriate screen
3. **Login Process**: Creates user data and secure token
4. **State Management**: Context provides auth state to components
5. **Protected Routes**: Only authenticated users access home screen

## Data Models

### UserData Interface
```typescript
interface UserData {
  id: string;           // Unique user identifier
  name: string;         // User's display name
  email?: string;       // Optional email (not used in demo)
  createdAt: string;    // Account creation timestamp
}
```

### Auth Context Type
```typescript
interface AuthContextType {
  user: UserData | null;        // Current user data
  isAuthenticated: boolean;     // Auth status
  isLoading: boolean;           // Loading state
  login: (name: string) => Promise<boolean>;  // Login function
  logout: () => Promise<boolean>;             // Logout function
  checkAuth: () => Promise<void>;             // Auth status check
}
```

## Usage Examples

### Login Process
```typescript
const { login } = useAuth();

const handleLogin = async (name: string) => {
  const success = await login(name);
  if (success) {
    // Navigate to home screen
  } else {
    // Show error message
  }
};
```

### Logout Process
```typescript
const { logout } = useAuth();

const handleLogout = async () => {
  const success = await logout();
  if (success) {
    // Navigate to auth screen
  }
};
```

### Checking Authentication
```typescript
const { isAuthenticated, isLoading } = useAuth();

if (isLoading) {
  // Show loading screen
} else if (!isAuthenticated) {
  // Show auth screen
} else {
  // Show home screen
}
```

## Navigation Flow

```
Splash Screen
    ↓ (Check Auth)
    ├── Authenticated → Home Screen
    └── Not Authenticated → Auth Screen
                                ↓
                                ├── Login → Home Screen
                                └── Register → Home Screen
```

## Dependencies

### Required Packages
- `@react-native-async-storage/async-storage`: For non-sensitive data storage
- `react-native-keychain`: For secure token storage
- `@react-navigation/native`: Navigation framework
- `@react-navigation/stack`: Stack navigation
- `react-native-screens`: Native navigation screens
- `react-native-safe-area-context`: Safe area handling

### Installation
```bash
npm install @react-native-async-storage/async-storage react-native-keychain
npm install @react-navigation/native @react-navigation/stack react-native-screens react-native-safe-area-context
```

## Configuration

### iOS Setup
Add to `ios/Podfile`:
```ruby
pod 'react-native-async-storage', :path => '../node_modules/@react-native-async-storage/async-storage'
pod 'react-native-keychain', :path => '../node_modules/react-native-keychain'
```

Run `pod install` in the iOS directory.

### Android Setup
No additional configuration required for these packages.

## Security Considerations

### Demo Limitations
- **No Password**: Demo uses name-only authentication
- **Local Storage**: Data stored locally, not synced to server
- **Token Generation**: Dummy tokens generated client-side

### Production Recommendations
- **Server Authentication**: Implement server-side auth API
- **Password Requirements**: Add password field and validation
- **Token Refresh**: Implement token refresh mechanism
- **Biometric Auth**: Enable biometric authentication
- **Data Encryption**: Encrypt sensitive user data
- **Session Management**: Implement proper session handling

## Testing

### Test Scenarios
1. **Fresh Install**: No existing auth data
2. **Existing User**: Authenticated user opens app
3. **Logout Flow**: User logs out and logs back in
4. **App Close/Reopen**: App state persistence
5. **Network Issues**: Offline authentication handling

### Test Users
The system includes preset names for testing:
- John Doe
- Jane Smith
- Alex Johnson
- Sarah Wilson

## Future Enhancements

### Planned Features
- **Biometric Authentication**: Fingerprint/Face ID support
- **Email Verification**: Email-based account verification
- **Password Reset**: Password recovery flow
- **Multi-Device Sync**: Sync data across devices
- **Push Notifications**: Auth-related notifications
- **Analytics**: Authentication flow analytics

### Security Improvements
- **Token Expiry**: Implement token expiration
- **Refresh Tokens**: Automatic token refresh
- **Rate Limiting**: Prevent brute force attacks
- **Audit Logs**: Track authentication events
- **Two-Factor Auth**: 2FA implementation

## Troubleshooting

### Common Issues
1. **Keychain Errors**: Ensure device supports secure storage
2. **Navigation Issues**: Check navigation container setup
3. **State Persistence**: Verify AsyncStorage permissions
4. **Animation Problems**: Check React Native version compatibility

### Debug Tips
- Use console logs in auth functions
- Check AsyncStorage keys with debugging tools
- Verify Keychain access permissions
- Test on both iOS and Android devices

## File Structure

```
src/
├── utils/
│   └── storage.ts              # Secure storage utilities
├── context/
│   └── AuthContext.tsx         # Authentication context
├── navigation/
│   └── AppNavigator.tsx        # Navigation setup
├── screens/
│   ├── SplashScreen.tsx        # Splash screen
│   ├── AuthScreen.tsx          # Combined auth screen
│   ├── LoginScreen.tsx         # Login screen
│   ├── RegisterScreen.tsx      # Register screen
│   └── HomeScreen.tsx          # Home/dashboard screen
└── components/                  # Reusable components
```

This authentication system provides a solid foundation for user management with room for expansion and production-ready security features.