import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Card } from '@/src/components/Card';
import { Colors, Fonts, Radii, Spacing } from '@/src/constants/design';
import { ModernButton } from '@/src/components/ModernButton';

type BookingCardProps = {
  service: string;
  status: string;
  date: string;
  address: string;
  price: string;
  cta?: string;
  onPress?: () => void;
};

export function BookingCard({
  service,
  status,
  date,
  address,
  price,
  cta,
  onPress,
}: BookingCardProps) {
  return (
    <Card style={styles.card}>
      <View style={styles.header}>
        <Text style={styles.title}>{service}</Text>
        <View style={styles.statusPill}>
          <Text style={styles.statusText}>{status}</Text>
        </View>
      </View>
      <Text style={styles.meta}>{date}</Text>
      <Text style={styles.address}>{address}</Text>
      <View style={styles.footer}>
        <Text style={styles.price}>{price}</Text>
        {cta ? <ModernButton title={cta} onPress={onPress} fullWidth={false} /> : null}
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: { gap: Spacing.sm },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  title: { fontFamily: Fonts.heading, fontSize: 16, color: Colors.text },
  statusPill: {
    backgroundColor: 'rgba(34,197,94,0.12)',
    paddingHorizontal: Spacing.sm,
    paddingVertical: 4,
    borderRadius: Radii.pill,
  },
  statusText: { fontFamily: Fonts.bodyMedium, color: Colors.accent, fontSize: 12 },
  meta: { fontFamily: Fonts.body, color: Colors.textMuted, fontSize: 12 },
  address: { fontFamily: Fonts.body, color: Colors.text, fontSize: 13 },
  footer: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  price: { fontFamily: Fonts.heading, fontSize: 16, color: Colors.primary },
});
