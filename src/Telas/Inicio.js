import React from 'react';
import { Image, Text, View } from 'react-native';

import styles from '../styles';

export default function Inicio() {
  return (
    <View style={styles.tela}>
      <Text style={styles.titulo}>Clube de Cinema</Text>
      <Text style={styles.subtitulo}>Um app simples para organizar filmes, generos e preferencias.</Text>

      <Image
        style={styles.imagem}
        source={{
          uri: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=900',
        }}
      />

      <View style={styles.card}>
        <Text style={styles.cardTitulo}>Tela com Image</Text>
        <Text style={styles.texto}>Esta tela usa o componente Image para mostrar o tema do app.</Text>
      </View>
    </View>
  );
}
