import React, { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';

import { Screen } from '@/src/components/Screen';
import { PriceBreakdown } from '@/src/components/PriceBreakdown';
import { CouponInput } from '@/src/components/CouponInput';
import { PaymentButton } from '@/src/components/PaymentButton';
import { StatusBadge } from '@/src/components/StatusBadge';
import { Colors, Fonts, Spacing } from '@/src/constants/design';
import { Routes } from '@/src/navigation/routes';

export default function PriceEstimateScreen() {
  const [coupon, setCoupon] = useState('');
  const [couponError, setCouponError] = useState<string | undefined>();
  const [couponSuccess, setCouponSuccess] = useState<string | undefined>();
  const [loading, setLoading] = useState(false);

  const handleApplyCoupon = () => {
    setCouponError(undefined);
    setCouponSuccess(undefined);
    if (!coupon.trim()) {
      setCouponError('Enter a coupon code first.');
      return;
    }
    if (coupon.trim().toUpperCase() !== 'MECH10') {
      setCouponError('Coupon invalid or expired.');
      return;
    }
    setCouponSuccess('Coupon applied. You saved INR 120.');
  };

  const handleContinue = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      router.push(Routes.app.userPayment);
    }, 600);
  };

  return (
    <Screen>
      <View style={styles.header}>
        <Text style={styles.title}>Price estimate</Text>
        <Text style={styles.subtitle}>Estimated total may change after inspection.</Text>
      </View>
      <View style={styles.badgeRow}>
        <StatusBadge label="Surge pricing" tone="warning" />
        <StatusBadge label="Estimate" tone="info" />
      </View>
      <PriceBreakdown
        items={[
          { label: 'Base service', value: 'INR 780' },
          { label: 'Distance fee', value: 'INR 120' },
          { label: 'Surge', value: 'INR 90', highlight: true },
          { label: 'Discount', value: couponSuccess ? '-INR 120' : 'INR 0' },
        ]}
        totalValue="INR 870"
      />
      <CouponInput
        value={coupon}
        onChangeText={setCoupon}
        onApply={handleApplyCoupon}
        loading={false}
        errorMessage={couponError}
        successMessage={couponSuccess}
      />
      <Text style={styles.note}>Final price will be confirmed after service completion.</Text>
      <PaymentButton title="Continue to payment" loading={loading} onPress={handleContinue} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: { marginTop: Spacing.xl, gap: Spacing.xs },
  title: { fontFamily: Fonts.display, fontSize: 24, color: Colors.text },
  subtitle: { fontFamily: Fonts.body, color: Colors.textMuted, fontSize: 13 },
  badgeRow: { marginTop: Spacing.md, flexDirection: 'row', gap: Spacing.sm },
  note: { marginTop: Spacing.md, fontFamily: Fonts.body, color: Colors.textMuted, fontSize: 12 },
});
