import { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  Alert
} from 'react-native';

type Meta = {
  _id: string;
  titulo: string;
  concluida: boolean;
};

export default function Index() {
  const [meta, setMeta] = useState('');
  const [metas, setMetas] = useState<Meta[]>([]);

 const API =
  "https://potential-space-winner-7v5jpx67gq9qfr69q-3000.app.github.dev/tarefas";
  // CARREGAR METAS
  async function carregarMetas() {
    try {
      const resposta = await fetch(API);

      const texto = await resposta.text();

      console.log('RESPOSTA:', texto);

      const dados = JSON.parse(texto);

      setMetas(dados);
    } catch (erro) {
      console.log('ERRO AO CARREGAR:', erro);

      Alert.alert(
        'Erro',
        'Não foi possível carregar as metas'
      );
    }
  }

  // ADICIONAR META
  async function adicionarMeta() {
    if (meta.trim() === '') return;

    try {
      const resposta = await fetch(API, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          titulo: meta,
        }),
      });

      const texto = await resposta.text();

      console.log('POST:', texto);

      setMeta('');

      carregarMetas();
    } catch (erro) {
      console.log('ERRO AO ADICIONAR:', erro);

      Alert.alert(
        'Erro',
        'Não foi possível adicionar'
      );
    }
  }

  // CONCLUIR META
  async function concluirMeta(
    id: string,
    status: boolean
  ) {
    try {
      await fetch(`${API}/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          concluida: !status,
        }),
      });

      carregarMetas();
    } catch (erro) {
      console.log('ERRO AO CONCLUIR:', erro);
    }
  }

  // DELETAR META
  async function deletarMeta(id: string) {
    try {
      await fetch(`${API}/${id}`, {
        method: 'DELETE',
      });

      carregarMetas();
    } catch (erro) {
      console.log('ERRO AO DELETAR:', erro);
    }
  }

  // CARREGA AO ABRIR
  useEffect(() => {
    carregarMetas();
  }, []);

  const totalConcluidas =
    metas.filter(m => m.concluida).length;

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>
        Minhas Metas
      </Text>

      <TextInput
        style={styles.input}
        placeholder="Digite uma meta"
        placeholderTextColor="#aaa"
        value={meta}
        onChangeText={setMeta}
      />

      <TouchableOpacity
        style={styles.botao}
        onPress={adicionarMeta}
      >
        <Text style={styles.botaoTexto}>
          Adicionar
        </Text>
      </TouchableOpacity>

      <Text style={styles.contador}>
        Concluídas: {totalConcluidas}
      </Text>

      <FlatList
        data={metas}
        keyExtractor={(item) => item._id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <TouchableOpacity
              onPress={() =>
                concluirMeta(
                  item._id,
                  item.concluida
                )
              }
            >
              <Text
                style={[
                  styles.item,
                  item.concluida &&
                    styles.concluida,
                ]}
              >
                {item.titulo}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() =>
                deletarMeta(item._id)
              }
            >
              <Text style={styles.deletar}>
                Deletar
              </Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    marginTop: 40,
    backgroundColor: '#121212',
  },

  titulo: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#ffffff',
  },

  input: {
    borderWidth: 1,
    borderColor: '#555',
    padding: 12,
    marginBottom: 10,
    borderRadius: 8,
    color: '#fff',
  },

  botao: {
    backgroundColor: '#9d00ff',
    padding: 12,
    alignItems: 'center',
    marginBottom: 15,
    borderRadius: 8,
  },

  botaoTexto: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },

  contador: {
    color: '#fff',
    marginBottom: 10,
    fontSize: 16,
  },

  card: {
    backgroundColor: '#1f1f1f',
    padding: 12,
    marginTop: 10,
    borderRadius: 8,
  },

  item: {
    fontSize: 18,
    color: '#fff',
  },

  concluida: {
    textDecorationLine: 'line-through',
    color: 'gray',
  },

  deletar: {
    color: 'red',
    marginTop: 8,
    fontWeight: 'bold',
  },
});
