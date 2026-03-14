import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';

import { Screen } from '@/src/components/Screen';
import { Card } from '@/src/components/Card';
import { ListItem } from '@/src/components/ListItem';
import { ProfileAvatar } from '@/src/components/ProfileAvatar';
import { ModernButton } from '@/src/components/ModernButton';
import { Colors, Fonts, Spacing } from '@/src/constants/design';
import { Routes } from '@/src/navigation/routes';

export default function ProfileScreen() {
  return (
    <Screen>
      <View style={styles.header}>
        <ProfileAvatar name="Shreya Patel" size={72} />
        <View>
          <Text style={styles.name}>Shreya Patel</Text>
          <Text style={styles.subtitle}>Premium Member</Text>
        </View>
      </View>
      <Card style={styles.card}>
        <Text style={styles.sectionTitle}>Saved Locations</Text>
        <Text style={styles.sectionText}>Home - 22 Riverline, Sector 4</Text>
        <Text style={styles.sectionText}>Work - Orion Plaza, 9th Floor</Text>
      </Card>
      <Card style={styles.card} glass>
        <Text style={styles.sectionTitle}>Wallet</Text>
        <Text style={styles.sectionText}>Balance INR 1,250</Text>
        <ModernButton title="Add Funds" fullWidth={false} />
      </Card>
      <View style={styles.actions}>
        <ListItem
          title="Booking History"
          subtitle="Past services and invoices"
          leftIcon="time"
          onPress={() => router.push(Routes.app.userBookingHistory)}
        />
        <ListItem
          title="Settings"
          subtitle="Notifications, privacy, support"
          leftIcon="settings"
          onPress={() => router.push(Routes.app.userSettings)}
        />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: { marginTop: Spacing.xl, flexDirection: 'row', alignItems: 'center', gap: Spacing.md },
  name: { fontFamily: Fonts.heading, fontSize: 20, color: Colors.text },
  subtitle: { fontFamily: Fonts.body, color: Colors.textMuted, fontSize: 12 },
  card: { marginTop: Spacing.lg, gap: Spacing.sm },
  sectionTitle: { fontFamily: Fonts.heading, fontSize: 16, color: Colors.text },
  sectionText: { fontFamily: Fonts.body, color: Colors.textMuted, fontSize: 12 },
  actions: { marginTop: Spacing.lg, gap: Spacing.md },
});
