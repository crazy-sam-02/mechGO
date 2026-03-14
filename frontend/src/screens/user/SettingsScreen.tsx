import React, { useState } from 'react';
import { StyleSheet, Switch, Text, View } from 'react-native';

import { Screen } from '@/src/components/Screen';
import { Card } from '@/src/components/Card';
import { Header } from '@/src/components/Header';
import { Colors, Fonts, Spacing } from '@/src/constants/design';

export default function SettingsScreen() {
  const [alerts, setAlerts] = useState(true);
  const [location, setLocation] = useState(true);

  return (
    <Screen>
      <View style={styles.header}>
        <Header title="Settings" subtitle="Control alerts and privacy." />
      </View>
      <Card style={styles.card}>
        <View style={styles.row}>
          <Text style={styles.rowText}>Service alerts</Text>
          <Switch value={alerts} onValueChange={setAlerts} thumbColor={Colors.accent} />
        </View>
        <View style={styles.row}>
          <Text style={styles.rowText}>Live location</Text>
          <Switch value={location} onValueChange={setLocation} thumbColor={Colors.accent} />
        </View>
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: { marginTop: Spacing.xl },
  card: { marginTop: Spacing.lg, gap: Spacing.md },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  rowText: { fontFamily: Fonts.body, color: Colors.text, fontSize: 14 },
});
