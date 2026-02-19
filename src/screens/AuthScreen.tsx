import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  ImageBackground,
  ScrollView,
  Image,
  Alert,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { FONTS } from '../constants/font';
import LinearGradient from 'react-native-linear-gradient';

const AuthScreen: React.FC = () => {
  const navigation = useNavigation();
  const [phoneNumber, setPhoneNumber] = useState('');

  const onBack = () => {
    navigation.goBack();
  };

  const handleContinue = () => {
    if (!phoneNumber) {
      Alert.alert('Error', 'Please enter your phone number');
      return;
    }
    // TODO: Navigate to next screen
    console.log('Continue with phone:', phoneNumber);
  };

  const handleGoogleSignIn = () => {
    // TODO: Implement Google Sign In
    console.log('Google Sign In');
  };

  const handleAppleSignIn = () => {
    // TODO: Implement Apple Sign In
    console.log('Apple Sign In');
  };

  const handleSignIn = () => {
    navigation.navigate('Login' as never);
  };

  const handleForgotPassword = () => {
    // TODO: Navigate to forgot password screen
    console.log('Forgot password');
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      <ImageBackground
        source={require('../../assets/images/bg_main.jpg')}
        style={styles.backgroundImage}
        resizeMode="cover"
      >
        {/* Dark overlay */}
        <View style={styles.overlay} />

        <SafeAreaView style={styles.safeArea}>
          {/* Header */}
          <View style={styles.header}>
            <TouchableOpacity onPress={onBack}>
              <Image
                source={require('../../assets/icons/back_key.png')}
                style={styles.backIcon}
              />
            </TouchableOpacity>
            <View style={styles.headerButton}>
              <Text style={styles.headerButtonText}>Create your account</Text>
            </View>
            <Text style={styles.exploreText}>Explore</Text>
          </View>

          {/* Centered Content */}
          <View style={styles.centeredContent}>
            <ScrollView
              contentContainerStyle={styles.scrollContent}
              showsVerticalScrollIndicator={false}
            >
              {/* Main Panel with Gradient */}
              <LinearGradient
                colors={['#0C5D42', '#002F2E']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.gradientPanel}
              >
                {/* Phone Number Input */}
                <View style={styles.inputContainer}>
                  <View style={styles.inputRow}>
                    <View style={styles.iconBox}>
                      <Image
                        source={require('../../assets/icons/phone2.png')}
                        style={styles.inputIcon}
                      />
                    </View>
                    <View style={styles.inputBox}>
                      <TextInput
                        style={styles.input}
                        value={phoneNumber}
                        onChangeText={setPhoneNumber}
                        placeholder="+234 803 *** ****"
                        placeholderTextColor="rgba(255, 255, 255, 0.6)"
                        keyboardType="phone-pad"
                      />
                    </View>
                  </View>
                </View>

                {/* Continue Button */}
                <TouchableOpacity
                  style={styles.continueButton}
                  onPress={handleContinue}
                >
                  <Text style={styles.continueButtonText}>Continue</Text>
                </TouchableOpacity>

                {/* Google Button */}
                <TouchableOpacity
                  style={styles.socialButton}
                  onPress={handleGoogleSignIn}
                >
                  <Image
                    source={require('../../assets/icons/google.png')}
                    style={styles.socialIcon}
                  />
                  <Text style={styles.socialButtonText}>Google</Text>
                </TouchableOpacity>

                {/* Apple Button */}
                <TouchableOpacity
                  style={styles.socialButton}
                  onPress={handleAppleSignIn}
                >
                  <Image
                    source={require('../../assets/icons/apple.png')}
                    style={styles.appleIcon}
                  />
                  <Text style={styles.socialButtonText}>Apple</Text>
                </TouchableOpacity>

                {/* Sign In Link */}
                <View style={styles.signInContainer}>
                  <Text style={styles.signInText}>
                    already have an account?{' '}
                  </Text>
                  <TouchableOpacity onPress={handleSignIn}>
                    <Text style={styles.signInLink}>SIGN IN</Text>
                  </TouchableOpacity>
                </View>

                {/* Forgot Password Link */}
                <TouchableOpacity
                  style={styles.forgotPasswordContainer}
                  onPress={handleForgotPassword}
                >
                  <Text style={styles.forgotPasswordText}>
                    Forgot your password?
                  </Text>
                </TouchableOpacity>
              </LinearGradient>
            </ScrollView>
          </View>

          {/* Terms & Conditions Footer */}
          <View style={styles.footer}>
            <Text style={styles.footerText}>
              By continuing, you automatically accept our{' '}
            </Text>
            <View style={styles.termsRow}>
              <TouchableOpacity>
                <Text style={styles.termsLink}>Terms & Conditions</Text>
              </TouchableOpacity>
              <Text style={styles.footerText}>, </Text>
              <TouchableOpacity>
                <Text style={styles.termsLink}>Privacy Policy</Text>
              </TouchableOpacity>
              <Text style={styles.footerText}> and </Text>
              <TouchableOpacity>
                <Text style={styles.termsLink}>Cookies Policy.</Text>
              </TouchableOpacity>
            </View>
          </View>
        </SafeAreaView>
      </ImageBackground>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  backgroundImage: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.9)',
  },
  safeArea: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 16,
  },
  backIcon: {
    width: 24,
    height: 24,
    resizeMode: 'contain',
    tintColor: '#FFFFFF',
  },
  headerButton: {
    backgroundColor: 'rgba(0, 47, 46, 0.8)',
    borderWidth: 1,
    borderColor: '#FFFFFF',
    borderRadius: 25,
    paddingHorizontal: 20,
    paddingVertical: 8,
  },
  headerButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
    fontFamily: FONTS.poppinsSemiBold,
  },
  exploreText: {
    fontSize: 18,
    fontFamily: FONTS.poppinsSemiBold,
    color: '#FFFFFF',
  },
  centeredContent: {
    flex: 1,
    justifyContent: 'center',
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
  },
  gradientPanel: {
    marginHorizontal: 20,
    borderRadius: 20,
    padding: 24,
  },
  inputContainer: {
    marginBottom: 20,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconBox: {
    width: 44,
    height: 40,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderLeftWidth: 1,
    borderRightWidth: 1,
    borderColor: '#FFFFFF',
    borderTopLeftRadius: 12,
    borderBottomLeftRadius: 12,
    borderTopRightRadius: 0,
    borderBottomRightRadius: 0,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 4,
  },
  inputBox: {
    flex: 1,
    height: 40,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderLeftWidth: 1,
    borderRightWidth: 1,
    borderColor: '#FFFFFF',
    borderTopLeftRadius: 0,
    borderBottomLeftRadius: 0,
    borderTopRightRadius: 12,
    borderBottomRightRadius: 12,
    paddingHorizontal: 12,
    flexDirection: 'row',
    alignItems: 'center',
  },
  inputIcon: {
    width: 20,
    height: 20,
    resizeMode: 'contain',
    tintColor: '#FFFFFF',
  },
  input: {
    flex: 1,
    color: '#FFFFFF',
    fontSize: 14,
    lineHeight: 16,
    height: 40,
    fontFamily: FONTS.poppinsRegular,
    paddingVertical: 0,
    textAlignVertical: 'center',
    includeFontPadding: false,
  },
  continueButton: {
    backgroundColor: '#000000',
    borderRadius: 30,
    paddingVertical: 12,
    alignItems: 'center',
    marginBottom: 16,
  },
  continueButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
    fontFamily: FONTS.poppinsSemiBold,
  },
  socialButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: '#FFFFFF',
    borderRadius: 30,
    paddingVertical: 10,
    marginBottom: 16,
  },
  socialIcon: {
    width: 18,
    height: 18,
    resizeMode: 'contain',
    marginRight: 10,
  },
  appleIcon: {
    width: 18,
    height: 18,
    resizeMode: 'contain',
    marginRight: 10,
    marginBottom: 4,
  },
  socialButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
    fontFamily: FONTS.poppinsSemiBold,
  },
  signInContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 16,
  },
  signInText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontFamily: FONTS.poppinsRegular,
  },
  signInLink: {
    color: '#F24822',
    fontSize: 14,
    fontWeight: '600',
    fontFamily: FONTS.wallPoet,
    fontStyle: 'italic',
  },
  forgotPasswordContainer: {
    alignItems: 'center',
    marginBottom: 16,
  },
  forgotPasswordText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontFamily: FONTS.poppinsSemiBold,
  },
  footer: {
    paddingHorizontal: 20,
    paddingBottom: 20,
    alignItems: 'center',
  },
  footerText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontFamily: FONTS.poppinsRegular,
    textAlign: 'center',
  },
  termsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    alignItems: 'center',
  },
  termsLink: {
    color: '#FFFFFF',
    fontSize: 12,
    fontFamily: FONTS.poppinsRegular,
    textDecorationLine: 'underline',
  },
});

export default AuthScreen;
