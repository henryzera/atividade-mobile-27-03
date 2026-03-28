import React from 'react';
import { View, Text, TextInput, StyleSheet } from 'react-native';

interface ProfileInputProps {
  value: string;
  onChangeText: (text: string) => void;
}

export default function ProfileInput({ value, onChangeText }: ProfileInputProps) {
  return (
    <View style={styles.body}>
      <Text style={styles.label}>Seu nome</Text>
      <TextInput
        style={styles.input}
        placeholder="Digite seu nome..."
        placeholderTextColor="#999"
        value={value}
        onChangeText={onChangeText}
        autoCapitalize="words"
        returnKeyType="done"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  body: {
    flex: 2,
    width: '100%',
    justifyContent: 'center',
    gap: 8,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#8A8A9A',
    textTransform: 'uppercase',
    letterSpacing: 1.5,
    marginLeft: 4,
  },
  input: {
    width: '100%',
    backgroundColor: '#16213E',
    color: '#EAEAEA',
    fontSize: 18,
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#2A2A4A',
  },
});
