import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Screen } from '@/src/components/Screen';
import { Card } from '@/src/components/Card';
import { Header } from '@/src/components/Header';
import { Colors, Fonts, Spacing } from '@/src/constants/design';

export default function AnalyticsScreen() {
  return (
    <Screen>
      <View style={styles.header}>
        <Header title="Analytics" subtitle="Booking trends and revenue insights." />
      </View>
      <Card style={styles.card}>
        <Text style={styles.cardTitle}>Weekly Bookings</Text>
        <View style={styles.chartRow}>
          {[30, 54, 42, 70, 65, 78, 60].map((height, index) => (
            <View key={index} style={[styles.bar, { height }]} />
          ))}
        </View>
      </Card>
      <Card style={styles.card} glass>
        <Text style={styles.cardTitle}>Revenue Mix</Text>
        <View style={styles.pillRow}>
          <View style={[styles.pill, { backgroundColor: Colors.accent }]} />
          <View style={[styles.pill, { backgroundColor: Colors.primary }]} />
          <View style={[styles.pill, { backgroundColor: '#64748B' }]} />
        </View>
        <Text style={styles.legend}>Services • Repairs • Add-ons</Text>
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: { marginTop: Spacing.xl },
  card: { marginTop: Spacing.lg, gap: Spacing.md },
  cardTitle: { fontFamily: Fonts.heading, fontSize: 16, color: Colors.text },
  chartRow: { flexDirection: 'row', alignItems: 'flex-end', gap: Spacing.sm, height: 90 },
  bar: { width: 14, backgroundColor: Colors.accent, borderRadius: 8 },
  pillRow: { flexDirection: 'row', gap: Spacing.sm },
  pill: { flex: 1, height: 14, borderRadius: 7 },
  legend: { fontFamily: Fonts.body, fontSize: 12, color: Colors.textMuted },
});
