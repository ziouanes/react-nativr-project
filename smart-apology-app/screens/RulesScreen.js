import React from 'react';
import { View, Text, Button, FlatList } from 'react-native';
import { useRules } from '../hooks/useRules';

export default function RulesScreen({ navigation }) {
  const { state } = useRules();

  return (
    <View style={{ flex: 1, padding: 16 }}>
      <Button title="Add Rule" onPress={() => navigation.navigate('AddRule')} />
      <Text style={{ fontSize: 18, marginTop: 16 }}>Rules</Text>
      <FlatList
        data={state.rules}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <View style={{ paddingVertical: 8 }}>
            <Text>{item.start_time} - {item.end_time} • {item.days.length ? item.days.join(',') : 'Every day'}</Text>
            <Text>{item.message_template}</Text>
          </View>
        )}
      />
    </View>
  );
}
