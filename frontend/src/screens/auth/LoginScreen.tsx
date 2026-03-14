import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';
import Toast from 'react-native-toast-message';

import { Screen } from '@/src/components/Screen';
import { InputField } from '@/src/components/InputField';
import { ModernButton } from '@/src/components/ModernButton';
import { Colors, Fonts, Spacing } from '@/src/constants/design';
import { Routes } from '@/src/navigation/routes';
import { useAuth } from '@/src/contexts/AuthContext';
import { validateEmail } from '@/src/utils/validation';

export default function LoginScreen() {
  const { login, getAuthErrorMessage } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});

  const validateForm = () => {
    const nextErrors: { email?: string; password?: string } = {};
    const trimmedEmail = email.trim();

    if (!trimmedEmail) {
      nextErrors.email = 'Email is required.';
    } else if (!validateEmail(trimmedEmail)) {
      nextErrors.email = 'Enter a valid email address.';
    }

    if (!password) {
      nextErrors.password = 'Password is required.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleLogin = async () => {
    if (loading) {
      return;
    }
    if (!validateForm()) {
      return;
    }
    try {
      setLoading(true);
      await login(email.trim(), password);
      Toast.show({ type: 'success', text1: 'Login successful' });
    } catch (error) {
      Toast.show({ type: 'error', text1: getAuthErrorMessage(error) });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Screen>
      <View style={styles.header}>
        <Text style={styles.title}>Welcome back</Text>
        <Text style={styles.subtitle}>Sign in to book a mechanic in minutes.</Text>
      </View>
      <View style={styles.form}>
        <InputField
          label="Email"
          placeholder="name@email.com"
          keyboardType="email-address"
          autoCapitalize="none"
          value={email}
          onChangeText={(value) => {
            setEmail(value);
            if (errors.email) {
              setErrors((prev) => ({ ...prev, email: undefined }));
            }
          }}
          icon="mail"
          isInvalid={Boolean(errors.email)}
          errorMessage={errors.email}
        />
        <InputField
          label="Password"
          placeholder="Enter your password"
          secureTextEntry={!showPassword}
          value={password}
          onChangeText={(value) => {
            setPassword(value);
            if (errors.password) {
              setErrors((prev) => ({ ...prev, password: undefined }));
            }
          }}
          icon="lock-closed"
          rightIcon={showPassword ? 'eye-off' : 'eye'}
          onRightIconPress={() => setShowPassword((prev) => !prev)}
          isInvalid={Boolean(errors.password)}
          errorMessage={errors.password}
        />
        <ModernButton title="Sign In" loading={loading} onPress={handleLogin} />
      </View>
      <View style={styles.actions}>
        <Pressable onPress={() => router.push(Routes.auth.forgotPassword)}>
          <Text style={styles.link}>Forgot password?</Text>
        </Pressable>
        <Pressable onPress={() => router.push(Routes.auth.signup)}>
          <Text style={styles.link}>Create account</Text>
        </Pressable>
      </View>
      <View style={styles.footer}>
        <Text style={styles.footerText}>By continuing, you agree to our terms.</Text>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: { marginTop: Spacing.xl, gap: Spacing.xs },
  title: { fontFamily: Fonts.display, fontSize: 26, color: Colors.text },
  subtitle: { fontFamily: Fonts.body, fontSize: 14, color: Colors.textMuted },
  form: { marginTop: Spacing.xl, gap: Spacing.md },
  actions: { marginTop: Spacing.md, flexDirection: 'row', justifyContent: 'space-between' },
  link: { fontFamily: Fonts.bodyMedium, color: Colors.accent, fontSize: 12 },
  footer: { marginTop: Spacing.xl },
  footerText: { fontFamily: Fonts.body, fontSize: 12, color: Colors.textMuted },
});
