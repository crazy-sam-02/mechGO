import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Screen } from '@/src/components/Screen';
import { Card } from '@/src/components/Card';
import { Header } from '@/src/components/Header';
import { ModernButton } from '@/src/components/ModernButton';
import { Colors, Fonts, Spacing } from '@/src/constants/design';
import { adminStats } from '@/src/constants/data';
import { router } from 'expo-router';
import { Routes } from '@/src/navigation/routes';

export default function AdminDashboardScreen() {
  return (
    <Screen>
      <View style={styles.header}>
        <Header title="Admin Dashboard" subtitle="Monitor platform health in real time." />
      </View>
      <View style={styles.statsGrid}>
        {adminStats.map((stat) => (
          <Card key={stat.id} style={styles.statCard}>
            <Text style={styles.statLabel}>{stat.label}</Text>
            <Text style={styles.statValue}>{stat.value}</Text>
            <Text style={styles.statDelta}>{stat.delta} vs last month</Text>
          </Card>
        ))}
      </View>
      <Card style={styles.chartCard} glass>
        <Text style={styles.chartTitle}>Revenue Trend</Text>
        <View style={styles.chartRow}>
          {[40, 60, 50, 72, 64, 80].map((height, index) => (
            <View key={index} style={[styles.bar, { height }]} />
          ))}
        </View>
      </Card>
      <ModernButton title="View Reports" onPress={() => router.push(Routes.app.adminReports)} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: { marginTop: Spacing.xl },
  statsGrid: { marginTop: Spacing.lg, gap: Spacing.md },
  statCard: { gap: Spacing.xs },
  statLabel: { fontFamily: Fonts.body, color: Colors.textMuted, fontSize: 12 },
  statValue: { fontFamily: Fonts.heading, fontSize: 20, color: Colors.text },
  statDelta: { fontFamily: Fonts.body, fontSize: 12, color: Colors.accent },
  chartCard: { marginTop: Spacing.lg, gap: Spacing.md },
  chartTitle: { fontFamily: Fonts.heading, fontSize: 16, color: Colors.text },
  chartRow: { flexDirection: 'row', alignItems: 'flex-end', gap: Spacing.sm, height: 90 },
  bar: { width: 16, backgroundColor: Colors.accent, borderRadius: 8 },
});
