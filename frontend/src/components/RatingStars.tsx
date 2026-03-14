import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { Colors } from '@/src/constants/design';

type RatingStarsProps = {
  rating: number;
  max?: number;
  size?: number;
};

export function RatingStars({ rating, max = 5, size = 16 }: RatingStarsProps) {
  const full = Math.floor(rating);
  const hasHalf = rating - full >= 0.5;
  const empty = max - full - (hasHalf ? 1 : 0);

  return (
    <View style={styles.row}>
      {Array.from({ length: full }).map((_, index) => (
        <Ionicons key={`full-${index}`} name="star" size={size} color={Colors.accent} />
      ))}
      {hasHalf ? <Ionicons name="star-half" size={size} color={Colors.accent} /> : null}
      {Array.from({ length: empty }).map((_, index) => (
        <Ionicons key={`empty-${index}`} name="star-outline" size={size} color={Colors.textMuted} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 2 },
});
