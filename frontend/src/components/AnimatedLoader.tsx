import React from 'react';
import { StyleSheet, View } from 'react-native';
import { MotiView } from 'moti';

import { Colors, Spacing } from '@/src/constants/design';

export function AnimatedLoader() {
  return (
    <View style={styles.row}>
      {[0, 1, 2].map((index) => (
        <MotiView
          key={index}
          from={{ opacity: 0.3, translateY: 0 }}
          animate={{ opacity: 1, translateY: -6 }}
          transition={{
            type: 'timing',
            duration: 600,
            delay: index * 150,
            loop: true,
          }}
          style={styles.dot}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: Spacing.sm, alignItems: 'center' },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: Colors.accent },
});
