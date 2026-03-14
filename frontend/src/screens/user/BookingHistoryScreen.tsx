import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Screen } from '@/src/components/Screen';
import { BookingCard } from '@/src/components/BookingCard';
import { Header } from '@/src/components/Header';
import { Colors, Fonts, Spacing } from '@/src/constants/design';
import { pastBookings } from '@/src/constants/data';

export default function BookingHistoryScreen() {
  return (
    <Screen>
      <View style={styles.header}>
        <Header title="Booking History" subtitle="Your recent service history." />
      </View>
      <View style={styles.list}>
        {pastBookings.map((booking) => (
          <BookingCard
            key={booking.id}
            service={booking.service}
            status={booking.status}
            date={booking.date}
            address={booking.address}
            price={booking.price}
          />
        ))}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: { marginTop: Spacing.xl },
  list: { marginTop: Spacing.lg, gap: Spacing.md },
});
