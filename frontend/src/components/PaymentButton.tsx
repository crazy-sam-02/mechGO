import React from 'react';

import { ModernButton } from '@/src/components/ModernButton';

type PaymentButtonProps = {
  title: string;
  onPress: () => void;
  loading?: boolean;
  disabled?: boolean;
};

export function PaymentButton({
  title,
  onPress,
  loading = false,
  disabled = false,
}: PaymentButtonProps) {
  return (
    <ModernButton
      title={title}
      loading={loading}
      onPress={disabled || loading ? undefined : onPress}
    />
  );
}
