import React, { useState } from 'react';
import { View, Text, Button } from 'react-native';
import * as LocalAuthentication from 'expo-local-authentication';

export default function TestingAuthentication() {
  const [biometricType, setBiometricType] = useState(null);

  const checkBiometricSupport = async () => {
    const supported = await LocalAuthentication.hasHardwareAsync();
    if (supported) {
      const biometricType = await LocalAuthentication.supportedAuthenticationTypesAsync();
      setBiometricType(biometricType);
    }
  };

  const authenticate = async () => {
    const isAuthenticated = await LocalAuthentication.authenticateAsync();
    if (isAuthenticated.success) {
      console.log('Authentication successful!');
    } else {
      console.log('Authentication failed!');
    }
  };

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>Biometric Type: {biometricType}</Text>
      <Button title="Check Biometric Support" onPress={checkBiometricSupport} />
      <Button title="Authenticate" onPress={authenticate} />
    </View>
  );
}
