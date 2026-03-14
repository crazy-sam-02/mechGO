import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';

import { Screen } from '@/src/components/Screen';
import { Card } from '@/src/components/Card';
import { Header } from '@/src/components/Header';
import { ModernButton } from '@/src/components/ModernButton';
import { Colors, Fonts, Spacing } from '@/src/constants/design';
import { Routes } from '@/src/navigation/routes';

export default function AcceptRejectJobScreen() {
  return (
    <Screen>
      <View style={styles.header}>
        <Header title="Job Details" subtitle="Decide quickly to secure the request." />
      </View>
      <Card style={styles.card}>
        <Text style={styles.cardTitle}>Bike won't start</Text>
        <Text style={styles.cardText}>Customer: Karan Patel</Text>
        <Text style={styles.cardText}>Distance: 2.1 km</Text>
        <Text style={styles.cardText}>Payout: INR 420</Text>
      </Card>
      <View style={styles.buttonRow}>
        <ModernButton title="Reject" variant="outline" onPress={() => router.back()} />
        <ModernButton title="Accept" onPress={() => router.push(Routes.app.mechanicNavigation)} />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: { marginTop: Spacing.xl },
  card: { marginTop: Spacing.lg, gap: Spacing.xs },
  cardTitle: { fontFamily: Fonts.heading, fontSize: 16, color: Colors.text },
  cardText: { fontFamily: Fonts.body, color: Colors.textMuted, fontSize: 13 },
  buttonRow: { marginTop: Spacing.lg, gap: Spacing.md },
});
