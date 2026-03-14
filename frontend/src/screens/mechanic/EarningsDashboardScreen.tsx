import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Screen } from '@/src/components/Screen';
import { Card } from '@/src/components/Card';
import { Header } from '@/src/components/Header';
import { Colors, Fonts, Spacing } from '@/src/constants/design';

export default function EarningsDashboardScreen() {
  return (
    <Screen>
      <View style={styles.header}>
        <Header title="Earnings" subtitle="Weekly payout insights." />
      </View>
      <Card style={styles.card}>
        <Text style={styles.label}>This Week</Text>
        <Text style={styles.value}>INR 8,240</Text>
      </Card>
      <Card style={styles.card} glass>
        <Text style={styles.label}>Completed Jobs</Text>
        <Text style={styles.value}>32</Text>
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: { marginTop: Spacing.xl },
  card: { marginTop: Spacing.lg, gap: Spacing.xs },
  label: { fontFamily: Fonts.body, fontSize: 12, color: Colors.textMuted },
  value: { fontFamily: Fonts.heading, fontSize: 20, color: Colors.text },
});
