import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';

import { Screen } from '@/src/components/Screen';
import { InputField } from '@/src/components/InputField';
import { ModernButton } from '@/src/components/ModernButton';
import { Colors, Fonts, Spacing } from '@/src/constants/design';
import { Routes } from '@/src/navigation/routes';

export default function ForgotPasswordScreen() {
  return (
    <Screen>
      <View style={styles.header}>
        <Text style={styles.title}>Reset password</Text>
        <Text style={styles.subtitle}>We will send a recovery code to your phone or email.</Text>
      </View>
      <View style={styles.form}>
        <InputField
          label="Email"
          placeholder="name@email.com"
          keyboardType="email-address"
          icon="mail"
        />
        <ModernButton title="Send Reset Link" onPress={() => router.push(Routes.auth.login)} />
      </View>
      <Pressable style={styles.footer} onPress={() => router.push(Routes.auth.login)}>
        <Text style={styles.footerText}>
          Remembered your password? <Text style={styles.link}>Log in</Text>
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
