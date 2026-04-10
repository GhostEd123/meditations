import React from 'react';
import { View, TextInput, StyleSheet, TextInputProps, TouchableOpacity, Text, ViewStyle } from 'react-native';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Ionicons } from '@expo/vector-icons';

interface InputFieldProps extends Omit<TextInputProps, 'style'> {
  icon?: keyof typeof Ionicons.glyphMap;
  onIconPress?: () => void;
  isValid?: boolean;
  error?: string;

  wrapperStyle?: ViewStyle;
  inputStyle?: TextInputProps['style'];
}

export function InputField({ icon, onIconPress, isValid, error, wrapperStyle, inputStyle, ...props }: InputFieldProps) {
  const theme = useColorScheme() ?? 'light';
  const colors = Colors[theme];

  return (
    <View style={[styles.wrapper, wrapperStyle]}>
      <View
        style={[
          styles.container,
          { backgroundColor: colors.inputBackground },
          error ? styles.containerError : null,
        ]}
      >
        <TextInput
          style={[styles.input, { color: colors.darkText }, inputStyle]}
          placeholderTextColor={colors.lightText}
          {...props}
        />
        {isValid && !error && (
          <Ionicons name="checkmark-outline" size={24} color={colors.primary} style={styles.icon} />
        )}
        {error && (
          <Ionicons name="alert-circle-outline" size={24} color="#E53E3E" style={styles.icon} />
        )}
        {icon && !isValid && !error && (
          <TouchableOpacity onPress={onIconPress}>
            <Ionicons name={icon} size={24} color={colors.lightText} style={styles.icon} />
          </TouchableOpacity>
        )}
      </View>
      {error ? <Text style={styles.errorText}>{error}</Text> : null}
    </View>
  );
}


const styles = StyleSheet.create({
  wrapper: {
    width: '100%',
    marginVertical: 8,
  },
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 63,
    borderRadius: 15,
    paddingHorizontal: 20,
    width: '100%',
    borderWidth: 1.5,
    borderColor: 'transparent',
    color: '#3f414e'
  },
  containerError: {
    borderColor: '#E53E3E',
  },
  input: {
    flex: 1,
    fontSize: 16,
    height: '100%',
  },
  icon: {
    marginLeft: 10,
  },
  errorText: {
    color: '#E53E3E',
    fontSize: 12,
    marginTop: 4,
    marginLeft: 8,
  },
});

