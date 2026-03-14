import React, { forwardRef, useMemo } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { BottomSheetModal } from '@gorhom/bottom-sheet';

import { Colors, Fonts, Radii, Spacing } from '@/src/constants/design';

type AppBottomSheetProps = {
  title: string;
  children: React.ReactNode;
};

export const AppBottomSheet = forwardRef<BottomSheetModal, AppBottomSheetProps>(
  ({ title, children }, ref) => {
    const snapPoints = useMemo(() => ['40%', '70%'], []);

    return (
      <BottomSheetModal
        ref={ref}
        snapPoints={snapPoints}
        backgroundStyle={styles.sheet}
        handleIndicatorStyle={styles.handle}
      >
        <View style={styles.content}>
          <Text style={styles.title}>{title}</Text>
          {children}
        </View>
      </BottomSheetModal>
    );
  },
);

const styles = StyleSheet.create({
  sheet: {
    backgroundColor: Colors.surface,
    borderTopLeftRadius: Radii.xl,
    borderTopRightRadius: Radii.xl,
  },
  handle: { backgroundColor: Colors.border, width: 48 },
  content: { padding: Spacing.xl, gap: Spacing.md },
  title: { fontFamily: Fonts.heading, fontSize: 18, color: Colors.text },
});
