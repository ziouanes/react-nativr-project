import React from 'react';
import { View, Text } from 'react-native';

export default function TimeRangePicker({ start, end, onChange }) {
  return (
    <View>
      <Text>Time Range: {start} - {end}</Text>
    </View>
  );
}
