import React from 'react';
import { View, Text } from 'react-native';

export default function RuleItem({ rule }) {
  return (
    <View style={{ padding: 8, borderWidth: 1, borderColor: '#eee', marginBottom: 8 }}>
      <Text>{rule.start_time} - {rule.end_time}</Text>
      <Text>{rule.days && rule.days.length ? rule.days.join(', ') : 'Every day'}</Text>
      <Text>{rule.message_template}</Text>
    </View>
  );
}
