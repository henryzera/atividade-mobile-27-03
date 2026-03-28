import React from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

const AVATAR_URLS = [
  'https://i.pravatar.cc/300?img=12',
  'https://i.pravatar.cc/300?img=47',
];

interface AvatarProps {
  avatarIndex: number;
  onToggle: () => void;
}

export default function Avatar({ avatarIndex, onToggle }: AvatarProps) {
  return (
    <View style={styles.header}>
      <Text style={styles.titulo}>Perfil Rápido</Text>
      <Text style={styles.subtitulo}>Toque na foto para trocar o avatar</Text>

      <TouchableOpacity onPress={onToggle} activeOpacity={0.8}>
        <Image
          source={{ uri: AVATAR_URLS[avatarIndex] }}
          style={styles.avatar}
          resizeMode="cover"
        />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flex: 3,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 12,
  },
  titulo: {
    fontSize: 28,
    fontWeight: '700',
    color: '#EAEAEA',
    letterSpacing: 1,
  },
  subtitulo: {
    fontSize: 14,
    color: '#8A8A9A',
    marginBottom: 8,
  },
  avatar: {
    width: 150,
    height: 150,
    borderRadius: 75,
    borderWidth: 3,
    borderColor: '#E94560',
  },
});
