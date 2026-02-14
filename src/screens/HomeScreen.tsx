import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Alert,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../store/slices/authSlice';
import { RootState } from '../store/store';
import { componentStyles, getTextStyles, getButtonStyles, theme } from '../styles';

const HomeScreen: React.FC = () => {
  const dispatch = useDispatch();
  const { user, isAuthenticated } = useSelector((state: RootState) => state.auth);

  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Logout', 
          onPress: () => {
            dispatch(logout());
            Alert.alert('Success', 'You have been logged out');
          }
        },
      ]
    );
  };

  if (!isAuthenticated || !user) {
    return (
      <View style={componentStyles.container}>
        <Text style={getTextStyles('heading')}>Not Authenticated</Text>
        <Text style={getTextStyles('body')}>Please login to access this screen.</Text>
      </View>
    );
  }

  return (
    <ScrollView
      contentContainerStyle={componentStyles.safeAreaContainer}
      style={componentStyles.container}
    >
      {/* Welcome Section */}
      <View style={styles.welcomeContainer}>
        <Text style={getTextStyles('heading')}>Welcome Back!</Text>
        <Text style={getTextStyles('subheading')}>
          {user.firstName} {user.lastName}
        </Text>
        <Text style={getTextStyles('caption')}>Role: {user.role}</Text>
      </View>

      {/* User Info */}
      <View style={styles.infoContainer}>
        <Text style={getTextStyles('subheading')}>Account Information</Text>
        
        <View style={styles.infoRow}>
          <Text style={getTextStyles('caption')}>Email:</Text>
          <Text style={getTextStyles('body')}>{user.email}</Text>
        </View>

        <View style={styles.infoRow}>
          <Text style={getTextStyles('caption')}>Phone:</Text>
          <Text style={getTextStyles('body')}>{user.phoneNumber}</Text>
        </View>

        <View style={styles.infoRow}>
          <Text style={getTextStyles('caption')}>Date of Birth:</Text>
          <Text style={getTextStyles('body')}>
            {new Date(user.dateOfBirth).toLocaleDateString()}
          </Text>
        </View>

        {user.role === 'passenger' && (
          <>
            <View style={styles.infoRow}>
              <Text style={getTextStyles('caption')}>Preferred Payment:</Text>
              <Text style={getTextStyles('body')}>
                {user.preferredPaymentMethod || 'Not set'}
              </Text>
            </View>

            {user.emergencyContact && (
              <View style={styles.infoRow}>
                <Text style={getTextStyles('caption')}>Emergency Contact:</Text>
                <Text style={getTextStyles('body')}>
                  {user.emergencyContact.name} - {user.emergencyContact.phoneNumber}
                </Text>
              </View>
            )}
          </>
        )}

        {user.role === 'driver' && (
          <>
            <View style={styles.infoRow}>
              <Text style={getTextStyles('caption')}>License Number:</Text>
              <Text style={getTextStyles('body')}>
                {user.licenseNumber || 'Not set'}
              </Text>
            </View>

            <View style={styles.infoRow}>
              <Text style={getTextStyles('caption')}>License Expiry:</Text>
              <Text style={getTextStyles('body')}>
                {user.licenseExpiryDate ? new Date(user.licenseExpiryDate).toLocaleDateString() : 'Not set'}
              </Text>
            </View>

            {user.vehicleDetails && (
              <>
                <View style={styles.infoRow}>
                  <Text style={getTextStyles('caption')}>Vehicle:</Text>
                  <Text style={getTextStyles('body')}>
                    {user.vehicleDetails.make} {user.vehicleDetails.model} ({user.vehicleDetails.year})
                  </Text>
                </View>

                <View style={styles.infoRow}>
                  <Text style={getTextStyles('caption')}>License Plate:</Text>
                  <Text style={getTextStyles('body')}>
                    {user.vehicleDetails.licensePlate}
                  </Text>
                </View>

                <View style={styles.infoRow}>
                  <Text style={getTextStyles('caption')}>Insurance Expiry:</Text>
                  <Text style={getTextStyles('body')}>
                    {user.vehicleDetails.insuranceExpiryDate ? new Date(user.vehicleDetails.insuranceExpiryDate).toLocaleDateString() : 'Not set'}
                  </Text>
                </View>
              </>
            )}

            {user.rating !== undefined && (
              <View style={styles.infoRow}>
                <Text style={getTextStyles('caption')}>Rating:</Text>
                <Text style={getTextStyles('body')}>
                  {user.rating} ⭐ ({user.totalRides || 0} rides)
                </Text>
              </View>
            )}
          </>
        )}
      </View>

      {/* Actions */}
      <View style={styles.actionsContainer}>
        <TouchableOpacity
          style={getButtonStyles('primary', 'large')}
          onPress={() => Alert.alert('Feature', 'This feature is under development')}
        >
          <Text style={getTextStyles('inverse')}>Book a Ride</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={getButtonStyles('secondary', 'large')}
          onPress={() => Alert.alert('Feature', 'This feature is under development')}
        >
          <Text style={getTextStyles('body')}>View Profile</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={getButtonStyles('secondary', 'large')}
          onPress={handleLogout}
        >
          <Text style={getTextStyles('body')}>Logout</Text>
        </TouchableOpacity>
      </View>

      {/* Footer */}
      <View style={styles.footer}>
        <Text style={getTextStyles('caption')}>
          Your session is securely maintained with Redux Persist.
        </Text>
      </View>
    </ScrollView>
  );
};

const styles = {
  welcomeContainer: {
    alignItems: 'center' as const,
    marginBottom: theme.spacing.xl,
    padding: theme.spacing.lg,
    backgroundColor: theme.colors.primary[50],
    borderRadius: theme.borderRadius.lg,
    ...theme.shadows.md,
  },
  infoContainer: {
    backgroundColor: theme.colors.semantic.surface,
    borderRadius: theme.borderRadius.md,
    padding: theme.spacing.lg,
    marginBottom: theme.spacing.lg,
    ...theme.shadows.sm,
  },
  infoRow: {
    flexDirection: 'row' as const,
    justifyContent: 'space-between' as const,
    alignItems: 'center' as const,
    paddingVertical: theme.spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.semantic.border,
  },
  actionsContainer: {
    gap: theme.spacing.md,
  },
  footer: {
    marginTop: theme.spacing.xl,
    alignItems: 'center' as const,
    paddingVertical: theme.spacing.lg,
  },
};

export default HomeScreen;
