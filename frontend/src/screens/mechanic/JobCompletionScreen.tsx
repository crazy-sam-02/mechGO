import React, { useState } from "react";

import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Image,
  Button,
} from "react-native";


import { Screen } from "../../components/Screen";
import { Card } from "../../components/Card";
import { Header } from "../../components/Header";
import { ModernButton } from "../../components/ModernButton";

import { Colors, Fonts, Spacing } from "../../constants/design";

export default function JobCompletionScreen() {
  const [checklist, setChecklist] = useState({ cleaned: false, tested: false, explained: false });
  const [notes, setNotes] = useState('');
  const [parts, setParts] = useState('');
  const [invoice, setInvoice] = useState(null as null | string);

  // Demo: handle file upload (mock)
  const handleUpload = () => setInvoice('https://dummyimage.com/200x100/eee/333&text=Invoice');

  return (
    <Screen>
      <View style={styles.header}>
        <Header title="Job Completed" subtitle="Great work! Submit the report." />
      </View>
      <Card style={styles.card}>
        <Text style={styles.label}>Customer Rating</Text>
        <Text style={styles.value}>4.9</Text>
        <Text style={styles.label}>Total Earned</Text>
        <Text style={styles.value}>INR 650</Text>
        <Text style={styles.label}>Post-Service Checklist</Text>
        <View style={{ flexDirection: 'row', gap: 12 }}>
          <TouchableOpacity onPress={() => setChecklist((c) => ({ ...c, cleaned: !c.cleaned }))} style={{ flexDirection: 'row', alignItems: 'center' }}>
            <Text style={{ color: checklist.cleaned ? Colors.success : Colors.textMuted }}>⬤</Text>
            <Text style={{ marginLeft: 4 }}>Cleaned up area</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => setChecklist((c) => ({ ...c, tested: !c.tested }))} style={{ flexDirection: 'row', alignItems: 'center' }}>
            <Text style={{ color: checklist.tested ? Colors.success : Colors.textMuted }}>⬤</Text>
            <Text style={{ marginLeft: 4 }}>Tested vehicle</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => setChecklist((c) => ({ ...c, explained: !c.explained }))} style={{ flexDirection: 'row', alignItems: 'center' }}>
            <Text style={{ color: checklist.explained ? Colors.success : Colors.textMuted }}>⬤</Text>
            <Text style={{ marginLeft: 4 }}>Explained work</Text>
          </TouchableOpacity>
        </View>
        <Text style={styles.label}>Mechanic Notes</Text>
        <TextInput
          style={{ borderWidth: 1, borderColor: Colors.surfaceMuted, borderRadius: 8, padding: 8, marginBottom: 8 }}
          placeholder="Add notes for the customer..."
          value={notes}
          onChangeText={setNotes}
          multiline
        />
        <Text style={styles.label}>Parts Used</Text>
        <TextInput
          style={{ borderWidth: 1, borderColor: Colors.surfaceMuted, borderRadius: 8, padding: 8, marginBottom: 8 }}
          placeholder="E.g. Brake pads, Oil filter"
          value={parts}
          onChangeText={setParts}
        />
        <Text style={styles.label}>Invoice Attachment</Text>
        {invoice ? (
          <Image source={{ uri: invoice }} style={{ width: 120, height: 60, marginBottom: 8 }} />
        ) : null}
        <Button title={invoice ? 'Replace Invoice' : 'Upload Invoice'} onPress={handleUpload} />
      </Card>
      <ModernButton title="Submit Report" />
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: { marginTop: Spacing.xl },
  card: { marginTop: Spacing.lg, gap: Spacing.sm },
  label: { fontFamily: Fonts.body, fontSize: 12, color: Colors.textMuted },
  value: { fontFamily: Fonts.heading, fontSize: 18, color: Colors.text },
});
