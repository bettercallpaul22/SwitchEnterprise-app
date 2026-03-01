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
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { FONTS } from '../constants/font';

const ForgotPasswordScreen: React.FC = () => {
  const navigation = useNavigation();
  const [email, setEmail] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');

  const onBack = () => {
    navigation.goBack();
  };

  const handleSendResetCode = () => {
    navigation.navigate('ChangePassword' as never);
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      <ImageBackground
        source={require('../../assets/images/bg_main.jpg')}
        style={styles.backgroundImage}
        resizeMode="cover"
      >
        <View style={styles.overlay} />
        <SafeAreaView style={styles.safeArea}>
          <ScrollView
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
          >
            <TouchableOpacity onPress={onBack}>
              <Image
                source={require('../../assets/icons/back_key.png')}
                style={styles.backIcon}
              />
            </TouchableOpacity>

            <View style={styles.content}>
              <Image
                source={require('../../assets/icons/password_lock.png')}
                style={styles.lockIcon}
              />

              <Text style={styles.title}>Forgot your password?</Text>
              <Text style={styles.subtitle}>
                Enter the email address you signed up with below and we will
                send you a code to help reset your password
              </Text>

              <View style={styles.fieldGroup}>
                <View style={styles.labelContainer}>
                  <Text style={styles.fieldLabel}>E-mail</Text>
                  <Text style={styles.required}>*</Text>
                </View>
                <View style={styles.inputShell}>
                  <TextInput
                    style={styles.input}
                    value={email}
                    onChangeText={setEmail}
                    placeholder=""
                    placeholderTextColor="rgba(255, 255, 255, 0.5)"
                    keyboardType="email-address"
                    autoCapitalize="none"
                  />
                </View>
              </View>

              <Text style={styles.altMethodText}>Try another method</Text>

              <View style={styles.fieldGroup}>
                <View style={styles.labelContainer}>
                  <Text style={styles.fieldLabel}>Phone No</Text>
                  <Text style={styles.required}>*</Text>
                </View>
                <View style={styles.inputShell}>
                  <TextInput
                    style={styles.input}
                    value={phoneNumber}
                    onChangeText={setPhoneNumber}
                    placeholder=""
                    placeholderTextColor="rgba(255, 255, 255, 0.5)"
                    keyboardType="phone-pad"
                  />
                </View>
              </View>

              <TouchableOpacity
                style={styles.sendButton}
                onPress={handleSendResetCode}
              >
                <Text style={styles.sendButtonText}>Send reset code</Text>
              </TouchableOpacity>
            </View>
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
    paddingHorizontal: 24,
    paddingBottom: 40,
  },
  //   backButton: {
  //     width: 36,
  //     height: 36,
  //     borderRadius: 18,
  //     borderWidth: 1,
  //     borderColor: '#FFFFFF',
  //     alignItems: 'center',
  //     justifyContent: 'center',
  //     marginTop: 6,
  //   },
  backIcon: {
    width: 24,
    height: 24,
    marginTop: 6,
    resizeMode: 'contain',
    tintColor: '#FFFFFF',
  },
  content: {
    alignItems: 'center',
    marginTop: 24,
  },
  lockIcon: {
    width: 110,
    height: 110,
    resizeMode: 'contain',
    marginBottom: 24,
  },
  title: {
    fontSize: 28,
    fontFamily: FONTS.poppinsBold,
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 12,
  },
  subtitle: {
    fontSize: 14,
    fontFamily: FONTS.poppinsRegular,
    color: 'rgba(255, 255, 255, 0.8)',
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 28,
  },
  fieldGroup: {
    width: '100%',
    marginBottom: 22,
    position: 'relative',
  },
  labelContainer: {
    position: 'absolute',
    top: -10,
    left: 18,
    paddingHorizontal: 8,
    backgroundColor: '#000000',
    flexDirection: 'row',
    alignItems: 'center',
    zIndex: 1,
  },
  fieldLabel: {
    fontSize: 14,
    fontFamily: FONTS.poppinsSemiBold,
    color: '#FFFFFF',
  },
  required: {
    fontSize: 14,
    fontFamily: FONTS.poppinsSemiBold,
    color: '#FFFFFF',
    marginLeft: 2,
  },
  inputShell: {
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.5)',
    borderRadius: 16,
    height: 44,
    paddingHorizontal: 14,
    justifyContent: 'center',
  },
  input: {
    fontSize: 14,
    fontFamily: FONTS.poppinsRegular,
    color: '#FFFFFF',
    paddingVertical: 0,
  },
  altMethodText: {
    fontSize: 14,
    fontFamily: FONTS.poppinsSemiBold,
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 18,
  },
  sendButton: {
    backgroundColor: '#002F2E',
    borderRadius: 28,
    paddingVertical: 14,
    paddingHorizontal: 32,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 24,
    width: '100%',
  },
  sendButtonText: {
    fontSize: 16,
    fontFamily: FONTS.poppinsSemiBold,
    color: '#FFFFFF',
  },
});

export default ForgotPasswordScreen;
