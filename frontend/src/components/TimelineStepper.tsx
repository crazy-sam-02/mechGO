import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Colors, Fonts, Spacing } from '@/src/constants/design';

type StepState = 'completed' | 'active' | 'upcoming';

type TimelineStep = {
  title: string;
  subtitle?: string;
  state: StepState;
};

type TimelineStepperProps = {
  steps: TimelineStep[];
};

export function TimelineStepper({ steps }: TimelineStepperProps) {
  return (
    <View style={styles.container}>
      {steps.map((step, index) => {
        const isLast = index === steps.length - 1;
        return (
          <View key={step.title} style={styles.stepRow}>
            <View style={styles.markerColumn}>
              <View
                style={[
                  styles.marker,
                  step.state === 'completed' && styles.markerCompleted,
                  step.state === 'active' && styles.markerActive,
                ]}
              />
              {!isLast ? <View style={styles.line} /> : null}
            </View>
            <View style={styles.content}>
              <Text
                style={[
                  styles.title,
                  step.state === 'completed' && styles.titleCompleted,
                  step.state === 'active' && styles.titleActive,
                ]}
              >
                {step.title}
              </Text>
              {step.subtitle ? <Text style={styles.subtitle}>{step.subtitle}</Text> : null}
            </View>
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { gap: Spacing.lg },
  stepRow: { flexDirection: 'row', gap: Spacing.md },
  markerColumn: { alignItems: 'center' },
  marker: {
    width: 12,
    height: 12,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: Colors.border,
    backgroundColor: Colors.surface,
  },
  markerCompleted: { backgroundColor: Colors.accent, borderColor: Colors.accent },
  markerActive: { backgroundColor: Colors.primary, borderColor: Colors.primary },
  line: { width: 2, flex: 1, backgroundColor: Colors.border, marginTop: 4 },
  content: { flex: 1, paddingBottom: Spacing.xs },
  title: { fontFamily: Fonts.bodyMedium, fontSize: 14, color: Colors.textMuted },
  titleCompleted: { color: Colors.text },
  titleActive: { color: Colors.text },
  subtitle: { fontFamily: Fonts.body, fontSize: 12, color: Colors.textMuted, marginTop: 4 },
});
