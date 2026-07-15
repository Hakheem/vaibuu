import React, { useEffect, useState } from 'react';
import { View, ActivityIndicator, StyleSheet } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { router } from 'expo-router';
import { useTheme } from '@/context/ThemeContext';

const ONBOARDING_KEY = '@vaibuu_onboarding_complete';

/**
 * App entry — checks whether onboarding has been completed.
 * • First launch → /onboarding
 * • Returning user → /(tabs)
 */
export default function Index() {
  const { colors } = useTheme();
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    const checkOnboarding = async () => {
      try {
        const value = await AsyncStorage.getItem(ONBOARDING_KEY);
        if (value === 'true') {
          router.replace('/(tabs)');
        } else {
          router.replace('/onboarding');
        }
      } catch {
        // On error, show onboarding to be safe
        router.replace('/onboarding');
      } finally {
        setChecking(false);
      }
    };

    checkOnboarding();
  }, []);

  // Show a brief loading state while we check async storage
  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ActivityIndicator size="large" color={colors.primary} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
