import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  tela: {
    flex: 1,
    backgroundColor: '#f6f7fb',
    padding: 20,
  },
  titulo: {
    color: '#172033',
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  subtitulo: {
    color: '#526071',
    fontSize: 16,
    marginBottom: 18,
  },
  imagem: {
    width: '100%',
    height: 190,
    borderRadius: 8,
    marginBottom: 18,
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 8,
    padding: 14,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#dfe4ec',
  },
  cardTitulo: {
    color: '#172033',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  texto: {
    color: '#526071',
    fontSize: 15,
  },
  input: {
    backgroundColor: '#ffffff',
    borderColor: '#c8d1dd',
    borderRadius: 8,
    borderWidth: 1,
    color: '#172033',
    fontSize: 16,
    marginBottom: 14,
    padding: 12,
  },
  picker: {
    color: '#172033',
    marginTop: 6,
  },
  linha: {
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderColor: '#dfe4ec',
    borderRadius: 8,
    borderWidth: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
    padding: 14,
  },
  secaoTitulo: {
    backgroundColor: '#253858',
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
    padding: 10,
  },
  itemLista: {
    backgroundColor: '#ffffff',
    borderBottomColor: '#e5e9f0',
    borderBottomWidth: 1,
    color: '#172033',
    fontSize: 16,
    padding: 14,
  },
});

export default styles;
