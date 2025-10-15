import React from 'react';
import { Modal, View, Text, Button } from 'react-native';

export default function MessagePreviewModal({ visible, onClose, message, contact }) {
  return (
    <Modal visible={visible} animationType="slide" transparent={false}>
      <View style={{ padding: 16 }}>
        <Text style={{ fontWeight: '600', fontSize: 18 }}>Preview</Text>
        <Text style={{ marginTop: 12 }}>{contact}</Text>
        <Text style={{ marginTop: 12 }}>{message}</Text>
        <View style={{ marginTop: 16 }}>
          <Button title="Close" onPress={onClose} />
        </View>
      </View>
    </Modal>
  );
}
