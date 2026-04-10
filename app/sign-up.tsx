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


const signUpSchema = z
  .object({
    username: z
      .string()
      .min(1, 'Username is required')
      .min(3, 'Username must be at least 3 characters')
      .max(30, 'Username must be at most 30 characters'),
    email: z
      .string()
      .min(1, 'Email is required')
      .email('Please enter a valid email address'),
    password: z
      .string()
      .min(1, 'Password is required')
      .min(8, 'Password must be at least 8 characters')
      .regex(/[A-Z]/, 'Password must contain at least one uppercase letter')
      .regex(/[0-9]/, 'Password must contain at least one number'),
    confirmPassword: z.string().min(1, 'Please confirm your password'),
    acceptedPolicy: z
      .boolean()
      .refine((val) => val === true, {
        message: 'You must accept the Privacy Policy to continue',
      }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  });

type SignUpFormValues = z.infer<typeof signUpSchema>;


export default function SignUpScreen() {
  const theme = useColorScheme() ?? 'light';
  const colors = Colors[theme];
  const insets = useSafeAreaInsets();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<SignUpFormValues>({
    resolver: zodResolver(signUpSchema),
    mode: 'onChange',
    defaultValues: {
      username: '',
      email: '',
      password: '',
      confirmPassword: '',
      acceptedPolicy: true,
    },
  });

  const onSubmit = async (data: SignUpFormValues) => {
    try {
      setIsLoading(true);
     
      console.log('Sign up data:', data);
 
      await new Promise((resolve) => setTimeout(resolve, 500));
      router.push('/welcome');
    } catch (err) {
      console.error('Sign up failed:', err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
   
          
    <View style={[styles.container, { backgroundColor: colors.bgLight }]}>
      
      {/* <Image
        source={require('@/assets/images/bg.png')}
        style={styles.backgroundImage}
        resizeMode="contain"
      /> */}
       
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

          <Text style={[styles.title, { color: colors.darkText }]}>Create your account</Text>

     
          <SocialLoginButton provider="facebook" onPress={() => console.log('Facebook sign up')} />
          <SocialLoginButton provider="google" onPress={() => console.log('Google sign up')} />

          <View style={styles.dividerContainer}>
            <Text style={[styles.dividerText, { color: colors.lightText }]}>OR SIGN UP WITH EMAIL</Text>
          </View>

      
          <Controller
            control={control}
            name="username"
            render={({ field: { onChange, onBlur, value } }) => (
              <InputField
                placeholder="Username"
                autoCapitalize="none"
                autoComplete="username"
                textContentType="username"
                returnKeyType="next"
                value={value}
                onChangeText={onChange}
                onBlur={onBlur}
                isValid={!errors.username && value.length >= 3}
                error={errors.username?.message}
              />
            )}
          />

        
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
                autoComplete="new-password"
                textContentType="newPassword"
                returnKeyType="next"
                value={value}
                onChangeText={onChange}
                onBlur={onBlur}
                icon={showPassword ? 'eye-outline' : 'eye-off-outline'}
                onIconPress={() => setShowPassword((v) => !v)}
                error={errors.password?.message}
              />
            )}
          />

        
          <Controller
            control={control}
            name="acceptedPolicy"
            render={({ field: { onChange, value } }) => (
              <View>
                <View style={styles.policyContainer}>
                  <Text style={[styles.policyText, { color: colors.lightText }]}>
                    I have read the{' '}
                    <Text style={{ color: colors.primary }}>Privacy Policy</Text>
                  </Text>
                  <TouchableOpacity
                    style={[
                      styles.checkbox,
                      {
                        borderColor: errors.acceptedPolicy
                          ? '#E53E3E'
                          : value
                          ? colors.primary
                          : colors.lightText,
                        backgroundColor: value ? colors.primary : 'transparent',
                      },
                    ]}
                    onPress={() => onChange(!value)}
                    accessibilityRole="checkbox"
                  >
                    {value && <Ionicons name="checkmark" size={16} color="white" />}
                  </TouchableOpacity>
                </View>
                {errors.acceptedPolicy && (
                  <Text style={styles.policyError}>{errors.acceptedPolicy.message}</Text>
                )}
              </View>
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
              title="GET STARTED"
              onPress={handleSubmit(onSubmit)}
              style={styles.submitButton}
            />
          )}
        </ScrollView>
      </KeyboardAvoidingView>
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
    height: 250,
    width: 200,
    tintColor: '#000000'
    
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
  policyContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 20,
    paddingHorizontal: 10,
  },
  policyText: {
    fontSize: 14,
    flex: 1,
  },
  policyError: {
    color: '#E53E3E',
    fontSize: 12,
    marginLeft: 10,
    marginTop: -10,
    marginBottom: 10,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 4,
    borderWidth: 2,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 12,
  },
  loader: {
    marginVertical: 30,
  },
  submitButton: {
    marginTop: 10,
  },
});
