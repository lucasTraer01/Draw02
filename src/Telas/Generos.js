import React from 'react';
import { SectionList, Text, View } from 'react-native';

import styles from '../styles';

const secoes = [
  {
    title: 'Ficcao cientifica',
    data: ['Interestelar', 'Blade Runner 2049', 'Duna'],
  },
  {
    title: 'Animacao',
    data: ['Aranhaverso', 'Divertida Mente', 'Wall-E'],
  },
  {
    title: 'Comedia',
    data: ['O Auto da Compadecida', 'Minha Mae e uma Peca', 'As Branquelas'],
  },
];

export default function Generos() {
  return (
    <View style={styles.tela}>
      <Text style={styles.titulo}>Generos</Text>
      <Text style={styles.subtitulo}>Tela com SectionList.</Text>

      <SectionList
        sections={secoes}
        keyExtractor={(item, index) => item + index}
        renderSectionHeader={({ section }) => (
          <Text style={styles.secaoTitulo}>{section.title}</Text>
        )}
        renderItem={({ item }) => <Text style={styles.itemLista}>{item}</Text>}
      />
    </View>
  );
}
