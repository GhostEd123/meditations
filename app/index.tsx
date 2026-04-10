import React from 'react';
import { View, Text, StyleSheet, Dimensions, TouchableOpacity } from 'react-native';
import { Colors } from '@/constants/theme';
import { PrimaryButton } from '@/components/PrimaryButton';
import { router, Redirect } from 'expo-router';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { AppLogo } from '@/components/AppLogo';

const { width, height } = Dimensions.get('window');
const isLoggedIn = true;

export default function LandingScreen() {
  if (isLoggedIn) {
    return <Redirect href="/(tabs)" />;
  }

  const theme = useColorScheme() ?? 'light';
  const colors = Colors[theme];
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.container, { backgroundColor: colors.background ?? '#F5F5F5' }]}>
  
      <AppLogo />
      
      <View style={[styles.bottomSection, { paddingBottom: insets.bottom + 24 }]}>
        <Text style={[styles.title, { color: colors.darkText }]}>We are what we do</Text>
        <Text style={[styles.subtitle, { color: colors.lightText }]}>
          Thousand of people are using silent moon{'\n'}for smalls meditation
        </Text>

        <PrimaryButton
          title="SIGN UP"
          onPress={() => router.push('/sign-up')}
          style={styles.button}
        />

        <View style={styles.loginContainer}>
          <Text style={[styles.loginText, { color: colors.lightText }]}>ALREADY HAVE AN ACCOUNT? </Text>
          <TouchableOpacity onPress={() => router.push('/sign-in')}>
            <Text style={[styles.loginLink, { color: colors.primary }]}>LOG IN</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  bottomSection: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 28,
  },
  title: {
    fontSize: 30,
    fontWeight: 'bold',
    marginBottom: 12,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 36,
    lineHeight: 24,
  },
  button: {
    marginBottom: 20,
    width: '100%',
  },
  loginContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  loginText: {
    fontSize: 13,
    fontWeight: '600',
  },
  loginLink: {
    fontSize: 13,
    fontWeight: '600',
  },
});