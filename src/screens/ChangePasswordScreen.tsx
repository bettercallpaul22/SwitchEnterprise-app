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

const ChangePasswordScreen: React.FC = () => {
  const navigation = useNavigation();
  const [password, setPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const onBack = () => {
    navigation.goBack();
  };

  const handleConfirm = () => {
    // TODO: Hook up change password flow
    console.log('Change password', { password, newPassword, confirmPassword });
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
              <View>
                <Image
                  source={require('../../assets/icons/password_change.png')}
                  style={styles.changeIcon}
                />
              </View>

              <Text style={styles.title}>Change password</Text>

              <View style={styles.fieldGroup}>
                <View style={styles.labelContainer}>
                  <Text style={styles.fieldLabel}>Password</Text>
                  <Text style={styles.required}>*</Text>
                </View>
                <View style={styles.inputShell}>
                  <TextInput
                    style={styles.input}
                    value={password}
                    onChangeText={setPassword}
                    secureTextEntry
                  />
                </View>
              </View>

              <View style={styles.fieldGroup}>
                <View style={styles.labelContainer}>
                  <Text style={styles.fieldLabel}>New</Text>
                  <Text style={styles.required}>*</Text>
                </View>
                <View style={styles.inputShell}>
                  <TextInput
                    style={styles.input}
                    value={newPassword}
                    onChangeText={setNewPassword}
                    secureTextEntry
                  />
                </View>
              </View>

              <View style={styles.fieldGroup}>
                <View style={styles.labelContainer}>
                  <Text style={styles.fieldLabel}>Confirm</Text>
                  <Text style={styles.required}>*</Text>
                </View>
                <View style={styles.inputShell}>
                  <TextInput
                    style={styles.input}
                    value={confirmPassword}
                    onChangeText={setConfirmPassword}
                    secureTextEntry
                  />
                </View>
              </View>

              <TouchableOpacity
                style={styles.confirmButton}
                onPress={handleConfirm}
              >
                <Text style={styles.confirmButtonText}>Confirm</Text>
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
  backButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 6,
  },
  backIcon: {
    width: 20,
    height: 20,
    resizeMode: 'contain',
    tintColor: '#FFFFFF',
    marginTop: 6,
  },
  content: {
    alignItems: 'center',
    marginTop: 24,
  },
  iconCircle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.4)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
  },
  changeIcon: {
    width: 90,
    height: 90,
    resizeMode: 'contain',
  },
  title: {
    fontSize: 28,
    fontFamily: FONTS.poppinsBold,
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 24,
  },
  fieldGroup: {
    width: '100%',
    marginBottom: 28,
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
  confirmButton: {
    backgroundColor: '#002F2E',
    borderRadius: 28,
    paddingVertical: 14,
    paddingHorizontal: 32,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 24,
    width: '100%',
  },
  confirmButtonText: {
    fontSize: 16,
    fontFamily: FONTS.poppinsSemiBold,
    color: '#FFFFFF',
  },
});

export default ChangePasswordScreen;
