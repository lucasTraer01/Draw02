import 'react-native-gesture-handler';

import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createDrawerNavigator } from '@react-navigation/drawer';

import Inicio from './src/Telas/Inicio';
import Filmes from './src/Telas/Filmes';
import Preferencias from './src/Telas/Preferencias';
import Generos from './src/Telas/Generos';

const Drawer = createDrawerNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Drawer.Navigator initialRouteName="Inicio">
        <Drawer.Screen name="Inicio" component={Inicio} />
        <Drawer.Screen name="Filmes" component={Filmes} />
        <Drawer.Screen name="Preferencias" component={Preferencias} />
        <Drawer.Screen name="Generos" component={Generos} />
      </Drawer.Navigator>
    </NavigationContainer>
  );
}
