import React from 'react';
import { TouchableOpacity, Image as RNImage, Text, StyleSheet, View } from 'react-native';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { FontAwesome5 } from '@expo/vector-icons';

interface SocialLoginButtonProps {
  provider: 'facebook' | 'google';
  onPress: () => void;
}

export function SocialLoginButton({ provider, onPress }: SocialLoginButtonProps) {
  const theme = useColorScheme() ?? 'light';
  const colors = Colors[theme];

  const isFacebook = provider === 'facebook';
  const backgroundColor = isFacebook ? colors.facebookBlue : 'transparent';
  const textColor = isFacebook ? '#FFFFFF' : colors.darkText;
  const borderColor = isFacebook ? 'transparent' : colors.googleOutline;
  const title = `CONTINUE WITH ${provider.toUpperCase()}`;

  return (
    <TouchableOpacity 
      style={[
        styles.button, 
        { 
          backgroundColor, 
          borderColor, 
          borderWidth: isFacebook ? 0 : 1 
        }
      ]} 
      onPress={onPress}
      activeOpacity={0.8}
    >
      <View style={styles.iconContainer}>
        {isFacebook ? (
           <RNImage
                    source={require('@/assets/images/facebook.png')}
                    style={{width: 12, height: 24}}
                    resizeMode="contain"
                  />
          // <FontAwesome5 name="facebook-f" size={20} color={textColor} />
        ) : (
            <RNImage
                    source={require('@/assets/images/google.png')}
                    style={{width: 23.5, height: 24}}
                    resizeMode="contain"
                  />
        )}
      </View>
      <Text style={[styles.text, { color: textColor }]}>
        {title}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    height: 63,
    borderRadius: 38,
    alignItems: 'center',
    width: '100%',
    marginVertical: 10,
    paddingHorizontal: 20,
  },
  iconContainer: {
    width: 40,
    alignItems: 'flex-start',
  },
  text: {
    flex: 1,
    fontSize: 14,
    fontWeight: 'bold',
    textAlign: 'center',
    marginRight: 40, 
    letterSpacing: 1,
  },
});
