import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Screen } from '@/src/components/Screen';
import { Card } from '@/src/components/Card';
import { Header } from '@/src/components/Header';
import { ProfileAvatar } from '@/src/components/ProfileAvatar';
import { Colors, Fonts, Spacing } from '@/src/constants/design';

export default function MechanicProfileScreen() {
  return (
    <Screen>
      <View style={styles.header}>
        <Header title="Arjun Mehta" subtitle="Elite Mechanic • 4.9 rating" />
      </View>
      <View style={styles.avatarRow}>
        <ProfileAvatar name="Arjun Mehta" size={72} />
      </View>
      <Card style={styles.card}>
        <Text style={styles.title}>Performance</Text>
        <Text style={styles.meta}>Jobs completed: 240</Text>
        <Text style={styles.meta}>Acceptance rate: 96%</Text>
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: { marginTop: Spacing.xl },
  avatarRow: { marginTop: Spacing.lg, alignItems: 'flex-start' },
  card: { marginTop: Spacing.lg, gap: Spacing.xs },
  title: { fontFamily: Fonts.heading, fontSize: 16, color: Colors.text },
  meta: { fontFamily: Fonts.body, color: Colors.textMuted, fontSize: 12 },
});
