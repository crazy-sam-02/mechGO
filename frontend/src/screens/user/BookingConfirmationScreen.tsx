import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';

import { Screen } from '@/src/components/Screen';
import { Card } from '@/src/components/Card';
import { Header } from '@/src/components/Header';
import { ModernButton } from '@/src/components/ModernButton';
import { Colors, Fonts, Spacing } from '@/src/constants/design';
import { Routes } from '@/src/navigation/routes';

export default function BookingConfirmationScreen() {
  return (
    <Screen>
      <View style={styles.header}>
        <Header title="Booking Confirmed" subtitle="Mechanic is on the way in 18 minutes." />
      </View>
      <Card style={styles.card}>
        <Text style={styles.label}>Service</Text>
        <Text style={styles.value}>Brake Service</Text>
        <Text style={styles.label}>Address</Text>
        <Text style={styles.value}>22 Riverline, Sector 4</Text>
        <Text style={styles.label}>Total</Text>
        <Text style={styles.value}>INR 899</Text>
      </Card>
      <ModernButton title="Track Mechanic" onPress={() => router.push(Routes.app.userTracking)} />
      <ModernButton
        title="View History"
        variant="outline"
        onPress={() => router.push(Routes.app.userBookingHistory)}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: { marginTop: Spacing.xl },
  card: { marginTop: Spacing.lg, gap: Spacing.sm },
  label: { fontFamily: Fonts.body, fontSize: 12, color: Colors.textMuted },
  value: { fontFamily: Fonts.heading, fontSize: 16, color: Colors.text },
});
