import { useState } from "react";
import { View, Text, TextInput, Button, FlatList } from "react-native";
import { styles } from "./style"


export default function Main() {
    const [tarefa, setTarefa] = useState("");
    const [tarefas, setTarefas] = useState([]);

    function adicionarTarefa() {

        if (tarefa.trim() === "") return;

        const novaLista = [...tarefas, tarefa];

        setTarefas(novaLista);
        setTarefa("");
    }

    return (
        <View style={styles.container}>
            <Text style={styles.titulo}>Lista de Tarefas</Text>

            <TextInput
                style={styles.input}
                placeholder="Digite uma tarefa"
                value={tarefa}
                onChangeText={setTarefa}
            />

            <Button
            title="Adicioanr"
            onPress={adicionarTarefa}
            />

            <FlatList
                data={tarefas}
                keyExtractor={(item, index) => index.toString()}
                renderItem={({item}) => (
                    <Text style={styles.tarefa}>{item}</Text>
                )}
           />
        </View>
    );
};


const { addTask } = useStorage();

async function adicionarTarefa() {
  const t = texto.trim();
  if (!t) return;

  await addTask(KEY, t);
  setTexto("");
}