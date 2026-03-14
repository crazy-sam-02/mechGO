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
import { passwordRulesMessage, validateEmail, validatePassword } from '@/src/utils/validation';

export default function SignupScreen() {
  const { register, getAuthErrorMessage } = useAuth();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<{
    name?: string;
    email?: string;
    password?: string;
  }>({});

  const validateForm = () => {
    const nextErrors: { name?: string; email?: string; password?: string } = {};
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();

    if (!trimmedName) {
      nextErrors.name = 'Full name is required.';
    } else if (trimmedName.length < 2) {
      nextErrors.name = 'Name must be at least 2 characters.';
    }

    if (!trimmedEmail) {
      nextErrors.email = 'Email is required.';
    } else if (!validateEmail(trimmedEmail)) {
      nextErrors.email = 'Enter a valid email address.';
    }

    if (!password) {
      nextErrors.password = 'Password is required.';
    } else if (!validatePassword(password)) {
      nextErrors.password = passwordRulesMessage;
    }

    setErrors(nextErrors);
    return { isValid: Object.keys(nextErrors).length === 0, nextErrors };
  };

  const handleRegister = async () => {
    if (loading) {
      return;
    }
    const { isValid, nextErrors } = validateForm();
    if (!isValid) {
      const firstError = nextErrors.name || nextErrors.email || nextErrors.password;
      if (firstError) {
        Toast.show({ type: 'error', text1: firstError });
      }
      return;
    }
    try {
      setLoading(true);
      await register({
        name: name.trim(),
        email: email.trim(),
        password,
        phone: phone.trim() || undefined,
      });
      Toast.show({ type: 'success', text1: 'Account created successfully' });
    } catch (error) {
      Toast.show({ type: 'error', text1: getAuthErrorMessage(error) });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Screen>
      <View style={styles.header}>
        <Text style={styles.title}>Create account</Text>
        <Text style={styles.subtitle}>Join MechOnGo for faster roadside help.</Text>
      </View>
      <View style={styles.form}>
        <InputField
          label="Full Name"
          placeholder="Shreya Patel"
          value={name}
          onChangeText={(value) => {
            setName(value);
            if (errors.name) {
              setErrors((prev) => ({ ...prev, name: undefined }));
            }
          }}
          icon="person"
          isInvalid={Boolean(errors.name)}
          errorMessage={errors.name}
        />
        <InputField
          label="Phone"
          placeholder="+91 98765 43210"
          keyboardType="phone-pad"
          value={phone}
          onChangeText={setPhone}
          icon="call"
        />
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
          placeholder="Create a password"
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
        <ModernButton title="Create Account" loading={loading} onPress={handleRegister} />
      </View>
      <Pressable style={styles.footer} onPress={() => router.push(Routes.auth.login)}>
        <Text style={styles.footerText}>
          Already have an account? <Text style={styles.link}>Log in</Text>
        </Text>
      </Pressable>
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: { marginTop: Spacing.xl, gap: Spacing.xs },
  title: { fontFamily: Fonts.display, fontSize: 26, color: Colors.text },
  subtitle: { fontFamily: Fonts.body, color: Colors.textMuted, fontSize: 14 },
  form: { marginTop: Spacing.xl, gap: Spacing.md },
  footer: { marginTop: Spacing.xl, alignItems: 'center' },
  footerText: { fontFamily: Fonts.body, color: Colors.textMuted, fontSize: 12 },
  link: { color: Colors.accent, fontFamily: Fonts.bodyMedium },
});
