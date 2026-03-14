import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Screen } from '@/src/components/Screen';
import { Card } from '@/src/components/Card';
import { Header } from '@/src/components/Header';
import { ModernButton } from '@/src/components/ModernButton';
import { Colors, Fonts, Spacing } from '@/src/constants/design';

export default function NavigationToCustomerScreen() {
  return (
    <Screen>
      <View style={styles.header}>
        <Header title="Navigate to Customer" subtitle="Fastest route with traffic updates." />
      </View>
      <View style={styles.mapPlaceholder}>
        <Text style={styles.mapText}>Map Route Preview</Text>
      </View>
      <Card style={styles.card} glass>
        <Text style={styles.cardTitle}>Karan Patel</Text>
        <Text style={styles.cardText}>2.1 km • 8 mins away</Text>
        <ModernButton title="Start Navigation" />
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: { marginTop: Spacing.xl },
  mapPlaceholder: {
    marginTop: Spacing.lg,
    height: 220,
    borderRadius: 24,
    backgroundColor: 'rgba(15,23,42,0.08)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  mapText: { fontFamily: Fonts.bodyMedium, color: Colors.textMuted },
  card: { marginTop: Spacing.lg, gap: Spacing.sm },
  cardTitle: { fontFamily: Fonts.heading, fontSize: 16, color: Colors.text },
  cardText: { fontFamily: Fonts.body, color: Colors.textMuted, fontSize: 12 },
});
