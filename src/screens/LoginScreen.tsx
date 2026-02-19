import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  SafeAreaView,
  StatusBar,
  ImageBackground,
  ScrollView,
  Image,
} from 'react-native';
import { useAppDispatch } from '../store/store';
import { loginUser } from '../store/slices/authSlice';
import { useNavigation } from '@react-navigation/native';
import { FONTS } from '../constants/font';
import LinearGradient from 'react-native-linear-gradient';

const LoginScreen: React.FC = () => {
  const dispatch = useAppDispatch();
  const navigation = useNavigation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const onBack = () => {
    navigation.goBack();
  };

  const handleLogin = async () => {
    if (!email || !password) {
      setError('Please enter both email and password');
      return;
    }

    setLoading(true);
    setError('');
    try {
      const result = await dispatch(
        loginUser({ email, password, role: 'passenger' }),
      );
      if (result.meta.requestStatus === 'rejected') {
        const errorMessage = result.payload || 'Something went wrong';
        setError(errorMessage);
        Alert.alert('Login Failed', errorMessage);
      } else {
        Alert.alert('Success', 'Logged in successfully');
      }
    } catch (err: any) {
      const errorMessage = err.message || 'Something went wrong';
      setError(errorMessage);
      Alert.alert('Login Failed', errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const handleForgotPassword = () => {
    // TODO: Navigate to forgot password screen
    console.log('Navigate to forgot password');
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
            <Text style={styles.exploreText}>Explore</Text>
            <View style={styles.headerSpacer} />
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
                {/* Logo Section */}
                <View style={styles.logoSection}>
                  <Text style={styles.switchText}>Switch</Text>
                  <Image
                    source={require('../../assets/images/s_logo.png')}
                    style={styles.sLogo}
                  />
                </View>

                {/* User Name */}
                <Text style={styles.userName}>Mary Asuquo-Eyo</Text>

                {/* Phone/Email Input */}
                <View style={styles.inputContainer}>
                  <Text style={styles.label}>Phone Number/Email</Text>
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
                        value={email}
                        onChangeText={setEmail}
                        placeholder="Enter your phone or email"
                        placeholderTextColor="rgba(255, 255, 255, 0.6)"
                        keyboardType="email-address"
                        autoCapitalize="none"
                      />
                    </View>
                  </View>
                </View>

                {/* Password Input */}
                <View style={styles.inputContainer}>
                  <Text style={styles.label}>Password</Text>
                  <View style={styles.inputRow}>
                    <TouchableOpacity
                      style={styles.iconBox}
                      onPress={() => setShowPassword(!showPassword)}
                    >
                      <Image
                        source={require('../../assets/icons/eye.png')}
                        style={styles.eyeIcon}
                      />
                    </TouchableOpacity>
                    <View style={styles.inputBox}>
                      <TextInput
                        style={styles.input}
                        value={password}
                        onChangeText={setPassword}
                        secureTextEntry={!showPassword}
                        placeholder="••••••"
                        placeholderTextColor="rgba(255, 255, 255, 0.6)"
                      />
                    </View>
                  </View>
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

                {/* Error Message */}
                {error && <Text style={styles.errorText}>{error}</Text>}

                {/* Login Button */}
                <TouchableOpacity
                  style={[styles.loginButton, loading && { opacity: 0.7 }]}
                  onPress={handleLogin}
                  disabled={loading}
                >
                  <Text style={styles.loginButtonText}>
                    {loading ? 'Please wait...' : 'Login'}
                  </Text>
                </TouchableOpacity>
              </LinearGradient>
            </ScrollView>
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
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
  },
  centeredContent: {
    flex: 1,
    justifyContent: 'center',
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
  exploreText: {
    fontSize: 18,
    fontFamily: FONTS.poppinsSemiBold,
    color: '#FFFFFF',
  },
  headerSpacer: {
    width: 24,
  },
  gradientPanel: {
    marginHorizontal: 20,
    borderRadius: 20,
    padding: 24,
  },
  logoSection: {
    alignItems: 'center',
    marginBottom: 8,
    flexDirection: 'row',
    justifyContent: 'center',
  },
  switchText: {
    fontSize: 40,
    fontFamily: FONTS.poppinsBold,
    color: '#FFFFFF',
  },
  sLogo: {
    width: 16,
    height: 16,
    resizeMode: 'contain',
    marginLeft: 6,
    marginTop: -24,
  },
  userName: {
    fontSize: 18,
    fontFamily: FONTS.poppinsSemiBold,
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 40,
  },
  inputContainer: {
    marginBottom: 20,
  },
  label: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '500',
    marginBottom: 8,
    fontFamily: FONTS.poppinsMedium,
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
  eyeIcon: {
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
  forgotPasswordContainer: {
    alignItems: 'center',
    marginVertical: 20,
  },
  forgotPasswordText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontFamily: FONTS.poppinsSemiBold,
  },
  errorText: {
    color: '#FF6B6B',
    fontSize: 12,
    textAlign: 'center',
    marginBottom: 16,
    fontFamily: FONTS.poppinsRegular,
  },
  loginButton: {
    backgroundColor: '#1A4D4C',
    borderRadius: 30,
    paddingVertical: 12,
    alignItems: 'center',
    marginTop: 20,
  },
  loginButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '600',
    fontFamily: FONTS.poppinsSemiBold,
  },
});

export default LoginScreen;
