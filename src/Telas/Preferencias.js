import React, { useState } from 'react';
import { Switch, Text, TextInput, View } from 'react-native';
import Slider from '@react-native-community/slider';
import { Picker } from '@react-native-picker/picker';

import styles from '../styles';

export default function Preferencias() {
  const [nome, setNome] = useState('');
  const [notificacoes, setNotificacoes] = useState(true);
  const [modoMaratona, setModoMaratona] = useState(false);
  const [genero, setGenero] = useState('ficcao');
  const [notaMinima, setNotaMinima] = useState(7);

  return (
    <View style={styles.tela}>
      <Text style={styles.titulo}>Preferencias</Text>
      <Text style={styles.subtitulo}>Tela com TextInput, Switch, Picker e Slider.</Text>

      <TextInput
        style={styles.input}
        placeholder="Digite seu nome"
        value={nome}
        onChangeText={setNome}
      />

      <View style={styles.linha}>
        <Text style={styles.texto}>Receber novidades</Text>
        <Switch value={notificacoes} onValueChange={setNotificacoes} />
      </View>

      <View style={styles.linha}>
        <Text style={styles.texto}>Modo maratona</Text>
        <Switch value={modoMaratona} onValueChange={setModoMaratona} />
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitulo}>Genero favorito</Text>
        <Picker
          selectedValue={genero}
          onValueChange={(valor) => setGenero(valor)}
          style={styles.picker}
        >
          <Picker.Item label="Ficcao cientifica" value="ficcao" />
          <Picker.Item label="Animacao" value="animacao" />
          <Picker.Item label="Comedia" value="comedia" />
          <Picker.Item label="Drama" value="drama" />
        </Picker>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitulo}>Nota minima: {notaMinima.toFixed(1)}</Text>
        <Slider
          minimumValue={0}
          maximumValue={10}
          step={0.5}
          value={notaMinima}
          onValueChange={setNotaMinima}
          minimumTrackTintColor="#253858"
          maximumTrackTintColor="#dfe4ec"
          thumbTintColor="#253858"
        />
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitulo}>Resumo</Text>
        <Text style={styles.texto}>Nome: {nome || 'nao informado'}</Text>
        <Text style={styles.texto}>Novidades: {notificacoes ? 'sim' : 'nao'}</Text>
        <Text style={styles.texto}>Maratona: {modoMaratona ? 'sim' : 'nao'}</Text>
        <Text style={styles.texto}>Genero: {genero}</Text>
        <Text style={styles.texto}>Nota minima: {notaMinima.toFixed(1)}</Text>
      </View>
    </View>
  );
}
