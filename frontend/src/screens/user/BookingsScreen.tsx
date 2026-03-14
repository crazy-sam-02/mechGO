import React, { useCallback, useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { router } from 'expo-router';

import { Screen } from '@/src/components/Screen';
import { BookingCard } from '@/src/components/BookingCard';
import { Header } from '@/src/components/Header';
import { EmptyState } from '@/src/components/EmptyState';
import { LoadingIndicator } from '@/src/components/LoadingIndicator';
import { ModernButton } from '@/src/components/ModernButton';
import { Spacing } from '@/src/constants/design';
import { Routes } from '@/src/navigation/routes';
import { getApiErrorMessage } from '@/src/services/api';
import { Booking, getBookings } from '@/src/services/bookingService';

export default function BookingsScreen() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadBookings = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getBookings();
      setBookings(data);
    } catch (err) {
      setError(getApiErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadBookings();
  }, [loadBookings]);

  const renderContent = () => {
    if (loading) {
      return <LoadingIndicator size="large" />;
    }

    if (error) {
      return (
        <View style={styles.emptyWrap}>
          <EmptyState title="Unable to load" message={error} />
          <ModernButton title="Retry" onPress={loadBookings} />
        </View>
      );
    }

    if (bookings.length === 0) {
      return (
        <EmptyState
          title="No bookings yet"
          message="Create a booking to see it appear here."
          icon="calendar"
        />
      );
    }

    return (
      <View style={styles.list}>
        {bookings.map((booking) => (
          <BookingCard
            key={booking._id}
            service={booking.issueDescription}
            status={booking.status}
            date={new Date(booking.createdAt).toLocaleDateString()}
            address={booking.location?.address ?? 'Location not set'}
            price={booking.price ? `INR ${booking.price}` : 'Price pending'}
            cta="Track"
            onPress={() => router.push(Routes.app.userTracking)}
          />
        ))}
      </View>
    );
  };

  return (
    <Screen>
      <View style={styles.header}>
        <Header title="My Bookings" subtitle="Track your active requests." />
      </View>
      {renderContent()}
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: { marginTop: Spacing.xl },
  list: { marginTop: Spacing.lg, gap: Spacing.md },
  emptyWrap: { marginTop: Spacing.lg, gap: Spacing.md },
});
