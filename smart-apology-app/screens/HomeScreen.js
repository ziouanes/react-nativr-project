import React from 'react';
import { View, Text, Button, ScrollView } from 'react-native';
import { useRules } from '../hooks/useRules';

export default function HomeScreen({ navigation }) {
  const { state, simulateRuleNow } = useRules();

  return (
    <ScrollView contentContainerStyle={{ padding: 16 }}>
      <Text style={{ fontSize: 24, fontWeight: '600', marginBottom: 12 }}>Smart Auto Apology</Text>
      <View style={{ marginBottom: 12 }}>
        <Button title="Settings" onPress={() => navigation.navigate('Settings')} />
      </View>
      <View style={{ marginBottom: 12 }}>
        <Button title="Rules" onPress={() => navigation.navigate('Rules')} />
      </View>
      <View style={{ marginBottom: 12 }}>
        <Button title="Simulate Missed Call" onPress={() => simulateRuleNow('+15551234567')} />
      </View>
      <View style={{ marginTop: 24 }}>
        <Text style={{ fontSize: 18, fontWeight: '500' }}>Last Events</Text>
        {state.events && state.events.length === 0 && <Text>No events yet.</Text>}
        {state.events && state.events.map((e, idx) => (
          <View key={idx} style={{ paddingVertical: 8 }}>
            <Text>{e.timestamp} — {e.contact} — {e.messagePreview}</Text>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}
