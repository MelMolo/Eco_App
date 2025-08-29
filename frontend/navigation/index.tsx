import React from 'react';
import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import AuthNavigator from './AuthNavigator';
import * as Linking from 'expo-linking';

const linking = {
  prefixes: ['frontend://'],
  config: {
    screens: {
      SetPassword: 'set-password',
      Login: 'login',
      // autres écrans si besoin
    },
  },
};

export default function Navigation() {
  return (
    <NavigationContainer linking={linking} fallback={<></>}>
      <AuthNavigator />
    </NavigationContainer>
  );
}
