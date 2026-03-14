import React from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

import { Colors, Fonts, Gradients, Radii, Spacing } from '@/src/constants/design';
import { Shadows } from '@/src/styles/shadows';

type ButtonVariant = 'primary' | 'outline' | 'ghost';

type ModernButtonProps = {
  title: string;
  onPress?: () => void;
  variant?: ButtonVariant;
  loading?: boolean;
  fullWidth?: boolean;
  leftIcon?: React.ReactNode;
};

export function ModernButton({
  title,
  onPress,
  variant = 'primary',
  loading = false,
  fullWidth = true,
  leftIcon,
}: ModernButtonProps) {
  const content = (
    <View style={styles.labelRow}>
      {leftIcon}
      <Text style={[styles.label, variant !== 'primary' && styles.labelDark]}>{title}</Text>
    </View>
  );

  return (
    <Pressable
      onPress={onPress}
      disabled={loading}
      style={({ pressed }) => [
        styles.base,
        fullWidth && styles.fullWidth,
        variant === 'outline' && styles.outline,
        variant === 'ghost' && styles.ghost,
        pressed && styles.pressed,
      ]}
    >
      {variant === 'primary' ? (
        <LinearGradient colors={Gradients.primary} style={styles.gradient}>
          {loading ? <ActivityIndicator color="white" /> : content}
        </LinearGradient>
      ) : (
        <View style={styles.flatSurface}>
          {loading ? <ActivityIndicator color={Colors.primary} /> : content}
        </View>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    borderRadius: Radii.pill,
    overflow: 'hidden',
  },
  fullWidth: { width: '100%' },
  gradient: {
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.xl,
    alignItems: 'center',
    justifyContent: 'center',
    ...Shadows.md,
  },
  flatSurface: {
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.xl,
    alignItems: 'center',
    justifyContent: 'center',
  },
  outline: {
    borderWidth: 1,
    borderColor: Colors.primary,
    backgroundColor: 'rgba(15,23,42,0.04)',
  },
  ghost: {
    backgroundColor: 'transparent',
  },
  pressed: { opacity: 0.85, transform: [{ scale: 0.98 }] },
  labelRow: { flexDirection: 'row', alignItems: 'center', gap: Spacing.sm },
  label: {
    fontFamily: Fonts.heading,
    color: 'white',
    fontSize: 15,
  },
  labelDark: { color: Colors.primary },
});
