import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';

import { Screen } from '@/src/components/Screen';
import { Card } from '@/src/components/Card';
import { ModernButton } from '@/src/components/ModernButton';
import { StatusBadge } from '@/src/components/StatusBadge';
import { Colors, Fonts, Spacing } from '@/src/constants/design';
import { Routes } from '@/src/navigation/routes';

const steps = [
  {
    title: 'Find a mechanic fast',
    description: 'Browse verified professionals near your location.',
    badge: 'Nearby pros',
  },
  {
    title: 'Book with confidence',
    description: 'Pick a slot, see price estimates, and confirm.',
    badge: 'Secure booking',
  },
  {
    title: 'Track every step',
    description: 'Live ETA updates and in-app chat support.',
    badge: 'Live tracking',
  },
];

export default function OnboardingScreen() {
  return (
    <Screen>
      <View style={styles.header}>
        <Text style={styles.title}>Welcome to MechOnGo</Text>
        <Text style={styles.subtitle}>Doorstep mechanics, delivered with real-time updates.</Text>
      </View>
      <View style={styles.list}>
        {steps.map((step) => (
          <Card key={step.title} style={styles.card} glass>
            <StatusBadge label={step.badge} tone="info" />
            <Text style={styles.cardTitle}>{step.title}</Text>
            <Text style={styles.cardText}>{step.description}</Text>
          </Card>
        ))}
      </View>
      <View style={styles.actions}>
        <ModernButton title="Get started" onPress={() => router.replace(Routes.auth.signup)} />
        <Pressable onPress={() => router.replace(Routes.auth.login)}>
          <Text style={styles.link}>I already have an account</Text>
        </Pressable>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: { marginTop: Spacing.xl, gap: Spacing.xs },
  title: { fontFamily: Fonts.display, fontSize: 26, color: Colors.text },
  subtitle: { fontFamily: Fonts.body, color: Colors.textMuted, fontSize: 13 },
  list: { marginTop: Spacing.lg, gap: Spacing.md },
  card: { gap: Spacing.xs },
  cardTitle: { fontFamily: Fonts.heading, fontSize: 16, color: Colors.text },
  cardText: { fontFamily: Fonts.body, color: Colors.textMuted, fontSize: 12 },
  actions: { marginTop: Spacing.xl, gap: Spacing.md },
  link: { fontFamily: Fonts.bodyMedium, color: Colors.accent, textAlign: 'center' },
});
