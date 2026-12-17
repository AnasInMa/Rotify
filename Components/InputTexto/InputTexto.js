import { View, StyleSheet, TextInput, Text } from 'react-native';

export default function InputTexto({texto, placeHolder, ocultarTexto}) {
  return (
    <View style={estilos.vista}>
      <Text style={estilos.texto}>{texto + ": "}</Text>
      <TextInput placeholder={"Introduzca " + placeHolder} style={estilos.inputTexto} secureTextEntry={ocultarTexto}>
      </TextInput>
    </View>
  );
}

const estilos = StyleSheet.create({
  vista: {
    marginTop: 10,
    flexDirection: 'row',
  },
  inputTexto: {
    minWidth: 150,
    width: 210,
    minHeight: 40,
    padding: 10,
    color: "#B7410E",
    fontSize: 18,
    backgroundColor: '#ffdd9d',
    borderWidth: 1,
    borderRadius: 5,
    borderColor: "black",
  },
  texto: {
    color: "#993809",
    fontSize: 20,
    alignSelf: "center",
  },
});
