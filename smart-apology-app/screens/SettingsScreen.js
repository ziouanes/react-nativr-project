import React, { useState } from 'react';
import { View, Text, Switch, TextInput, Button } from 'react-native';
import { useRules } from '../hooks/useRules';

export default function SettingsScreen() {
  const { state, saveSettings } = useRules();
  const [autoSend, setAutoSend] = useState(state.auto_send || false);
  const [defaultMessage, setDefaultMessage] = useState(state.default_message || 'Sorry I missed your call. I\'ll call you soon.');

  return (
    <View style={{ padding: 16 }}>
      <Text style={{ fontSize: 18, marginBottom: 8 }}>Auto-send</Text>
      <Switch value={autoSend} onValueChange={v => setAutoSend(v)} />

      <Text style={{ fontSize: 18, marginTop: 16 }}>Default Message</Text>
      <TextInput
        value={defaultMessage}
        onChangeText={setDefaultMessage}
        multiline
        style={{ borderWidth: 1, borderColor: '#ccc', padding: 8, marginTop: 8 }}
      />

      <View style={{ marginTop: 12 }}>
        <Button title="Save" onPress={() => saveSettings({ auto_send: autoSend, default_message: defaultMessage })} />
      </View>
    </View>
  );
}
