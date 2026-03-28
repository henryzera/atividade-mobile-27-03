import React, { useState } from 'react';
import {
  Alert,
  StyleSheet,
  StatusBar,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';

import Avatar from './components/Avatar';
import ProfileInput from './components/ProfileInput';
import SaveButton from './components/SaveButton';

export default function App() {
  const [nome, setNome] = useState('');
  const [avatarIndex, setAvatarIndex] = useState(0);

  const toggleAvatar = () => {
    setAvatarIndex((prev) => (prev === 0 ? 1 : 0));
  };

  const showAlert = (titulo: string, mensagem: string) => {
    if (Platform.OS === 'web') {
      window.alert(`${titulo}\n\n${mensagem}`);
    } else {
      Alert.alert(titulo, mensagem);
    }
  };

  const handleSalvar = () => {
    if (!nome.trim()) {
      showAlert('Atenção', 'Por favor, digite seu nome antes de salvar.');
      return;
    }
    showAlert('Perfil Salvo', `Olá, ${nome}! Seu perfil foi salvo com sucesso.`);
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <StatusBar barStyle="light-content" />
      <Avatar avatarIndex={avatarIndex} onToggle={toggleAvatar} />
      <ProfileInput value={nome} onChangeText={setNome} />
      <SaveButton onPress={handleSalvar} />
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1A1A2E',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 32,
    paddingVertical: 48,
  },
});
