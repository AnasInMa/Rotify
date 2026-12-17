import { StyleSheet, Text, View } from 'react-native';
import InputTexto from './Components/InputTexto/InputTexto';
import Boton from './Components/Boton/Boton';

export default function Inicio() {
  return (
    <View style={estilos.vista}>
      <Text style={estilos.titulo}>Bienvenido a Rotify!</Text>
      <InputTexto texto={"Usuario"} placeHolder={"el usuario"} ocultarTexto={false} />
      <InputTexto texto={"Contraseña"} placeHolder={"la contraseña"} ocultarTexto={true} />
      <Boton texto={"Login"}></Boton>
    </View>
  );
}

const estilos = StyleSheet.create({
  vista: {
    flex: 1,
    alignItems: 'center',
    margin: 20,
    marginTop: 100
  },
  titulo: {
    fontSize: 40,
    fontWeight: "bold",
    color: "#993809",
  },
});
