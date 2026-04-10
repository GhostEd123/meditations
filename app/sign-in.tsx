import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
  Image,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { z } from 'zod';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Colors } from '@/constants/theme';
import { PrimaryButton } from '@/components/PrimaryButton';
import { SocialLoginButton } from '@/components/SocialLoginButton';
import { InputField } from '@/components/InputField';
import { router } from 'expo-router';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Ionicons } from '@expo/vector-icons';


const signInSchema = z.object({
  email: z
    .string()
    .min(1, 'Email is required')
    .email('Please enter a valid email address'),
  password: z
    .string()
    .min(1, 'Password is required')
    .min(6, 'Password must be at least 6 characters'),
});

type SignInFormValues = z.infer<typeof signInSchema>;


export default function SignInScreen() {
  const theme = useColorScheme() ?? 'light';
  const colors = Colors[theme];
  const insets = useSafeAreaInsets();
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<SignInFormValues>({
    resolver: zodResolver(signInSchema),
    mode: 'onChange',
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const onSubmit = async (data: SignInFormValues) => {
    try {
      setIsLoading(true);
     
      console.log('Sign in data:', data);
    
      await new Promise((resolve) => setTimeout(resolve, 500));
      router.push('/welcome');
    } catch (err) {
      console.error('Sign in failed:', err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.bgLight }]}>
      <Image
        source={require('@/assets/images/bg.png')}
        style={styles.backgroundImage}
        resizeMode="contain"
      />
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView
          contentContainerStyle={[
            styles.scrollContent,
            { paddingTop: Math.max(insets.top, 20) }
          ]}
          keyboardShouldPersistTaps="handled"
        >
      
          <TouchableOpacity
            style={[styles.backButton, { backgroundColor: colors.background }]}
            onPress={() => router.back()}
            accessibilityLabel="Go back"
          >
            <Ionicons name="arrow-back" size={24} color={colors.darkText} />
          </TouchableOpacity>

          <Text style={[styles.title, { color: colors.darkText }]}>Welcome Back!</Text>

         
          <SocialLoginButton provider="facebook" onPress={() => console.log('Facebook sign in')} />
          <SocialLoginButton provider="google" onPress={() => console.log('Google sign in')} />

          <View style={styles.dividerContainer}>
            <Text style={[styles.dividerText, { color: colors.lightText }]}>OR LOG IN WITH EMAIL</Text>
          </View>

         
          <Controller
            control={control}
            name="email"
            render={({ field: { onChange, onBlur, value }, fieldState: { error, invalid, isDirty } }) => (
              <InputField
                placeholder="Email address"
                keyboardType="email-address"
                autoCapitalize="none"
                autoComplete="email"
                textContentType="emailAddress"
                returnKeyType="next"
                value={value}
                onChangeText={onChange}
                onBlur={onBlur}
                isValid={isDirty && !invalid}
                error={error?.message}
              />
            )}
          />

       
          <Controller
            control={control}
            name="password"
            render={({ field: { onChange, onBlur, value } }) => (
              <InputField
                placeholder="Password"
                secureTextEntry={!showPassword}
                autoComplete="password"
                textContentType="password"
                returnKeyType="done"
                onSubmitEditing={handleSubmit(onSubmit)}
                value={value}
                onChangeText={onChange}
                onBlur={onBlur}
                icon={showPassword ? 'eye-outline' : 'eye-off-outline'}
                onIconPress={() => setShowPassword((v) => !v)}
                error={errors.password?.message}
              />
            )}
          />

        
          {isLoading ? (
            <ActivityIndicator
              size="large"
              color={colors.primary}
              style={styles.loader}
            />
          ) : (
            <PrimaryButton
              title="LOG IN"
              onPress={handleSubmit(onSubmit)}
              style={styles.loginButton}
            />
          )}

          <TouchableOpacity style={styles.forgotPassword}>
            <Text style={{ color: colors.darkText, fontWeight: 'bold' }}>Forgot Password?</Text>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>

 
      <View style={[styles.bottomLinkContainer, { paddingBottom: Math.max(insets.bottom, 20) }]}>
        <Text style={[styles.bottomText, { color: colors.lightText }]}>
          DON'T HAVE AN ACCOUNT?{' '}
        </Text>
        <Text
          style={[styles.bottomLink, { color: colors.primary }]}
          onPress={() => router.push('/sign-up')}
        >
          SIGN UP
        </Text>
      </View>
    </View>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  backgroundImage: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 250, // Added to ensure visual prominence
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  backButton: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#EBEAEC',
    marginBottom: 30,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 30,
    textAlign: 'center',
  },
  dividerContainer: {
    alignItems: 'center',
    marginVertical: 30,
  },
  dividerText: {
    fontSize: 14,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  loginButton: {
    marginTop: 20,
    marginBottom: 15,
  },
  loader: {
    marginVertical: 30,
  },
  forgotPassword: {
    alignItems: 'center',
    paddingVertical: 10,
  },
  bottomLinkContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 20,
  },
  bottomText: {
    fontSize: 14,
    fontWeight: 'bold',
  },
  bottomLink: {
    fontSize: 14,
    fontWeight: 'bold',
  },
});
