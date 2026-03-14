import React from 'react';
import { StyleSheet, View } from 'react-native';

import { Colors, Radii, Spacing } from '@/src/constants/design';

type LoadingSkeletonProps = {
  rows?: number;
};

export function LoadingSkeleton({ rows = 3 }: LoadingSkeletonProps) {
  return (
    <View style={styles.wrapper}>
      {Array.from({ length: rows }).map((_, index) => (
        <View key={`row-${index}`} style={styles.row}>
          <View style={styles.lineShort} />
          <View style={styles.lineLong} />
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { gap: Spacing.md },
  row: { gap: Spacing.xs },
  lineShort: {
    height: 12,
    width: '40%',
    backgroundColor: Colors.surfaceMuted,
    borderRadius: Radii.md,
  },
  lineLong: {
    height: 12,
    width: '90%',
    backgroundColor: Colors.surfaceMuted,
    borderRadius: Radii.md,
  },
});
