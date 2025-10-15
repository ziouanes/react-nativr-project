import React, { useState } from 'react';
import { View, Text, TextInput, Button } from 'react-native';
import { useRules } from '../hooks/useRules';
import { v4 as uuidv4 } from 'uuid';

export default function AddRuleScreen({ navigation }) {
  const { saveRule } = useRules();
  const [start, setStart] = useState('16:00');
  const [end, setEnd] = useState('17:00');
  const [message, setMessage] = useState('Sorry I missed your call — I\'m on my motorcycle and can\'t hear right now. I\'ll call back after 5pm.');

  const handleSave = () => {
    const rule = { id: uuidv4(), start_time: start, end_time: end, days: ['Mon','Tue','Wed','Thu','Fri'], message_template: message, enabled: true };
    saveRule(rule);
    navigation.goBack();
  };

  return (
    <View style={{ padding: 16 }}>
      <Text>Start Time</Text>
      <TextInput value={start} onChangeText={setStart} style={{ borderWidth: 1, padding: 8, marginBottom: 8 }} />
      <Text>End Time</Text>
      <TextInput value={end} onChangeText={setEnd} style={{ borderWidth: 1, padding: 8, marginBottom: 8 }} />
      <Text>Message</Text>
      <TextInput value={message} onChangeText={setMessage} multiline style={{ borderWidth: 1, padding: 8, marginBottom: 8 }} />
      <Button title="Save Rule" onPress={handleSave} />
    </View>
  );
}
