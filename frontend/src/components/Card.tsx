import React from 'react';
import { StyleProp, StyleSheet, View, ViewStyle } from 'react-native';
import { BlurView } from 'expo-blur';

import { Colors, Radii, Spacing } from '@/src/constants/design';
import { Shadows } from '@/src/styles/shadows';

type CardProps = {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  glass?: boolean;
};

export function Card({ children, style, glass = false }: CardProps) {
  if (glass) {
    return (
      <BlurView intensity={18} tint="light" style={[styles.card, styles.glass, style]}>
        {children}
      </BlurView>
    );
  }

  return <View style={[styles.card, style]}>{children}</View>;
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.surface,
    borderRadius: Radii.xl,
    padding: Spacing.lg,
    ...Shadows.sm,
  },
  glass: {
    backgroundColor: Colors.glassLight,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.4)',
  },
});
