import React from 'react';
import { StyleSheet, View } from 'react-native';

import { InputField } from '@/src/components/InputField';
import { ModernButton } from '@/src/components/ModernButton';
import { Spacing } from '@/src/constants/design';

type CouponInputProps = {
  value: string;
  onChangeText: (value: string) => void;
  onApply: () => void;
  loading?: boolean;
  errorMessage?: string;
  successMessage?: string;
};

export function CouponInput({
  value,
  onChangeText,
  onApply,
  loading = false,
  errorMessage,
  successMessage,
}: CouponInputProps) {
  return (
    <View style={styles.wrapper}>
      <View style={styles.row}>
        <View style={styles.input}>
          <InputField
            label="Coupon"
            placeholder="Enter code"
            autoCapitalize="characters"
            value={value}
            onChangeText={onChangeText}
            helperText={successMessage}
            errorMessage={errorMessage}
            isInvalid={Boolean(errorMessage)}
          />
        </View>
        <ModernButton title="Apply" fullWidth={false} loading={loading} onPress={onApply} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { marginTop: Spacing.md },
  row: { flexDirection: 'row', alignItems: 'flex-end', gap: Spacing.sm },
  input: { flex: 1 },
});
