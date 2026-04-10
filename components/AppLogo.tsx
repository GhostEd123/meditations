import React from 'react';
import { View, Text, StyleSheet, Image, Dimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

const { width, height } = Dimensions.get('window');

interface AppLogoProps {
  showIllustration?: boolean;
  logoColor?: string;
}

export const AppLogo: React.FC<AppLogoProps> = ({ 
  showIllustration = true, 
  logoColor 
}) => {
  const theme = useColorScheme() ?? 'light';
  const colors = Colors[theme];
  const insets = useSafeAreaInsets();

  const textColor = logoColor || colors.darkText;

  return (
    <View style={{ position: 'relative', width: '100%' }}>
      {showIllustration && (
        <Image
          source={require('@/assets/images/image.png')}
          style={styles.illustrationCard}
          resizeMode="contain"
        />
      )}
      <View 
        style={[
          styles.logoContainer, 
          showIllustration ? { position: 'absolute', top: insets.top + 16, width: '100%' } : { marginTop: 40 }
        ]}
      >
        <Text style={[styles.logoText, { color: textColor }]}>Silent</Text>
        <Image
          source={require('@/assets/images/silent_moon_light.png')}
          style={styles.logoIcon}
        />
        <Text style={[styles.logoText, { color: textColor }]}>Moon</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  illustrationCard: {
    width: width,
    height: height * 0.58,
    alignItems: 'center',
  },
  logoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingBottom: 8,
  },
  logoText: {
    fontSize: 16,
    fontWeight: 'bold',
    letterSpacing: 2,
    textTransform: 'uppercase',
  },
  logoIcon: {
    width: 30,
    height: 30,
    marginHorizontal: 8,
  },
});
