import { useState } from "react";
import { SafeAreaView, View, Text, TextInput, Pressable, FlatList, StyleSheet } from "react-native";

export default function App() {
  const [text, setText] = useState("");
  const [tareas, setTareas] = useState([]);

  const agregarTarea = () => {
    if (text.trim() === "") return;
    setTareas([...tareas, { texto: text, hecho: false }]);
    setText("");
  };

  const toggleTarea = (index) => {
    setTareas(
      tareas.map((t, i) =>
        i === index ? { ...t, hecho: !t.hecho } : t
      )
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.titulo}>Lista de Tareas</Text>

      <TextInput
        style={styles.input}
        placeholder="Escribí una tarea..."
        placeholderTextColor="#aaa"
        value={text}
        onChangeText={setText}
      />

      <Pressable style={styles.boton} onPress={agregarTarea}>
        <Text style={styles.botonTexto}>Agregar</Text>
      </Pressable>

      <FlatList
        data={tareas}
        keyExtractor={(_, i) => i.toString()}
        renderItem={({ item, index }) => (
          <Text
            onPress={() => toggleTarea(index)}
            style={item.hecho ? styles.tachado : styles.tarea}
          >
            {item.texto}
          </Text>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f0f6ff", padding: 20 },
  titulo: { fontSize: 28, fontWeight: "bold", color: "#003366", textAlign: "center",marginTop: 40  },
  input: { borderWidth: 1, borderColor: "#0055aa", backgroundColor: "white", padding: 10, marginBottom: 10, borderRadius: 10, fontSize: 18, color: "#003366" },
  boton: { backgroundColor: "#0055aa", padding: 12, borderRadius: 10, marginBottom: 20 },
  botonTexto: { textAlign: "center", color: "white", fontWeight: "bold", fontSize: 18 },
  tarea: { fontSize: 20, textAlign: "center", marginVertical: 5, color: "#003366" },
  tachado: { fontSize: 20, textAlign: "center", marginVertical: 5, textDecorationLine: "line-through", color: "#000000ff" },
});
