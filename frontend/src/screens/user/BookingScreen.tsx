import React, { useState } from 'react';
import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';

import { Screen } from '@/src/components/Screen';
import { InputField } from '@/src/components/InputField';
import { Card } from '@/src/components/Card';
import { ModernButton } from '@/src/components/ModernButton';
import { Colors, Fonts, Radii, Spacing } from '@/src/constants/design';
import { Routes } from '@/src/navigation/routes';
import { createBooking } from '@/src/services/bookingService';
import { getApiErrorMessage } from '@/src/services/api';

const slots = ['10:00 AM', '11:30 AM', '1:00 PM', '3:30 PM'];

export default function BookingScreen() {
  const [selectedSlot, setSelectedSlot] = useState(slots[0]);
  const [locationAddress, setLocationAddress] = useState('');
  const [vehicleId, setVehicleId] = useState('');
  const [issueDescription, setIssueDescription] = useState('');
  const [loading, setLoading] = useState(false);

  const handleBooking = async () => {
    if (!locationAddress || !vehicleId || !issueDescription) {
      Alert.alert('Missing details', 'Fill in location, vehicle ID, and issue before continuing.');
      return;
    }
    try {
      setLoading(true);
      await createBooking({
        vehicleId: vehicleId.trim(),
        issueDescription: issueDescription.trim(),
        location: { address: locationAddress.trim() },
      });
      router.push(Routes.app.userPayment);
    } catch (error) {
      Alert.alert('Booking failed', getApiErrorMessage(error));
    } finally {
      setLoading(false);
    }
  };

  return (
    <Screen>
      <View style={styles.header}>
        <Text style={styles.title}>Confirm Booking</Text>
        <Text style={styles.subtitle}>Share a few details to dispatch instantly.</Text>
      </View>
      <View style={styles.form}>
        <InputField
          label="Pickup Location"
          placeholder="22 Riverline, Sector 4"
          value={locationAddress}
          onChangeText={setLocationAddress}
          icon="location"
        />
        <InputField
          label="Vehicle ID"
          placeholder="Paste your vehicle ID"
          value={vehicleId}
          onChangeText={setVehicleId}
          icon="car"
        />
        <InputField
          label="Issue"
          placeholder="Engine noise, low pickup"
          value={issueDescription}
          onChangeText={setIssueDescription}
          icon="construct"
        />
      </View>
      <Card style={styles.card}>
        <Text style={styles.cardTitle}>Preferred time</Text>
        <View style={styles.slotRow}>
          {slots.map((slot) => (
            <Pressable
              key={slot}
              onPress={() => setSelectedSlot(slot)}
              style={[styles.slot, selectedSlot === slot && styles.slotActive]}
            >
              <Text style={[styles.slotText, selectedSlot === slot && styles.slotTextActive]}>
                {slot}
              </Text>
            </Pressable>
          ))}
        </View>
      </Card>
      <Card style={styles.card} glass>
        <Text style={styles.cardTitle}>Estimated price</Text>
        <Text style={styles.price}>INR 899 - 1,150</Text>
        <Text style={styles.caption}>Final pricing after inspection.</Text>
      </Card>
      <ModernButton title="Proceed to Payment" loading={loading} onPress={handleBooking} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: { marginTop: Spacing.xl, gap: Spacing.xs },
  title: { fontFamily: Fonts.display, fontSize: 24, color: Colors.text },
  subtitle: { fontFamily: Fonts.body, color: Colors.textMuted, fontSize: 13 },
  form: { marginTop: Spacing.lg, gap: Spacing.md },
  card: { marginTop: Spacing.lg, gap: Spacing.sm },
  cardTitle: { fontFamily: Fonts.heading, fontSize: 16, color: Colors.text },
  slotRow: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.sm },
  slot: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: Radii.pill,
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: Colors.surface,
  },
  slotActive: { backgroundColor: Colors.primary, borderColor: Colors.primary },
  slotText: { fontFamily: Fonts.body, color: Colors.textMuted, fontSize: 12 },
  slotTextActive: { color: 'white', fontFamily: Fonts.bodyMedium },
  price: { fontFamily: Fonts.heading, fontSize: 20, color: Colors.text },
  caption: { fontFamily: Fonts.body, color: Colors.textMuted, fontSize: 12 },
});
