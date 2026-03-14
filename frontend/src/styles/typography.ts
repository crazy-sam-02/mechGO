import { StyleSheet } from 'react-native';

import { Colors, Fonts } from '@/src/constants/design';

export const textStyles = StyleSheet.create({
  display: { fontFamily: Fonts.display, fontSize: 30, color: Colors.text },
  h1: { fontFamily: Fonts.heading, fontSize: 24, color: Colors.text },
  h2: { fontFamily: Fonts.heading, fontSize: 20, color: Colors.text },
  h3: { fontFamily: Fonts.heading, fontSize: 18, color: Colors.text },
  body: { fontFamily: Fonts.body, fontSize: 15, color: Colors.text },
  bodyMedium: { fontFamily: Fonts.bodyMedium, fontSize: 15, color: Colors.text },
  caption: { fontFamily: Fonts.body, fontSize: 12, color: Colors.textMuted },
  muted: { fontFamily: Fonts.body, fontSize: 14, color: Colors.textMuted },
});
