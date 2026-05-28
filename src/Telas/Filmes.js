import React from 'react';
import { FlatList, Text, View } from 'react-native';

import styles from '../styles';

const filmes = [
  { id: '1', titulo: 'Interestelar', descricao: 'Ficcao cientifica e viagem pelo espaco.' },
  { id: '2', titulo: 'A Origem', descricao: 'Acao e sonhos dentro de sonhos.' },
  { id: '3', titulo: 'Homem-Aranha no Aranhaverso', descricao: 'Animacao, aventura e estilo visual marcante.' },
  { id: '4', titulo: 'O Auto da Compadecida', descricao: 'Comedia brasileira cheia de personalidade.' },
];

export default function Filmes() {
  return (
    <View style={styles.tela}>
      <Text style={styles.titulo}>Filmes Favoritos</Text>
      <Text style={styles.subtitulo}>Tela com FlatList.</Text>

      <FlatList
        data={filmes}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.cardTitulo}>{item.titulo}</Text>
            <Text style={styles.texto}>{item.descricao}</Text>
          </View>
        )}
      />
    </View>
  );
}
