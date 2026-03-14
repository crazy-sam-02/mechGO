import React from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';

import { Colors, Radii, Spacing } from '@/src/constants/design';

type LoadingIndicatorProps = {
  size?: 'small' | 'large';
};

export function LoadingIndicator({ size = 'small' }: LoadingIndicatorProps) {
  return (
    <View style={styles.wrap}>
      <ActivityIndicator size={size} color={Colors.accent} />
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    padding: Spacing.md,
    borderRadius: Radii.lg,
    backgroundColor: 'rgba(34,197,94,0.08)',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
