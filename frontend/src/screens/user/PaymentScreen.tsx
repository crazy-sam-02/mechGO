import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';

import { Screen } from '@/src/components/Screen';
import { Card } from '@/src/components/Card';
import { ModernButton } from '@/src/components/ModernButton';
import { Colors, Fonts, Radii, Spacing } from '@/src/constants/design';
import { paymentMethods } from '@/src/constants/data';
import { Routes } from '@/src/navigation/routes';

export default function PaymentScreen() {
  const [selected, setSelected] = useState(paymentMethods[0].id);

  return (
    <Screen>
      <View style={styles.header}>
        <Text style={styles.title}>Payment</Text>
        <Text style={styles.subtitle}>Secure checkout with instant confirmation.</Text>
      </View>
      <Card style={styles.summary}>
        <Text style={styles.label}>Service</Text>
        <Text style={styles.value}>Brake Service</Text>
        <Text style={styles.label}>Estimated Total</Text>
        <Text style={styles.value}>INR 899</Text>
      </Card>
      <Text style={styles.section}>Select payment method</Text>
      <View style={styles.list}>
        {paymentMethods.map((method) => (
          <Pressable
            key={method.id}
            onPress={() => setSelected(method.id)}
            style={[styles.method, selected === method.id && styles.methodActive]}
          >
            <View>
              <Text style={styles.methodLabel}>{method.label}</Text>
              <Text style={styles.methodDetail}>{method.detail}</Text>
            </View>
            <View style={[styles.radio, selected === method.id && styles.radioActive]} />
          </Pressable>
        ))}
      </View>
      <ModernButton title="Pay & Confirm" onPress={() => router.push(Routes.app.userReview)} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: { marginTop: Spacing.xl, gap: Spacing.xs },
  title: { fontFamily: Fonts.display, fontSize: 24, color: Colors.text },
  subtitle: { fontFamily: Fonts.body, color: Colors.textMuted, fontSize: 13 },
  summary: { marginTop: Spacing.lg, gap: Spacing.sm },
  label: { fontFamily: Fonts.body, color: Colors.textMuted, fontSize: 12 },
  value: { fontFamily: Fonts.heading, color: Colors.text, fontSize: 16 },
  section: { marginTop: Spacing.lg, fontFamily: Fonts.heading, fontSize: 16, color: Colors.text },
  list: { marginTop: Spacing.md, gap: Spacing.sm },
  method: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: Radii.lg,
    padding: Spacing.md,
    backgroundColor: Colors.surface,
  },
  methodActive: { borderColor: Colors.accent, backgroundColor: 'rgba(34,197,94,0.08)' },
  methodLabel: { fontFamily: Fonts.heading, fontSize: 14, color: Colors.text },
  methodDetail: { fontFamily: Fonts.body, fontSize: 12, color: Colors.textMuted },
  radio: {
    width: 16,
    height: 16,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: Colors.border,
  },
  radioActive: { borderColor: Colors.accent, backgroundColor: Colors.accent },
});
