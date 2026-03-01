import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  ImageBackground,
  Alert,
  Image,
} from 'react-native';
import { useRoute, RouteProp } from '@react-navigation/native';
import { useNavigation } from '@react-navigation/native';
import { FONTS } from '../constants/font';
import { ICONS } from '../constants';
import LinearGradient from 'react-native-linear-gradient';

const VerificationMethodScreen: React.FC = () => {
  const route =
    useRoute<
      RouteProp<{ params: { phoneNumber: string; email: string } }, 'params'>
    >();
  const navigation = useNavigation();

  const [phoneNumber, setPhoneNumber] = useState(
    route.params?.phoneNumber || '',
  );
  const [username, setUsername] = useState('');
  const [loading, setLoading] = useState(false);

  const onBack = () => {
    navigation.goBack();
  };

  const handleResendCode = async () => {
    try {
      setLoading(true);
      // TODO: Add logic to resend verification code
      Alert.alert(
        'Code Resent',
        'Verification code has been resent to your phone',
      );
    } catch (err) {
      Alert.alert('Error', 'Failed to resend code');
    } finally {
      setLoading(false);
    }
  };

  const handleContinue = async () => {
    if (!phoneNumber || !username) {
      Alert.alert('Validation Error', 'Please fill in all fields');
      return;
    }

    try {
      setLoading(true);
      // TODO: Add verification logic
      console.log('Verifying phone and username:', { phoneNumber, username });
      // Navigate to next screen
      // (navigation.navigate as any)('VerificationCode', { phoneNumber, username });
    } catch (err) {
      Alert.alert('Error', 'Verification failed');
    } finally {
      setLoading(false);
    }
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
          <ScrollView
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
          >
            {/* Header */}
            <View style={styles.header}>
              <TouchableOpacity onPress={onBack}>
                <Image
                  source={require('../../assets/icons/back_key.png')}
                  style={styles.backIcon}
                />
              </TouchableOpacity>
              <View style={styles.headerSpacer} />
            </View>

            {/* Main Panel with Gradient */}
            <LinearGradient
              colors={['#0C5D42', '#002F2E']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.gradientPanel}
            >
              {/* Title */}
              <Text style={styles.titleMain}>Almost there!</Text>

              {/* Subtitle */}
              <Text style={styles.subtitle}>
                Verify your number and username
              </Text>

              {/* Phone Number Input */}
              <View style={styles.inputContainer}>
                <View style={styles.inputRow}>
                  <View style={styles.iconBox}>
                    <Image
                      source={require('../../assets/icons/phone.png')}
                      style={styles.inputIcon}
                    />
                  </View>
                  <View style={styles.inputBox}>
                    <TextInput
                      style={styles.input}
                      value={phoneNumber}
                      onChangeText={setPhoneNumber}
                      placeholder="phone number"
                      placeholderTextColor="rgba(255, 255, 255, 0.6)"
                      editable={false}
                    />
                  </View>
                </View>
              </View>

              {/* Username Input */}
              <View style={styles.inputContainer}>
                <View style={styles.inputRow}>
                  <View style={styles.iconBox}>
                    <Image
                      source={require('../../assets/icons/user.png')}
                      style={styles.inputIcon}
                    />
                  </View>
                  <View style={styles.inputBox}>
                    <TextInput
                      style={styles.input}
                      value={username}
                      onChangeText={setUsername}
                      placeholder="@username"
                      placeholderTextColor="rgba(255, 255, 255, 0.6)"
                    />
                  </View>
                </View>
              </View>

              {/* Progress Indicator */}
              <View style={styles.progressContainer}>
                <View style={styles.progressDot} />
                <View style={styles.progressDot} />
                <View style={styles.progressDot} />
                <View style={styles.progressDot} />
              </View>

              {/* Resend Code Button */}
              <TouchableOpacity
                style={styles.resendButton}
                onPress={handleResendCode}
                disabled={loading}
              >
                <Text style={styles.resendButtonText}>Resend Code</Text>
              </TouchableOpacity>

              {/* Continue Button */}
              <TouchableOpacity
                style={[styles.continueButton, loading && { opacity: 0.7 }]}
                onPress={handleContinue}
                disabled={loading}
              >
                <Text style={styles.continueButtonText}>
                  {loading ? 'Please wait...' : 'Continue'}
                </Text>
              </TouchableOpacity>
            </LinearGradient>
          </ScrollView>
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
  scrollContent: {
    flexGrow: 1,
    paddingBottom: 40,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 20,
  },
  backIcon: {
    width: 24,
    height: 24,
    resizeMode: 'contain',
    tintColor: '#FFFFFF',
  },
  headerSpacer: {
    flex: 1,
  },
  gradientPanel: {
    marginHorizontal: 20,
    borderRadius: 20,
    padding: 24,
    marginTop: 20,
    marginBottom: 40,
  },
  titleMain: {
    fontSize: 32,
    fontFamily: FONTS.poppinsBold,
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 16,
    lineHeight: 40,
  },
  subtitle: {
    fontSize: 16,
    fontFamily: FONTS.poppinsRegular,
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 40,
    lineHeight: 24,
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
    height: 48,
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
    height: 48,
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
    fontSize: 16,
    lineHeight: 18,
    height: 48,
    fontFamily: FONTS.poppinsRegular,
    paddingVertical: 0,
    textAlignVertical: 'center',
    includeFontPadding: false,
  },
  progressContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 12,
    marginVertical: 40,
  },
  progressDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#FFFFFF',
  },
  resendButton: {
    backgroundColor: '#404040',
    borderRadius: 30,
    paddingVertical: 16,
    alignItems: 'center',
    marginBottom: 16,
  },
  resendButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
    fontFamily: FONTS.poppinsSemiBold,
  },
  continueButton: {
    backgroundColor: '#1A4D4C',
    borderRadius: 30,
    paddingVertical: 16,
    alignItems: 'center',
  },
  continueButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
    fontFamily: FONTS.poppinsSemiBold,
  },
});

export default VerificationMethodScreen;
