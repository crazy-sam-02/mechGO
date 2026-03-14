import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { Card } from '@/src/components/Card';
import { Colors, Fonts, Spacing } from '@/src/constants/design';
import { ModernButton } from '@/src/components/ModernButton';

type MechanicCardProps = {
  name: string;
  rating: number;
  distance: string;
  specialty: string;
  cta?: string;
  onPress?: () => void;
};

export function MechanicCard({
  name,
  rating,
  distance,
  specialty,
  cta,
  onPress,
}: MechanicCardProps) {
  return (
    <Card style={styles.card} glass>
      <View style={styles.header}>
        <Text style={styles.name}>{name}</Text>
        <View style={styles.ratingRow}>
          <Ionicons name="star" size={14} color={Colors.warning} />
          <Text style={styles.rating}>{rating.toFixed(1)}</Text>
        </View>
      </View>
      <Text style={styles.meta}>
        {distance} • {specialty}
      </Text>
      {cta ? <ModernButton title={cta} onPress={onPress} fullWidth={false} /> : null}
    </Card>
  );
}

const styles = StyleSheet.create({
  card: { gap: Spacing.sm },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  name: { fontFamily: Fonts.heading, fontSize: 16, color: Colors.text },
  ratingRow: { flexDirection: 'row', gap: 4, alignItems: 'center' },
  rating: { fontFamily: Fonts.bodyMedium, color: Colors.text },
  meta: { fontFamily: Fonts.body, color: Colors.textMuted, fontSize: 12 },
});
