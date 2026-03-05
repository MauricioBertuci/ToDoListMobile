import AsyncStorage from "@react-native-async-storage/async-storage";

const toTasks = (data) => {
  // migração: se vier string[], vira Task[]
  if (Array.isArray(data) && data.every((x) => typeof x === "string")) {
    return data.map((text, idx) => ({ id: `${Date.now()}-${idx}`, text, done: false }));
  }
  // já é Task[]
  if (Array.isArray(data)) return data;
  return [];
};

export const useStorage = () => {
  const getItem = async (key) => {
    try {
      const raw = await AsyncStorage.getItem(key);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return toTasks(parsed);
    } catch (error) {
      console.log("Erro ao buscar", error);
      return [];
    }
  };

  const setAll = async (key, value) => {
    try {
      await AsyncStorage.setItem(key, JSON.stringify(value));
      return value;
    } catch (error) {
      console.log("Erro ao salvar lista", error);
      return [];
    }
  };

  const addTask = async (key, text) => {
    const lista = await getItem(key);
    const task = { id: `${Date.now()}`, text, done: false };
    const novaLista = [...lista, task];
    await AsyncStorage.setItem(key, JSON.stringify(novaLista));
    return novaLista;
  };

  return { getItem, setAll, addTask };
};