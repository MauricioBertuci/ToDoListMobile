import React, { useEffect, useState } from "react";
import { View, Text, FlatList, StyleSheet } from "react-native";
import { useStorage } from "../hooks/useStorage";

const KEY = "@todolist:tarefas";

export default function Concluidas() {
  const { getItem } = useStorage();
  const [tarefas, setTarefas] = useState([]);

  useEffect(() => {
    (async () => {
      const lista = await getItem(KEY); // Task[]
      setTarefas(lista);
    })();
  }, []);

  const concluidas = tarefas.filter((t) => t.done);

  return (
    <View style={styles.container}>
      <FlatList
        data={concluidas}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <Text style={styles.item}>• {item.text}</Text>}
        ListEmptyComponent={<Text style={styles.vazio}>Nenhuma tarefa concluída.</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  item: { fontSize: 18, paddingVertical: 8 },
  vazio: { fontSize: 16, opacity: 0.6 },
});