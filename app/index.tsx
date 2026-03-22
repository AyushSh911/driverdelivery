import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Dimensions, SafeAreaView, KeyboardAvoidingView, Platform } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

// Responsive height/width mappings
const { width, height } = Dimensions.get('window');

export default function AuthScreen() {
  const router = useRouter();
  const [step, setStep] = useState('email'); // 'email', 'phone', or 'otp'
  const [otp, setOtp] = useState(['', '', '', '', '', '']);

  const onLogin = () => {
    // Navigate to orders screen after successful login/otp
    router.replace('/orders');
  };

  const handleOtpChange = (index: number, val: string) => {
    let newOtp = [...otp];
    newOtp[index] = val;
    setOtp(newOtp);
    if (newOtp.every(x => x !== '')) {
      setTimeout(onLogin, 500); // auto login when full
    }
  };

  // responsive component sizes
  const iconSize = width * 0.08;
  const inputHeight = height * 0.075;
  const buttonHeight = height * 0.08;

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView 
        style={styles.container} 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <View style={styles.content}>
          
          <View style={styles.topSection}>
            {/* Logo box */}
            <View style={[styles.logoContainer, { width: width * 0.16, height: width * 0.16, borderRadius: width * 0.04 }]}>
              <Feather name="package" size={iconSize} color="#000" />
            </View>
            
            {step === 'email' && (
              <View style={styles.stepContainer}>
                <Text style={styles.titleText}>DRIVER{'\n'}ACCESS.</Text>
                
                <View style={styles.inputGroup}>
                  <View style={[styles.inputContainer, { height: inputHeight, borderRadius: width * 0.03 }]}>
                    <Feather name="mail" size={20} color="#737373" style={styles.inputIcon} />
                    <TextInput 
                      style={styles.input}
                      placeholder="Email Address"
                      placeholderTextColor="#737373"
                      defaultValue="driver@logistics.co"
                      keyboardType="email-address"
                      autoCapitalize="none"
                    />
                  </View>
                  
                  <View style={[styles.inputContainer, { height: inputHeight, borderRadius: width * 0.03 }]}>
                    <Feather name="lock" size={20} color="#737373" style={styles.inputIcon} />
                    <TextInput 
                      style={styles.input}
                      placeholder="Password"
                      placeholderTextColor="#737373"
                      defaultValue="••••••••"
                      secureTextEntry
                    />
                  </View>
                </View>
              </View>
            )}

            {step === 'phone' && (
              <View style={styles.stepContainer}>
                <Text style={styles.titleText}>VERIFY{'\n'}DEVICE.</Text>
                <Text style={styles.subtitleText}>Enter your phone number to receive a secure code.</Text>
                
                <View style={styles.inputGroup}>
                  <View style={[styles.inputContainer, { height: inputHeight, borderRadius: width * 0.03 }]}>
                    <Feather name="smartphone" size={20} color="#737373" style={styles.inputIcon} />
                    <TextInput 
                      style={styles.input}
                      placeholder="Phone Number"
                      placeholderTextColor="#737373"
                      keyboardType="phone-pad"
                    />
                  </View>
                </View>
              </View>
            )}

            {step === 'otp' && (
              <View style={styles.stepContainer}>
                <Text style={styles.titleText}>ENTER{'\n'}CODE.</Text>
                <Text style={styles.subtitleText}>Enter the 6-digit code sent to your device.</Text>
                
                <View style={styles.otpContainer}>
                  {otp.map((digit, i) => (
                    <TextInput 
                      key={i}
                      style={[styles.otpInput, { 
                        width: width * 0.12, 
                        height: height * 0.07, 
                        borderRadius: width * 0.02 
                      }]}
                      maxLength={1}
                      keyboardType="number-pad"
                      value={digit}
                      onChangeText={(val) => handleOtpChange(i, val)}
                    />
                  ))}
                </View>
              </View>
            )}
          </View>

          <TouchableOpacity 
            style={[styles.button, { height: buttonHeight, borderRadius: width * 0.03 }]}
            onPress={() => {
              if (step === 'email') setStep('phone');
              else if (step === 'phone') setStep('otp');
              else onLogin();
            }}
            activeOpacity={0.8}
          >
            <Text style={styles.buttonText}>
              {step === 'email' ? 'SECURE LOGIN' : step === 'phone' ? 'SEND OTP' : 'VERIFY & ENTER'}
            </Text>
            <Feather name="chevron-right" size={20} color="#000" />
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#000', // Deep black background matching UI
  },
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    justifyContent: 'space-between',
    paddingHorizontal: width * 0.06,
    paddingVertical: height * 0.05, // Use height ratio for padding
  },
  topSection: {
    flex: 1,
  },
  logoContainer: {
    backgroundColor: '#84cc16', // lime-500
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: height * 0.04,
    shadowColor: '#84cc16',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.4,
    shadowRadius: 20,
    elevation: 8,
  },
  stepContainer: {
    flex: 1,
  },
  titleText: {
    fontSize: width * 0.11, // large responsive text
    fontWeight: '900', // black
    color: '#fff',
    textTransform: 'uppercase',
    letterSpacing: -1,
    marginBottom: height * 0.03,
    lineHeight: width * 0.12,
  },
  subtitleText: {
    color: '#a3a3a3', // neutral-400
    fontWeight: '500',
    fontSize: width * 0.04,
    marginBottom: height * 0.03,
  },
  inputGroup: {
    gap: height * 0.02,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#171717', // neutral-900
    borderWidth: 1,
    borderColor: '#262626', // neutral-800
    paddingHorizontal: width * 0.04,
  },
  inputIcon: {
    marginRight: 12,
  },
  input: {
    flex: 1,
    color: '#fff',
    fontSize: width * 0.04,
    fontWeight: '500',
    height: '100%',
  },
  otpContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 4,
  },
  otpInput: {
    backgroundColor: '#171717', // neutral-900
    borderWidth: 1,
    borderColor: '#262626', // neutral-800
    color: '#fff',
    textAlign: 'center',
    fontSize: width * 0.06,
    fontWeight: 'bold',
  },
  button: {
    backgroundColor: '#84cc16', // lime-500
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  buttonText: {
    color: '#000',
    fontWeight: '900',
    textTransform: 'uppercase',
    letterSpacing: 2,
    fontSize: width * 0.035,
  },
});
