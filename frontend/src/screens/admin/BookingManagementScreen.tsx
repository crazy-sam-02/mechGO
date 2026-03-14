import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Screen } from '@/src/components/Screen';
import { Card } from '@/src/components/Card';
import { Header } from '@/src/components/Header';
import { ModernButton } from '@/src/components/ModernButton';
import { Colors, Fonts, Spacing } from '@/src/constants/design';
import { bookingRecords } from '@/src/constants/data';

export default function BookingManagementScreen() {
  return (
    <Screen>
      <View style={styles.header}>
        <Header title="Booking Management" subtitle="Resolve disputes and manage cancellations." />
      </View>
      <View style={styles.list}>
        {bookingRecords.map((booking) => (
          <Card key={booking.id} style={styles.card}>
            <View>
              <Text style={styles.name}>{booking.service}</Text>
              <Text style={styles.meta}>
                {booking.customer} • {booking.status}
              </Text>
            </View>
            <View style={styles.actions}>
              <Text style={styles.amount}>{booking.amount}</Text>
              <ModernButton title="Resolve" fullWidth={false} />
            </View>
          </Card>
        ))}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: { marginTop: Spacing.xl },
  list: { marginTop: Spacing.lg, gap: Spacing.md },
  card: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  name: { fontFamily: Fonts.heading, fontSize: 16, color: Colors.text },
  meta: { fontFamily: Fonts.body, fontSize: 12, color: Colors.textMuted },
  actions: { alignItems: 'flex-end', gap: 6 },
  amount: { fontFamily: Fonts.heading, color: Colors.primary },
});
