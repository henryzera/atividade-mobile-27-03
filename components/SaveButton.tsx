import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

interface SaveButtonProps {
  onPress: () => void;
}

export default function SaveButton({ onPress }: SaveButtonProps) {
  return (
    <View style={styles.footer}>
      <TouchableOpacity
        style={styles.botao}
        onPress={onPress}
        activeOpacity={0.85}
      >
        <Text style={styles.botaoTexto}>Salvar</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  footer: {
    flex: 1,
    width: '100%',
    justifyContent: 'center',
  },
  botao: {
    width: '100%',
    backgroundColor: '#E94560',
    paddingVertical: 18,
    borderRadius: 14,
    alignItems: 'center',
    shadowColor: '#E94560',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.35,
    shadowRadius: 10,
    elevation: 8,
  },
  botaoTexto: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
});
