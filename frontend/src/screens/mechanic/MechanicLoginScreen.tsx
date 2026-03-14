import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';

import { Screen } from '@/src/components/Screen';
import { InputField } from '@/src/components/InputField';
import { Header } from '@/src/components/Header';
import { ModernButton } from '@/src/components/ModernButton';
import { Colors, Fonts, Spacing } from '@/src/constants/design';
import { Routes } from '@/src/navigation/routes';

export default function MechanicLoginScreen() {
  return (
    <Screen>
      <View style={styles.header}>
        <Header title="Mechanic Login" subtitle="Access your job dashboard instantly." />
      </View>
      <View style={styles.form}>
        <InputField label="Mechanic ID" placeholder="MEC-1024" icon="card" />
        <InputField
          label="Phone Number"
          placeholder="+91 90000 00000"
          keyboardType="phone-pad"
          icon="call"
        />
        <ModernButton
          title="Enter Dashboard"
          onPress={() => router.push(Routes.app.mechanicHome)}
        />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: { marginTop: Spacing.xl },
  form: { marginTop: Spacing.lg, gap: Spacing.md },
});
