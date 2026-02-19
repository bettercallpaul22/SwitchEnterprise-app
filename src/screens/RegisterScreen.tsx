import React, { useState } from 'react';
import { FONTS } from '../constants/font';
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
import { useNavigation } from '@react-navigation/native';
import { useAppDispatch } from '../store/store';
import { registerPassenger } from '../store/slices/authSlice';
import Ionicons from 'react-native-vector-icons/Ionicons';
import LinearGradient from 'react-native-linear-gradient';

const RegisterScreen: React.FC = () => {
  const dispatch = useAppDispatch();
  const navigation = useNavigation();

  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [birthday, setBirthday] = useState('');
  const [gender, setGender] = useState<'male' | 'female' | null>(null);
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [emailMarketing, setEmailMarketing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const onBack = () => {
    navigation.goBack();
  };

  const handleDonePress = async () => {
    // Validation
    if (
      !firstName ||
      !lastName ||
      !username ||
      !email ||
      !birthday ||
      !gender ||
      !password ||
      !confirmPassword
    ) {
      setError('All fields are required');
      return;
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    try {
      setLoading(true);
      setError('');

      // Dispatch registration action
      const response = await dispatch(
        registerPassenger({
          firstName,
          lastName,
          username,
          email,
          password,
          birthday,
          gender,
          emailNotifications: emailMarketing,
        }),
      ).unwrap();

      console.log('Registration response:', response);

      // Navigate to verification method screen
      (navigation.navigate as any)('VerificationMethod', {
        email,
      });
    } catch (err: any) {
      console.error('Registration error:', err);
      const errorMessage =
        err?.message ||
        err?.error?.message ||
        'An error occurred during registration. Please try again.';
      setError(errorMessage);
      Alert.alert('Registration Failed', errorMessage);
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
              <View style={styles.headerButton}>
                <Text style={styles.headerButtonText}>Create your account</Text>
              </View>
              <View style={styles.headerSpacer} />
            </View>

            {/* Profile Picture Placeholder */}
            <View style={styles.profilePictureContainer}>
              <View style={styles.profilePicture}>
                <Image
                  source={require('../../assets/icons/camera.png')}
                  style={styles.cameraIcon}
                />
              </View>
            </View>

            {/* Main Panel with Gradient */}
            <LinearGradient
              colors={['#0C5D42', '#002F2E']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.gradientPanel}
            >
              {/* First Name */}
              <View style={styles.inputContainer}>
                <Text style={styles.label}>First Name</Text>
                <View style={styles.inputRow}>
                  <View style={styles.iconBox}>
                    <Image
                      source={require('../../assets/icons/user1.png')}
                      style={styles.inputIcon}
                    />
                  </View>
                  <View style={styles.inputBox}>
                    <TextInput
                      style={styles.input}
                      value={firstName}
                      onChangeText={setFirstName}
                      placeholder="Mary"
                      placeholderTextColor="rgba(255, 255, 255, 0.6)"
                    />
                  </View>
                </View>
              </View>

              {/* Last Name */}
              <View style={styles.inputContainer}>
                <Text style={styles.label}>Last Name</Text>
                <View style={styles.inputRow}>
                  <View style={styles.iconBox}>
                    <Image
                      source={require('../../assets/icons/user1.png')}
                      style={styles.inputIcon}
                    />
                  </View>
                  <View style={styles.inputBox}>
                    <TextInput
                      style={styles.input}
                      value={lastName}
                      onChangeText={setLastName}
                      placeholder="Asuquo-Eyo"
                      placeholderTextColor="rgba(255, 255, 255, 0.6)"
                    />
                  </View>
                </View>
              </View>

              {/* Username */}
              <View style={styles.inputContainer}>
                <Text style={styles.label}>Username</Text>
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
                      placeholder="@mimi_eyo"
                      placeholderTextColor="rgba(255, 255, 255, 0.6)"
                    />
                    {username.trim().length >= 3 && (
                      <Image
                        source={require('../../assets/icons/verified.png')}
                        style={styles.validationIcon}
                      />
                    )}
                  </View>
                </View>
              </View>

              {/* Email Address */}
              <View style={styles.inputContainer}>
                <Text style={styles.label}>Email Address</Text>
                <View style={styles.inputRow}>
                  <View style={styles.iconBox}>
                    <Image
                      source={require('../../assets/icons/mail.png')}
                      style={styles.inputIcon}
                    />
                  </View>
                  <View style={styles.inputBox}>
                    <TextInput
                      style={styles.input}
                      value={email}
                      onChangeText={setEmail}
                      placeholder="asquomimi@gmail.com"
                      keyboardType="email-address"
                      autoCapitalize="none"
                      placeholderTextColor="rgba(255, 255, 255, 0.6)"
                    />
                  </View>
                </View>
              </View>

              {/* Birthday */}
              <View style={styles.inputContainer}>
                <Text style={styles.label}>Birthday</Text>
                <View style={styles.inputRow}>
                  <View style={styles.iconBox}>
                    <Image
                      source={require('../../assets/icons/birthday.png')}
                      style={styles.inputIcon}
                    />
                  </View>
                  <View style={styles.inputBox}>
                    <TextInput
                      style={styles.input}
                      value={birthday}
                      onChangeText={setBirthday}
                      placeholder="e. g dd/mm/yy"
                      placeholderTextColor="rgba(255, 255, 255, 0.6)"
                    />
                  </View>
                </View>
              </View>

              {/* Gender Selection */}
              <View style={styles.inputContainer}>
                <View style={styles.genderContainer}>
                  <TouchableOpacity
                    style={styles.genderOption}
                    onPress={() => setGender('male')}
                  >
                    <View
                      style={[
                        styles.radioButton,
                        gender === 'male' && styles.radioButtonSelected,
                      ]}
                    >
                      {gender === 'male' && (
                        <View style={styles.radioButtonInner} />
                      )}
                    </View>
                    <Text style={styles.genderText}>Male</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={styles.genderOption}
                    onPress={() => setGender('female')}
                  >
                    <View
                      style={[
                        styles.radioButton,
                        gender === 'female' && styles.radioButtonSelected,
                      ]}
                    >
                      {gender === 'female' && (
                        <View style={styles.radioButtonInner} />
                      )}
                    </View>
                    <Text style={styles.genderText}>Female</Text>
                  </TouchableOpacity>
                </View>
              </View>

              {/* Password */}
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
                      style={[styles.input, styles.passwordInput]}
                      value={password}
                      onChangeText={setPassword}
                      secureTextEntry={!showPassword}
                      placeholder="••••••"
                      placeholderTextColor="rgba(255, 255, 255, 0.6)"
                    />
                  </View>
                </View>
              </View>

              {/* Confirm Password */}
              <View style={styles.inputContainer}>
                <Text style={styles.label}>Confirm Password</Text>
                <View style={styles.inputRow}>
                  <TouchableOpacity
                    style={styles.iconBox}
                    onPress={() => setShowConfirmPassword(!showConfirmPassword)}
                  >
                    <Image
                      source={require('../../assets/icons/eye.png')}
                      style={styles.eyeIcon}
                    />
                  </TouchableOpacity>
                  <View style={styles.inputBox}>
                    <TextInput
                      style={[styles.input, styles.passwordInput]}
                      value={confirmPassword}
                      onChangeText={setConfirmPassword}
                      secureTextEntry={!showConfirmPassword}
                      placeholder="••••••"
                      placeholderTextColor="rgba(255, 255, 255, 0.6)"
                    />
                  </View>
                </View>
              </View>

              {/* Done Button */}
              <TouchableOpacity
                style={[styles.doneButton, loading && { opacity: 0.7 }]}
                onPress={handleDonePress}
                disabled={loading}
              >
                <Text style={styles.doneButtonText}>
                  {loading ? 'Please wait...' : 'Done'}
                </Text>
              </TouchableOpacity>

              {error && <Text style={styles.errorText}>{error}</Text>}

              {/* Information Text */}
              <Text style={styles.infoText}>
                Your information is safe & will not be shared.
              </Text>
              <Text style={styles.infoText}>
                Confirm your birthday for a personalized experience.
              </Text>

              {/* Email Marketing Checkbox */}
              <View style={styles.checkboxContainer}>
                <TouchableOpacity
                  style={styles.checkbox}
                  onPress={() => setEmailMarketing(!emailMarketing)}
                >
                  {emailMarketing && (
                    <Ionicons name="checkmark" size={14} color="#0C5D42" />
                  )}
                </TouchableOpacity>
                <Text style={styles.checkboxText}>
                  Send me free food, promos & birthday deals via email
                </Text>
              </View>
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
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 20,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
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
  },
  headerSpacer: {
    width: 40,
  },
  profilePictureContainer: {
    alignItems: 'center',
    marginTop: 10,
    marginBottom: 20,
  },
  profilePicture: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderWidth: 2,
    borderColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  gradientPanel: {
    marginHorizontal: 20,
    borderRadius: 20,
    padding: 24,
    marginTop: 10,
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
    width: 18,
    height: 18,
    resizeMode: 'contain',
    tintColor: '#FFFFFF',
  },
  backIcon: {
    width: 24,
    height: 24,
    resizeMode: 'contain',
    tintColor: '#FFFFFF',
  },
  cameraIcon: {
    width: 40,
    height: 40,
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
  passwordInput: {
    paddingRight: 8,
  },
  validationIcon: {
    marginLeft: 8,
    width: 20,
    height: 20,
    resizeMode: 'contain',
    tintColor: '#4CAF50',
  },
  genderContainer: {
    flexDirection: 'row',
    gap: 20,
    justifyContent: 'center',
    width: '100%',
  },
  genderOption: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  radioButton: {
    width: 18,
    height: 18,
    borderRadius: 9,
    borderWidth: 1.5,
    borderColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
  },
  radioButtonSelected: {
    borderColor: '#FFFFFF',
  },
  radioButtonInner: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#FFFFFF',
  },
  genderText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontFamily: FONTS.poppinsRegular,
  },
  doneButton: {
    backgroundColor: '#002F2E',
    borderRadius: 30,
    paddingVertical: 12,
    alignItems: 'center',
    marginTop: 10,
    marginBottom: 16,
  },
  doneButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
    fontFamily: FONTS.poppinsSemiBold,
  },
  errorText: {
    color: '#FF6B6B',
    fontSize: 12,
    textAlign: 'center',
    marginTop: 8,
    fontFamily: FONTS.poppinsRegular,
  },
  infoText: {
    color: '#FFFFFF',
    fontSize: 12,
    textAlign: 'center',
    marginBottom: 8,
    lineHeight: 18,
    fontFamily: FONTS.poppinsRegular,
  },
  checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 16,
  },
  checkbox: {
    width: 18,
    height: 18,
    borderWidth: 1.5,
    borderColor: '#FFFFFF',
    borderRadius: 3,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
    backgroundColor: '#FFFFFF',
  },
  checkboxText: {
    flex: 1,
    color: '#FFFFFF',
    fontSize: 14,
    lineHeight: 20,
    fontFamily: FONTS.poppinsRegular,
  },
});

export default RegisterScreen;
