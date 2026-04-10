import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ViewStyle, TextStyle } from 'react-native';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

interface PrimaryButtonProps {
  title: string;
  onPress: () => void;
  style?: ViewStyle;
  textStyle?: TextStyle;
  type?: 'primary' | 'secondary' | 'outline';
}

export function PrimaryButton({ title, onPress, style, textStyle, type = 'primary' }: PrimaryButtonProps) {
  const theme = useColorScheme() ?? 'light';
  const colors = Colors[theme];

  let backgroundColor = colors.primary;
  let textColor = '#FFFFFF';
  let borderColor = 'transparent';

  if (type === 'secondary') {
    backgroundColor = colors.background;
    textColor = colors.darkText;
  } else if (type === 'outline') {
    backgroundColor = 'transparent';
    textColor = colors.darkText;
    borderColor = colors.googleOutline;
  }

  return (
    <TouchableOpacity 
      style={[
        styles.button, 
        { backgroundColor, borderColor, borderWidth: type === 'outline' ? 1 : 0 },
        style
      ]} 
      onPress={onPress}
      activeOpacity={0.8}
    >
      <Text style={[styles.text, { color: textColor }, textStyle]}>
        {title}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    height: 63,
    borderRadius: 38,
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
    marginVertical: 10,
  },
  text: {
    fontSize: 14,
    fontWeight: 'bold',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
});
