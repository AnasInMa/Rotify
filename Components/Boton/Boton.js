import { View, StyleSheet, Text, Pressable } from 'react-native';

export default function Boton({texto}) {
  return (
    <View style={estilos.vista}>
      <Pressable style={estilos.boton}>
        <Text style={estilos.texto}>{texto}</Text>
      </Pressable>
    </View>
  );
}

const estilos = StyleSheet.create({
  vista: {
    marginTop: 10,
    flexDirection: 'row',
  },
  boton: {
    backgroundColor: "#B7410E",
  },
  texto: {
    padding: 5,
    borderWidth: 1,
    borderColor: "white",
    fontSize: 20,
    fontWeight: "bold",
    color: "white",
  }
});
