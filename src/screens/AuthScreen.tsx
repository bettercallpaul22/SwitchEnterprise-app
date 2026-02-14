import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { componentStyles, getTextStyles, getButtonStyles, theme } from '../styles';

const AuthScreen: React.FC = () => {
  const navigation = useNavigation();

  return (
    <ScrollView
      contentContainerStyle={componentStyles.safeAreaContainer}
      style={componentStyles.container}
    >
      {/* Header */}
      <View style={styles.header}>
        <Text style={getTextStyles('heading')}>Welcome to SwitcRider</Text>
        <Text style={getTextStyles('subheading')}>
          Your trusted ride-hailing platform
        </Text>
      </View>

      {/* Actions */}
      <View style={styles.actionsContainer}>
        <TouchableOpacity
          style={getButtonStyles('primary', 'large')}
          onPress={() => navigation.navigate('Login' as never)}
        >
          <Text style={getTextStyles('inverse')}>Login</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={getButtonStyles('secondary', 'large')}
          onPress={() => navigation.navigate('Register' as never)}
        >
          <Text style={getTextStyles('body')}>Register</Text>
        </TouchableOpacity>
      </View>

      {/* Features */}
      <View style={styles.featuresContainer}>
        <Text style={getTextStyles('subheading')}>Features</Text>
        
        <View style={styles.featureItem}>
          <Text style={getTextStyles('body')}>✓</Text>
          <Text style={getTextStyles('body')}> Secure authentication</Text>
        </View>

        <View style={styles.featureItem}>
          <Text style={getTextStyles('body')}>✓</Text>
          <Text style={getTextStyles('body')}> Redux state management</Text>
        </View>

        <View style={styles.featureItem}>
          <Text style={getTextStyles('body')}>✓</Text>
          <Text style={getTextStyles('body')}> Persistent sessions</Text>
        </View>

        <View style={styles.featureItem}>
          <Text style={getTextStyles('body')}>✓</Text>
          <Text style={getTextStyles('body')}> Passenger & Driver support</Text>
        </View>
      </View>

      {/* Footer */}
      <View style={styles.footer}>
        <Text style={getTextStyles('caption')}>
          Built with React Native, Redux Toolkit, and Redux Persist
        </Text>
      </View>
    </ScrollView>
  );
};

const styles = {
  header: {
    alignItems: 'center' as const,
    marginBottom: theme.spacing.xl,
    padding: theme.spacing.lg,
    backgroundColor: theme.colors.primary[50],
    borderRadius: theme.borderRadius.lg,
    ...theme.shadows.md,
  },
  actionsContainer: {
    gap: theme.spacing.md,
    marginBottom: theme.spacing.xl,
  },
  featuresContainer: {
    backgroundColor: theme.colors.semantic.surface,
    borderRadius: theme.borderRadius.md,
    padding: theme.spacing.lg,
    ...theme.shadows.sm,
  },
  featureItem: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    paddingVertical: theme.spacing.sm,
  },
  footer: {
    marginTop: theme.spacing.xl,
    alignItems: 'center' as const,
    paddingVertical: theme.spacing.lg,
  },
};

export default AuthScreen;
