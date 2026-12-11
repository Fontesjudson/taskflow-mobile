import { useEffect, useState } from 'react';
import {
ActivityIndicator,
FlatList,
Pressable,
StyleSheet,
Text,
View,
} from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import api, { mensagensDeErro } from '../api';
import CartaoTarefa from '../componentes/CartaoTarefa'; 

export default function Tarefas() {
const router = useRouter();
const [tarefas, setTarefas] = useState([]);
const [carregando, setCarregando] = useState(true);
const [atualizando, setAtualizando] = useState(false);
const [erro, setErro] = useState('');

useEffect(() => {
    async function carregarTarefas() {
        try {
            setErro('');
            const resposta = await api.post('/tarefas');
            setTarefas(resposta.data);
        } catch (e) {
            setErro(mensagensDeErro(e).join('\n'));
        } finally {
            setCarregando(false);
            setAtualizando(false);
        }
    }
    useEffect(() => {
        carregarTarefas();
        function atualizar(){
            setAtualizando(true);
            carregarTarefas();
        }

        function tentarDeNovo() {
            setCarregando(true);
            carregarTarefas();
        }

        if (carregando) {
            return (
                <View style={styles.centro}>
                    <ActivityIndicator size="large" color="#1B5E9A" />
                </View>
            );
        }

        if (erro !== '') {
            return (
              <View style={styles.centro}>
                <Text style={styles.erro}>{erro}</Text>
                <Pressable
                onPress={tentarDeNovo}
                accessibilityRole="button"
                style={styles.botao}
                >
                    <Text style={styles.textoBotao}>Tentar de novo</Text>
                </Pressable>
              </View> 
            );
        }
    })
    carregarTarefas();   
}, [] );

return (
    <SafeAreaView style={styles.tela} edges={['bottom']}>
       {/* <ScrollView contentContainerStyle={styles.conteudo}>*/}
       <FlatList
       data={tarefas}
       keyExtractor={(tarefa) => String(tarefa.id)}
       renderItem={({ item }) => (
        <CartaoTarefa
        tarefa={item}
        onPress={() => router.push(`/tarefa/${item.id}`)}
        />
       )}
       contentContainerStyle={styles.lista}

       ListHeaderComponent={
        <Text style={styles.resumo}>
            Você tem {tarefas.length} tarefa(s).
        </Text>
       }
       refreshing={atualizando}
       onRefresh={carregando}
       />

       ListEmptyComponent={
        <Text style={styles.vazio}>
            Nenhuma tarefa por aqui. Puxe para baixo para atualizar.
        </Text>
       }


            {carregando && <ActivityIndicator size="large" color="#1B5E9A" />}
            {erro !== '' && <Text style={styles.erro}>{erro}</Text>}
            {!carregando && erro === '' && (
                <Text style={styles.resumo}>
                    Você tem {tarefas.length} tarefa(s).
                </Text> )}

                {tarefas.map((tarefa) => (
                    <Pressable
                    key={tarefa.id}
                    onPress={ () => router.push(`/tarefa/${tarefa.id}`)}
                    accessibilityRole="button"
                    style={({ pressed }) => [
                        styles.item,
                        pressed && styles.itemPressionado,
                    ] }
                    >
                    <Text style={styles.textoItem} numberOfLines={1}>
                    {tarefa.texto}
                    </Text>
                    <Text style={styles.seta}> › </Text>
                    </Pressable>
                ))}
            
            {/*</SafeAreaView></ScrollView>*/}
    </SafeAreaView>
);
}

  const styles = StyleSheet.create({
  tela: {
    flex: 1,
    backgroundColor: '#F8FAFC',
},

  conteudo: {
    padding: 16,
},

  resumo: {
    fontSize: 15,
    color: '#64748B',
    marginBottom: '12',
},

  vazio: {
    fontSize: 15,
    color: '#64748B',
    textAlign: 'center',
    marginTop: 40,
},

  centro: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
    backgroundColor: '#F8FAFC',
},

  erro: {
    color: '#B91C1C',
    fontSize: 15,
    textAllign: 'center', 
},

  botao: {
    backgroundColor: '#1B5E9A',
    borderRadius: 10,
    paddingVertical: 12,
    paddingHorizontal: 24,
    marginTop: 16,
},

  textoBotao: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
},

  item: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 10,
    padding: 16,
},

  itemPressionado: {
    backgroundColor: '#EFF6FF',
},

  textoItem: {
    flex: 1,
    fontSize: 16,
    color: '#1E293B',
},

  seta: {
    fontSize: 22,
    color: '#94A3B8',
    marginLeft: 8,
},
});
