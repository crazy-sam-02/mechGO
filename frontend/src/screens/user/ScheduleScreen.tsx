import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';

import { Screen } from '@/src/components/Screen';
import { Card } from '@/src/components/Card';
import { AddressSelector } from '@/src/components/AddressSelector';
import { InputField } from '@/src/components/InputField';
import { EmptyStateView } from '@/src/components/EmptyStateView';
import { ModernButton } from '@/src/components/ModernButton';
import { NetworkErrorView } from '@/src/components/NetworkErrorView';
import { StatusBadge } from '@/src/components/StatusBadge';
import { Colors, Fonts, Radii, Spacing } from '@/src/constants/design';
import { Routes } from '@/src/navigation/routes';
import { useNetworkStatus } from '@/src/hooks/useNetworkStatus';
import { toHref } from '@/src/utils/navigation';

const defaultSlots = ['10:00 AM', '11:30 AM', '1:00 PM', '2:30 PM'];

export default function ScheduleScreen() {
  const [selectedSlot, setSelectedSlot] = useState<string | null>(defaultSlots[0]);
  const [slotError, setSlotError] = useState<string | null>(null);
  const [locationDenied] = useState(false);
  const [manualAddress, setManualAddress] = useState('');
  const [isLoading] = useState(false);
  const [hasSlots] = useState(true);
  const [hasNetworkError] = useState(false);
  const { isOffline } = useNetworkStatus();

  const handleSelectSlot = (slot: string) => {
    if (slot === '2:30 PM') {
      setSlotError('That slot was just taken. Please select another time.');
      return;
    }
    setSlotError(null);
    setSelectedSlot(slot);
  };

  if (hasNetworkError || isOffline) {
    return (
      <Screen>
        <NetworkErrorView
          title={isOffline ? "You're offline" : 'Unable to load slots'}
          message={
            isOffline
              ? 'Connect to the internet to view available slots.'
              : 'We cannot fetch the latest availability right now.'
          }
          onRetry={() => undefined}
        />
      </Screen>
    );
  }

  return (
    <Screen>
      <View style={styles.header}>
        <Text style={styles.title}>Choose a time</Text>
        <Text style={styles.subtitle}>Select a slot that works for you.</Text>
      </View>
      <Card style={styles.mapCard} glass>
        <View style={styles.mapHeader}>
          <Text style={styles.mapTitle}>Pin drop location</Text>
          <StatusBadge label="GPS weak" tone="warning" />
        </View>
        <View style={styles.mapPlaceholder}>
          <Ionicons name="map" size={24} color={Colors.textMuted} />
          <Text style={styles.mapText}>Map preview</Text>
        </View>
        <Pressable style={styles.pinRow} onPress={() => undefined}>
          <Ionicons name="pin" size={18} color={Colors.accent} />
          <Text style={styles.pinText}>Drop a pin to refine address</Text>
          <Ionicons name="chevron-forward" size={16} color={Colors.textMuted} />
        </Pressable>
      </Card>
      <AddressSelector
        label="Service address"
        value={locationDenied ? undefined : '221B Baker Street'}
        placeholder="Select address"
        helperText={
          locationDenied ? 'Location permission denied. Enter address manually.' : undefined
        }
        onPress={() => undefined}
      />
      {locationDenied ? (
        <InputField
          label="Manual address"
          placeholder="Enter your location"
          value={manualAddress}
          onChangeText={setManualAddress}
          icon="navigate"
        />
      ) : null}
      <Card style={styles.card}>
        <View style={styles.cardHeader}>
          <Text style={styles.cardTitle}>Available slots</Text>
          <StatusBadge label="Timezone: IST" tone="info" />
        </View>
        {!hasSlots ? (
          <EmptyStateView
            title="No slots available"
            message="Try a different day or enable auto-assign."
            icon="calendar"
            actionLabel="Auto-assign"
            onAction={() => undefined}
          />
        ) : (
          <View style={styles.slotRow}>
            {defaultSlots.map((slot) => (
              <Pressable
                key={slot}
                onPress={() => handleSelectSlot(slot)}
                style={[styles.slot, selectedSlot === slot && styles.slotActive]}
              >
                <Text style={[styles.slotText, selectedSlot === slot && styles.slotTextActive]}>
                  {slot}
                </Text>
              </Pressable>
            ))}
          </View>
        )}
        {slotError ? <Text style={styles.error}>{slotError}</Text> : null}
      </Card>
      <ModernButton
        title="Continue to estimate"
        loading={isLoading}
        onPress={() => router.push(toHref(Routes.app.userPriceEstimate))}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: { marginTop: Spacing.xl, gap: Spacing.xs },
  title: { fontFamily: Fonts.display, fontSize: 24, color: Colors.text },
  subtitle: { fontFamily: Fonts.body, color: Colors.textMuted, fontSize: 13 },
  mapCard: { marginTop: Spacing.lg, gap: Spacing.sm },
  mapHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  mapTitle: { fontFamily: Fonts.heading, fontSize: 15, color: Colors.text },
  mapPlaceholder: {
    height: 160,
    borderRadius: Radii.lg,
    backgroundColor: 'rgba(15,23,42,0.08)',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.xs,
  },
  mapText: { fontFamily: Fonts.body, color: Colors.textMuted, fontSize: 12 },
  pinRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    paddingVertical: Spacing.xs,
  },
  pinText: { flex: 1, fontFamily: Fonts.bodyMedium, fontSize: 12, color: Colors.text },
  card: { marginTop: Spacing.lg, gap: Spacing.sm },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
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
  error: { fontFamily: Fonts.body, color: Colors.danger, fontSize: 12 },
});
