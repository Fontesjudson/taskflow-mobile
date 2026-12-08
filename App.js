import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import Login from './src/telas/Login';

export default function App() {
  return (
    <SafeAreaProvider>
    <View style={styles.container}>
      <Login />
      <Text style={styles.logo}>TaskFlow</Text>
      <Text style={styles.subtitulo}>Entre para ver suas tarefas</Text>
      <StatusBar style='dark' />

      <View style={styles.card}></View>
      <Text style={styles.cardTitulo}>Dia 1 concluído</Text>
      <Text style={styles.cardTexto}>
        O app esta rodando no meu celular!
      </Text>
      <StatusBar style="auto" />
    </View>
    </SafeAreaProvider>
    
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  logo: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#1b5e9a',
  },
  subtitulo: {
    fontSize: 16,
    color: '#64748b',
    marginBottom: 24,
  },
  card: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 20,
    borderWidth: 1,  
    borderColor: '#E2E8F0',
  },
  cardTitulo: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1E293B',
    marginBottom: 4,
  },
  cardTexto: {
    fontSize: 15,
    color: '#475569',
  },
});
