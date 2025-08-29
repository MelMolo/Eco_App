import React, { useCallback, useEffect, useState } from 'react';
import * as SplashScreen from 'expo-splash-screen';
import * as Font from 'expo-font';
import { View } from 'react-native';
import Navigation from './navigation/index';

export default function App() {
  const [appIsReady, setAppIsReady] = useState(false);

  useEffect(() => {
    async function prepare() {
      try {
        await SplashScreen.preventAutoHideAsync();
        await Font.loadAsync({
          'Julee-Regular': require('./assets/fonts/Julee-Regular.ttf'),
          'Nunito-VariableFont_wght': require('./assets/fonts/Nunito-VariableFont_wght.ttf'),
          'Nunito-Italic-VariableFont_wght': require('./assets/fonts/Nunito-Italic-VariableFont_wght.ttf'),
        });
      } catch (e) {
        console.warn(e);
      } finally {
        setAppIsReady(true);
      }
    }

    prepare();
  }, []);

  const onLayoutRootView = useCallback(async () => {
    if (appIsReady) {
      await SplashScreen.hideAsync();
    }
  }, [appIsReady]);

  if (!appIsReady) return null;

  return (
    <View style={{ flex: 1 }} onLayout={onLayoutRootView}>
      {/* On laisse NavigationContainer dans navigation/index.tsx */}
      <Navigation />
    </View>
  );
}
