import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Colors, Fonts, Radii, Spacing } from '@/src/constants/design';

type StatusTone = 'success' | 'warning' | 'danger' | 'info' | 'neutral';

type StatusBadgeProps = {
  label: string;
  tone?: StatusTone;
};

const toneStyles: Record<StatusTone, { backgroundColor: string; color: string }> = {
  success: { backgroundColor: 'rgba(22,163,74,0.12)', color: Colors.success },
  warning: { backgroundColor: 'rgba(245,158,11,0.12)', color: Colors.warning },
  danger: { backgroundColor: 'rgba(239,68,68,0.12)', color: Colors.danger },
  info: { backgroundColor: 'rgba(59,130,246,0.12)', color: '#3B82F6' },
  neutral: { backgroundColor: Colors.surfaceMuted, color: Colors.textMuted },
};

export function StatusBadge({ label, tone = 'neutral' }: StatusBadgeProps) {
  const toneStyle = toneStyles[tone];
  return (
    <View style={[styles.badge, { backgroundColor: toneStyle.backgroundColor }]}>
      <Text style={[styles.text, { color: toneStyle.color }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: 4,
    borderRadius: Radii.pill,
    alignSelf: 'flex-start',
  },
  text: { fontFamily: Fonts.bodyMedium, fontSize: 11 },
});
