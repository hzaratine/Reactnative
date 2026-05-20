import { useEffect, useState } from "react";
import { View, Text, TextInput, Button, FlatList, StyleSheet } from "react-native";

export default function Index() {
  const [tarefas, setTarefas] = useState<any[]>([]);
  const [texto, setTexto] = useState("");

  const API =
    "https://potential-space-winner-7v5jpx67gq9qfr69q-3000.app.github.dev/tarefas";

  async function carregar() {
    const res = await fetch(API);
    const data = await res.json();
    setTarefas(data);
  }

  async function adicionar() {
    if (!texto.trim()) return;

    await fetch(API, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ titulo: texto })
    });

    setTexto("");
    carregar();
  }

  async function deletar(id: string) {
    await fetch(`${API}/${id}`, { method: "DELETE" });
    carregar();
  }

  useEffect(() => {
    carregar();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Lista de Tarefas</Text>

      <TextInput
        value={texto}
        onChangeText={setTexto}
        placeholder="Digite uma tarefa"
        style={styles.input}
      />

      <Button title="Adicionar" onPress={adicionar} />

      <FlatList
        data={tarefas}
        keyExtractor={(item) => item._id}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <Text style={styles.textoItem}>{item.titulo}</Text>
            <Button title="Deletar" onPress={() => deletar(item._id)} />
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, marginTop: 50, padding: 20 },
  titulo: { fontSize: 24, fontWeight: "bold", marginBottom: 15 },
  input: { borderWidth: 1, padding: 10, marginBottom: 10 },
  item: { padding: 10, marginTop: 10, backgroundColor: "#ddd" },
  textoItem: { fontSize: 16, marginBottom: 5 }
});