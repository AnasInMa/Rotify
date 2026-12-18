import { View, StyleSheet, TextInput, Text } from 'react-native';

export default function InputTexto({texto, placeHolder, esquema, ocultarTexto}) {
  return (
    <View style={estilos.vista}>
      <Text style={[estilos.texto, (esquema == "claro"? estilos.textoClaro : estilos.textoOscuro)]}>{texto + ": "}</Text>
      <TextInput placeholder={"Introduzca " + placeHolder} style={[estilos.inputTexto, (esquema == "claro"? estilos.inputTextoClaro : estilos.inputTextoOscuro)]} secureTextEntry={ocultarTexto}>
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
    fontSize: 18,
    borderWidth: 1,
    borderWidth: 1,
    borderRadius: 5,
  },
  inputTextoClaro: {
    color: "#B7410E",
    borderColor: "#B23B14",
    backgroundColor: '#F4F1EA',
  },
  inputTextoOscuro: {
    color: "#B7410E",
    borderColor: "#B23B14",
    backgroundColor: '#F4F1EA',
  },
  texto: {
    fontSize: 20,
    alignSelf: "center",
  },
  textoClaro: {
    color: "#993809",
  },
  textoOscuro: {
    color: "#993809",
  },
});
