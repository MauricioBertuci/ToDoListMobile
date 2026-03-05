import { useEffect, useState } from "react";
import { FlatList, Text, View } from "react-native";
import { useStorage } from "../hooks/useStorage";

const KEY = "@todolist:tarefas";

export default function Lista() {
  const { getItem } = useStorage();
  const [tarefas, setTarefas] = useState([]);

  useEffect(() => {
    const unsub = () => {};
    (async () => {
      const dados = await getItem(KEY);
      setTarefas(dados);
    })();
    return unsub;
  }, []);

  return (
    <View>
      <FlatList
        data={tarefas}
        keyExtractor={(item, index) => `${item}-${index}`}
        renderItem={({ item }) => <Text>• {item}</Text>}
      />
    </View>
  );
}