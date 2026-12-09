import { StatusBar } from 'expo-status-bar';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AuthProvider, useAuth } from './src/Contextos/AuthContext';
import Login from './src/telas/Login';
import Tarefas from './src/telas/Tarefas';

function Telas() {
  const { logado, carregando } = useAuth();

  if (carregando) {
    return (
      <View style={styles.carregando}>
        <ActivityIndicator size="large" color="#1B5E9A" />
      </View>
    );
  }

  return logado ? <Tarefas /> : <Login />;
}

export default function App() {
  return (
    <SafeAreaProvider>
      <AuthProvider>
        <Telas/>
    <View style={styles.container}>
      <Login>
      <Text style={styles.logo}>TaskFlow</Text>
      <Text style={styles.subtitulo}>Entre para ver suas tarefas</Text>
      <StatusBar style='dark' />
      </Login>

      <View style={styles.card}></View>
      <Text style={styles.cardTitulo}>Dia 1 concluído</Text>
      <Text style={styles.cardTexto}>
        O app esta rodando no meu celular!
      </Text>
      <StatusBar style="auto" />
    </View> 
    </AuthProvider>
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

  carregando: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
},
});
