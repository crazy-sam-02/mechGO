import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';

import { Screen } from '@/src/components/Screen';
import { Card } from '@/src/components/Card';
import { ModernButton } from '@/src/components/ModernButton';
import { Colors, Fonts, Radii, Spacing } from '@/src/constants/design';
import { nearbyMechanics } from '@/src/constants/data';
import { Routes } from '@/src/navigation/routes';

export default function MechanicDetailsScreen() {
  const mechanic = nearbyMechanics[0];

  return (
    <Screen>
      <View style={styles.header}>
        <Text style={styles.title}>Mechanic Details</Text>
        <Text style={styles.subtitle}>Verified with premium service guarantee.</Text>
      </View>
      <Image source={{ uri: mechanic.image }} style={styles.hero} />
      <View style={styles.infoRow}>
        <View>
          <Text style={styles.name}>{mechanic.name}</Text>
          <Text style={styles.meta}>
            {mechanic.specialty} • {mechanic.distance}
          </Text>
        </View>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{mechanic.rating.toFixed(1)}</Text>
        </View>
      </View>
      <Card style={styles.card}>
        <Text style={styles.label}>Experience</Text>
        <Text style={styles.value}>{mechanic.experience}</Text>
        <Text style={styles.label}>Pricing</Text>
        <Text style={styles.value}>Starts at {mechanic.price}</Text>
        <Text style={styles.label}>ETA</Text>
        <Text style={styles.value}>{mechanic.eta}</Text>
      </Card>
      <Card style={styles.card} glass>
        <Text style={styles.label}>Highlights</Text>
        {mechanic.highlights.map((highlight) => (
          <Text key={highlight} style={styles.highlight}>
            • {highlight}
          </Text>
        ))}
      </Card>
      <ModernButton
        title="Book this mechanic"
        onPress={() => router.push(Routes.app.userBooking)}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: { marginTop: Spacing.xl, gap: Spacing.xs },
  title: { fontFamily: Fonts.display, fontSize: 24, color: Colors.text },
  subtitle: { fontFamily: Fonts.body, color: Colors.textMuted, fontSize: 13 },
  hero: { width: '100%', height: 220, borderRadius: Radii.xl, marginTop: Spacing.lg },
  infoRow: {
    marginTop: Spacing.lg,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  name: { fontFamily: Fonts.heading, fontSize: 20, color: Colors.text },
  meta: { fontFamily: Fonts.body, color: Colors.textMuted, fontSize: 12 },
  badge: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: 4,
    borderRadius: Radii.pill,
    backgroundColor: 'rgba(34,197,94,0.12)',
  },
  badgeText: { fontFamily: Fonts.bodyMedium, color: Colors.accent, fontSize: 12 },
  card: { marginTop: Spacing.lg, gap: Spacing.xs },
  label: { fontFamily: Fonts.body, color: Colors.textMuted, fontSize: 12 },
  value: { fontFamily: Fonts.heading, color: Colors.text, fontSize: 15 },
  highlight: { fontFamily: Fonts.body, color: Colors.text, fontSize: 13 },
});
