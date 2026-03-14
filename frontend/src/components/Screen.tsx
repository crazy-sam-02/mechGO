import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router, usePathname } from 'expo-router';

import { Colors, Spacing } from '@/src/constants/design';

type ScreenProps = {
  children: React.ReactNode;
  scroll?: boolean;
  padded?: boolean;
};

export function Screen({ children, scroll = true, padded = true }: ScreenProps) {
  const pathname = usePathname();
  const excludedPaths = new Set([
    '/(auth)/login',
    '/(auth)/signup',
    '/(auth)/splash',
    '/(app)/(mechanic)/login',
    '/(app)/(user)/(tabs)/home',
    '/(app)/(mechanic)/(tabs)/jobs',
    '/(app)/(admin)/(tabs)/dashboard',
  ]);
  const showBack = !excludedPaths.has(pathname);

  const content = (
    <View style={[styles.content, padded && styles.padded]}>
      {showBack ? (
        <Pressable
          style={styles.backButton}
          onPress={() => router.back()}
          accessibilityRole="button"
        >
          <Ionicons name="chevron-back" size={18} color={Colors.text} />
          <Text style={styles.backText}>Back</Text>
        </Pressable>
      ) : null}
      {children}
    </View>
  );

  return (
    <View style={styles.root}>
      <LinearGradient colors={[Colors.background, '#E6F7EF']} style={StyleSheet.absoluteFill} />
      <View style={styles.orbOne} />
      <View style={styles.orbTwo} />
      <SafeAreaView style={styles.safe} edges={['top', 'left', 'right']}>
        {scroll ? <ScrollView showsVerticalScrollIndicator={false}>{content}</ScrollView> : content}
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: Colors.background },
  safe: { flex: 1 },
  content: { flexGrow: 1 },
  padded: { paddingHorizontal: Spacing.xl, paddingBottom: Spacing.xxl },
  orbOne: {
    position: 'absolute',
    width: 240,
    height: 240,
    borderRadius: 120,
    backgroundColor: 'rgba(34,197,94,0.12)',
    top: -60,
    right: -40,
  },
  orbTwo: {
    position: 'absolute',
    width: 260,
    height: 260,
    borderRadius: 130,
    backgroundColor: 'rgba(15,23,42,0.08)',
    bottom: -80,
    left: -60,
  },
  backButton: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
    paddingVertical: Spacing.xs,
    paddingHorizontal: Spacing.sm,
    borderRadius: 999,
    backgroundColor: 'rgba(15,23,42,0.06)',
    marginTop: Spacing.xs,
    marginBottom: Spacing.sm,
  },
  backText: { fontFamily: 'Sora_500Medium', color: Colors.text, fontSize: 12 },
});
