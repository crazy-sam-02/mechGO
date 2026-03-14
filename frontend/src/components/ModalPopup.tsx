import React from 'react';
import { Modal, StyleSheet, Text, View } from 'react-native';
import { MotiView } from 'moti';

import { Colors, Fonts, Radii, Spacing } from '@/src/constants/design';
import { ModernButton } from '@/src/components/ModernButton';

type ModalPopupProps = {
  visible: boolean;
  title: string;
  description: string;
  actionLabel?: string;
  onClose: () => void;
};

export function ModalPopup({
  visible,
  title,
  description,
  actionLabel = 'Okay',
  onClose,
}: ModalPopupProps) {
  return (
    <Modal transparent animationType="fade" visible={visible} onRequestClose={onClose}>
      <View style={styles.overlay}>
        <MotiView
          from={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: 'timing', duration: 220 }}
          style={styles.card}
        >
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.desc}>{description}</Text>
          <ModernButton title={actionLabel} onPress={onClose} />
        </MotiView>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(15,23,42,0.45)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: Spacing.xl,
  },
  card: {
    width: '100%',
    backgroundColor: Colors.surface,
    borderRadius: Radii.xl,
    padding: Spacing.xl,
    gap: Spacing.md,
  },
  title: { fontFamily: Fonts.heading, fontSize: 18, color: Colors.text },
  desc: { fontFamily: Fonts.body, color: Colors.textMuted },
});
