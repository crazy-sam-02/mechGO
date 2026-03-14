import React, { useState } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';

import { Screen } from '@/src/components/Screen';
import { InputField } from '@/src/components/InputField';
import { ModernButton } from '@/src/components/ModernButton';
import { Colors, Fonts, Radii, Spacing } from '@/src/constants/design';

const initialMessages = [
  { id: '1', from: 'mechanic', text: 'I am 8 minutes away. Any landmark?' },
  { id: '2', from: 'user', text: 'Near the metro exit, blue gate.' },
];

export default function ChatScreen() {
  const [messages, setMessages] = useState(initialMessages);
  const [draft, setDraft] = useState('');

  const handleSend = () => {
    if (!draft.trim()) {
      return;
    }
    setMessages((prev) => [
      ...prev,
      { id: `${prev.length + 1}`, from: 'user', text: draft.trim() },
    ]);
    setDraft('');
  };

  return (
    <Screen>
      <View style={styles.header}>
        <Text style={styles.title}>Chat with mechanic</Text>
        <Text style={styles.subtitle}>Real-time updates and support.</Text>
      </View>
      <FlatList
        data={messages}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <View
            style={[
              styles.bubble,
              item.from === 'user' ? styles.bubbleUser : styles.bubbleMechanic,
            ]}
          >
            <Text style={[styles.bubbleText, item.from === 'user' && styles.bubbleTextUser]}>
              {item.text}
            </Text>
          </View>
        )}
      />
      <View style={styles.composer}>
        <View style={styles.input}>
          <InputField placeholder="Type your message" value={draft} onChangeText={setDraft} />
        </View>
        <ModernButton title="Send" fullWidth={false} onPress={handleSend} />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: { marginTop: Spacing.xl, gap: Spacing.xs },
  title: { fontFamily: Fonts.display, fontSize: 24, color: Colors.text },
  subtitle: { fontFamily: Fonts.body, color: Colors.textMuted, fontSize: 13 },
  list: { marginTop: Spacing.lg, gap: Spacing.sm, paddingBottom: Spacing.xl },
  bubble: {
    maxWidth: '80%',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: Radii.lg,
  },
  bubbleUser: { alignSelf: 'flex-end', backgroundColor: Colors.primary },
  bubbleMechanic: { alignSelf: 'flex-start', backgroundColor: Colors.surfaceMuted },
  bubbleText: { fontFamily: Fonts.body, color: Colors.text, fontSize: 13 },
  bubbleTextUser: { color: 'white' },
  composer: { flexDirection: 'row', gap: Spacing.sm, alignItems: 'flex-end' },
  input: { flex: 1 },
});
