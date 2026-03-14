import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';
import type { Href } from 'expo-router';

import { Screen } from '@/src/components/Screen';
import { Card } from '@/src/components/Card';
import { ModernButton } from '@/src/components/ModernButton';
import { RatingStars } from '@/src/components/RatingStars';
import { StatusBadge } from '@/src/components/StatusBadge';
import { Colors, Fonts, Radii, Spacing } from '@/src/constants/design';
import { nearbyMechanics } from '@/src/constants/data';
import { Routes } from '@/src/navigation/routes';

export default function MechanicProfileScreen() {
  const mechanic = nearbyMechanics[0];
  const certifications = ['ASE Certified', 'EV Specialist', 'Roadside Expert'];
  const jobCount = 120;
  const responseRate = 0.92;
  const lastActive = '5 min ago';
  const pricingBreakdown = [
    { label: 'Base Fee', value: 'INR 399' },
    { label: 'Parts (est.)', value: 'INR 100-200' },
    { label: 'Surge', value: 'INR 50 (peak hours)' },
  ];
  const surgeExplanation = 'Surge applies during high demand to ensure quick service.';

  return (
    <Screen>
      <View style={styles.header}>
        <Text style={styles.title}>Mechanic Profile</Text>
        <Text style={styles.subtitle}>Verified credentials and response performance.</Text>
      </View>
      <Image source={{ uri: mechanic.image }} style={styles.hero} />
      <View style={styles.summaryRow}>
        <View>
          <Text style={styles.name}>{mechanic.name}</Text>
          <Text style={styles.meta}>
            {mechanic.specialty} • {mechanic.distance}
          </Text>
          <View style={styles.ratingRow}>
            <RatingStars rating={mechanic.rating} />
            <Text style={styles.ratingText}>{mechanic.rating.toFixed(1)}</Text>
          </View>
          <Text style={styles.meta}>Jobs: {jobCount} • Last active: {lastActive}</Text>
        </View>
        <StatusBadge label={`Response ${(responseRate * 100).toFixed(0)}%`} tone="success" />
      </View>
      <Card style={styles.card}>
        <Text style={styles.label}>Recent jobs</Text>
        <Text style={styles.value}>120+ in last 90 days</Text>
        <Text style={styles.label}>Certifications</Text>
        {certifications.map((cert) => (
          <Text key={cert} style={styles.value}>
            • {cert}
          </Text>
        ))}
      </Card>
      <Card style={styles.card} glass>
        <Text style={styles.label}>Pricing Breakdown</Text>
        {pricingBreakdown.map((item) => (
          <Text key={item.label} style={styles.value}>
            {item.label}: {item.value}
          </Text>
        ))}
        <Text style={styles.label}>Surge Explanation</Text>
        <Text style={styles.value}>{surgeExplanation}</Text>
        <Text style={styles.label}>ETA</Text>
        <Text style={styles.value}>{mechanic.eta}</Text>
      </Card>
      <ModernButton
        title="Select time slot"
        onPress={() => router.push(Routes.app.userSchedule as Href)}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: { marginTop: Spacing.xl, gap: Spacing.xs },
  title: { fontFamily: Fonts.display, fontSize: 24, color: Colors.text },
  subtitle: { fontFamily: Fonts.body, color: Colors.textMuted, fontSize: 13 },
  hero: { width: '100%', height: 220, borderRadius: Radii.xl, marginTop: Spacing.lg },
  summaryRow: { marginTop: Spacing.lg, flexDirection: 'row', justifyContent: 'space-between' },
  name: { fontFamily: Fonts.heading, fontSize: 18, color: Colors.text },
  meta: { fontFamily: Fonts.body, color: Colors.textMuted, fontSize: 12 },
  ratingRow: { flexDirection: 'row', alignItems: 'center', gap: Spacing.xs, marginTop: 6 },
  ratingText: { fontFamily: Fonts.bodyMedium, fontSize: 12, color: Colors.textMuted },
  card: { marginTop: Spacing.lg, gap: Spacing.xs },
  label: { fontFamily: Fonts.body, color: Colors.textMuted, fontSize: 12 },
  value: { fontFamily: Fonts.bodyMedium, color: Colors.text, fontSize: 13 },
});
