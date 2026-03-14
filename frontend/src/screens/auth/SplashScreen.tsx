import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';

import { Screen } from '@/src/components/Screen';
import { ModernButton } from '@/src/components/ModernButton';
import { Colors, Fonts, Spacing } from '@/src/constants/design';
import { Routes } from '@/src/navigation/routes';

export default function SplashScreen() {
  return (
    <Screen scroll={false} padded={false}>
      <View style={styles.hero}>
        <View style={styles.logoWrap}>
          <Text style={styles.logoText}>MechOnGo</Text>
        </View>
        <Text style={styles.title}>Premium doorstep mechanic service.</Text>
        <Text style={styles.subtitle}>Sign in with email to book trusted mechanics fast.</Text>
        <ModernButton title="Get Started" onPress={() => router.push(Routes.auth.signup)} />
        <ModernButton
          title="I already have an account"
          variant="outline"
          onPress={() => router.push(Routes.auth.login)}
        />
        <Image
          source={{
            uri: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=1200&auto=format&fit=crop',
          }}
          style={styles.heroImage}
        />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  hero: {
    flex: 1,
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.xxxl,
    gap: Spacing.md,
  },
  logoWrap: {
    alignSelf: 'flex-start',
    backgroundColor: Colors.primary,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
    borderRadius: 18,
  },
  logoText: { color: 'white', fontFamily: Fonts.heading, fontSize: 18 },
  title: { fontFamily: Fonts.display, fontSize: 30, color: Colors.text },
  subtitle: { fontFamily: Fonts.body, fontSize: 15, color: Colors.textMuted },
  heroImage: {
    width: '100%',
    height: 220,
    borderRadius: 24,
    marginTop: Spacing.lg,
  },
});
