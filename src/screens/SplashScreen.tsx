import React, { useEffect, useState } from 'react';
import { View, Animated, Easing } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { componentStyles, theme } from '../styles';

const SplashScreen: React.FC = () => {
  const navigation = useNavigation();
  const [logoAnimation] = useState(new Animated.Value(0));
  const [textAnimation] = useState(new Animated.Value(0));

  useEffect(() => {
    // Start animations
    Animated.parallel([
      Animated.timing(logoAnimation, {
        toValue: 1,
        duration: 1000,
        easing: Easing.out(Easing.ease),
        useNativeDriver: true,
      }),
      Animated.timing(textAnimation, {
        toValue: 1,
        duration: 1500,
        easing: Easing.out(Easing.ease),
        useNativeDriver: true,
      }),
    ]).start();

    // Navigate to Auth screen after splash animation
    const timer = setTimeout(() => {
      navigation.navigate('Auth' as never);
    }, 2000);

    return () => clearTimeout(timer);
  }, [logoAnimation, textAnimation, navigation]);

  return (
    <View style={componentStyles.container}>
      {/* Logo */}
      <View style={styles.logoContainer}>
        <Animated.View
          style={[
            styles.logo,
            {
              transform: [
                {
                  scale: logoAnimation.interpolate({
                    inputRange: [0, 1],
                    outputRange: [0.5, 1],
                  }),
                },
                {
                  rotate: logoAnimation.interpolate({
                    inputRange: [0, 1],
                    outputRange: ['0deg', '360deg'],
                  }),
                },
              ],
              opacity: logoAnimation,
            },
          ]}
        >
          {/* Simple logo design */}
          <View style={styles.logoCircle}>
            <View style={styles.logoInnerCircle} />
          </View>
        </Animated.View>
      </View>

      {/* App Name */}
      <Animated.View
        style={[
          styles.textContainer,
          {
            opacity: textAnimation,
            transform: [
              {
                translateY: textAnimation.interpolate({
                  inputRange: [0, 1],
                  outputRange: [20, 0],
                }),
              },
            ],
          },
        ]}
      >
        <View style={styles.appName}>
          <View style={styles.appNameText}>
            <View style={styles.appNameLetter} />
            <View style={styles.appNameLetter} />
            <View style={styles.appNameLetter} />
          </View>
        </View>
      </Animated.View>

      {/* Loading indicator */}
      {/* <View style={styles.loadingContainer}>
        <View style={styles.loadingDots}>
          <View style={styles.loadingDot} />
          <View style={[styles.loadingDot, { marginLeft: theme.spacing.sm }]} />
          <View style={[styles.loadingDot, { marginLeft: theme.spacing.sm }]} />
        </View>
      </View> */}
    </View>
  );
};

const styles = {
  logoContainer: {
    flex: 1,
    justifyContent: 'center' as const,
    alignItems: 'center' as const,
  },
  logo: {
    width: 120,
    height: 120,
    justifyContent: 'center' as const,
    alignItems: 'center' as const,
  },
  logoCircle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: theme.colors.primary[500],
    justifyContent: 'center' as const,
    alignItems: 'center' as const,
    shadowColor: theme.colors.primary[500],
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 10,
  },
  logoInnerCircle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: theme.colors.semantic.surface,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 4,
  },
  textContainer: {
    flex: 1,
    justifyContent: 'flex-end' as const,
    alignItems: 'center' as const,
    marginBottom: theme.spacing.xl * 2,
  },
  appName: {
    width: 200,
    height: 40,
    backgroundColor: theme.colors.semantic.surface,
    borderRadius: theme.borderRadius.lg,
    justifyContent: 'center' as const,
    alignItems: 'center' as const,
    ...theme.shadows.lg,
  },
  appNameText: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
  },
  appNameLetter: {
    width: 20,
    height: 20,
    backgroundColor: theme.colors.primary[500],
    borderRadius: theme.borderRadius.md,
    marginHorizontal: theme.spacing.sm,
  },
  loadingContainer: {
    position: 'absolute' as const,
    bottom: theme.spacing.xl * 2,
    left: 0,
    right: 0,
    alignItems: 'center' as const,
  },
  loadingDots: {
    flexDirection: 'row' as const,
  },
  loadingDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: theme.colors.primary[500],
    opacity: 0.3,
  },
};

export default SplashScreen;