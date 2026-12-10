import { useEffect, useState } from 'react';
import {
ActivityIndicator,
Pressable,
StyleSheet,
Text,
View,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import api, { mensagensDeErro } from '../../api';

export default function DetalheTarefa() {
const { id } = useLocalSearchParams();
const router = useRouter();
const [tarefa, setTarefa] = useState(null);
const [erro, setErro] = useState('');

 useEffect (() => {
    async funtion carregarTarefa() {
        try {
            const resposta = await api.get(`/tarefas/${id}`);
            setTarefa(resposta.data);
        } catch (e) {
            setErro(mensagensDeErro(e).join('\n'));
        }
    }
    carregarTarefa();
 }, [id] );

 return(
    <SafeAreaView style={styles.tela} edges={['bottom']}>
      <View style={styles.conteudo}>
        {tarefa === null && erro === '' && (
         <ActivityIndicator size="large" color="#1B5E9A" />
          )}
        {erro !== '' && <Text style={styles.erro}>{erro}</Text>}

        {tarefa !== null && (
          <View style={styles.card}>
            <Text style={styles.titulo}>{tarefa.texto}</Text>
            <Pressable
            onPress={() => router.back()}
            accessibilityRole="button"
            style={styles.botaoVoltar}
            >
            <Text style={styles.textoVoltar}>Voltar para a lista</Text> 
             </Pressable>


           <Text style={styles.rotulo}>Prioridade</Text>
           <Text style={{ color: tarefa.prioridade_cor }}>
            ● {tarefa.prioridade}
           </Text>

           <Text style={styles.rotulo}>Projeto</Text>
           <Text style={styles.valor}>{tarefa.projeto}</Text>

           <Text style={styles.rotulo}>Responsável</Text>
           <Text style={styles.valor}>{tarefa.usuario}</Text>

           <Text style={styles.rotulo}>Situação</Text>
           <Text style={styles.valor}>
             {tarefa.concluida_em ? 'Concluída' : 'Pendente'}
           </Text>
          
      </View>
    </SafeAreaView>
 );
}