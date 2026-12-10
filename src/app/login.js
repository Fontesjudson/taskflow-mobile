import { useState } from 'react';
import {
/*Image,*/
KeyboardAvoidingView,
Pressable,
StyleSheet,
Text,
TextInput,
View,
ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import api, { mensagensDeErro } from '../api';
import { useAuth } from '../Contextos/AuthContext';

async function entrar() {
  if (email.trim() === '' || senha === '') {
    setErro('Preencha o e-mail e a senha.');
    return;
}
  setErro('');
  setCarregando(true);
  try {
    const resposta = await api.post('/auth/login', {
      email: email.trim(),
      senha,
    });
    const { token, usuario } = resposta.data;
    await login(usuario, token);
  } catch (e) {
    setErro(mensagensDeErro(e).join('\n'));
  } finally {
    setCarregando(false);
  }
}


export default function App() {
    const { Login } = useAuth();

    const [email, setEmail] = useState('');
    const [senha, setSenha] = useState('');
    const [mostrarSenha, setMostrarSenha] = useState(false);
    const [erro, setErro] = useState('');
    const [carregando, setCarregando] = useState(false);

    function entrar() {
        if (email.trim() === '' || senha.trim() === '') {
            setErro('Preencha email e senha.');
            return;
        }
        setErro('');
        setCarregando(true);
        console.log('Entrando com', email);
    }

    return (
        <SafeAreaView style={styles.tela}>
             <KeyboardAvoidingView behavior="padding" style={styles.conteudo}>
          {/*<image
          source={require('../../assets/taskflow_logo.jpeg')}
          style={styles.logo}
          />*/}
             <Text style={styles.logo}>TaskFlow</Text>
             <Text style={styles.subtitulo}>Entre para ver suas tarefas</Text>
             <Text style={styles.rotulo}>E-mail</Text>
                <TextInput
                    style={styles.campo}
                    placeholder="Digite seu e-mail"
                    value={email}
                    onChangeText={setEmail}
                    keyboardType='email-address'
                    autoCapitalise='none'
                    autoComplete='email'
                />
                <Text style={styles.rotulo}>Senha</Text>
                <View style={styles.campoSenhaContainer}>
                    <TextInput
                        style={[styles.campo, styles.campoSenha]}
                        placeholder="Digite sua senha"
                        value={senha}
                        onChangeText={setSenha}
                        secureTextEntry={!mostrarSenha}
                        autoCapitalise='none'
                        />
                    <Pressable
                    onPress={() => setMostrarSenha(!mostrarSenha)}
                    accessibilityRole='button'
                    styles={styles.botaoOlho}
                    >
                        <text style={styles.textoOlho}>
                            {mostrarSenha ? 'Ocultar' : 'Mostrar'}
                        </text>
                    </Pressable>
                    </View>

                   {erro !== '' && <Text style={styles.erro}>{erro}</Text>}

                   <Pressable
                    onPress={entrar}
                    disabled={carregando}
                    accessibilityRole='button'
                    style={({ pressed }) => [
                        styles.botao,
                        pressed && styles.botaoPressionado,
                    ]}
                    > 
                    {carregando ? (
                      <ActivityIndicator color='#FFFFFF' />
                    ) : (
                    <text style={styles.textoBotao}>Entrar</text>
                    )}
                    </Pressable>
           </KeyboardAvoidingView>
           </SafeAreaView>
    );
}

const styles = StyleSheet.create({
  tela: {
    flex: 1,
    backgroundColor: '#F8FAFC',
},
  conteudo: {
    flex: 1,
    justifyContent: 'center',
    padding: 24,
},
  logo: {
    width: 88,
    height: 88,
    alignSelf: 'center',
    marginBottom: 12,
},
  titulo: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#1B5E9A',
    textAlign: 'center',
},

  subtitulo: {
    fontSize: 15,
    color: '#64748B',
    textAlign: 'center',
    marginBottom: 16,
},
  rotulo: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#1E293B',
    marginTop: 16,
    marginBottom: 6,
},
  campo: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 16,
},
  linhaSenha: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
},
  campoSenha: {
    flex: 1,
},
  botaoOlho: {
    paddingHorizontal: 8,
    paddingVertical: 12,
},
  textoOlho: {
    color: '#1B5E9A',
    fontWeight: 'bold',
},
  erro: {
    color: '#B91C1C',
    marginTop: 12,
},

  botao: {
    backgroundColor: '#1B5E9A',
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 24,
},
  botaoPressionado: {
    backgroundColor: '#164A7A',
},
  textoBotao: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
},
});