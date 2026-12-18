import { View, StyleSheet, useColorScheme } from "react-native";
import { StatusBar } from 'expo-status-bar';
import Inicio from "./Inicio";

export default function App() {
  const esquema = "dark";
  return (
    <View style={[estilos.container, (esquema == "light"? estilos.containerClaro : estilos.containerOscuro)]}>
      <Inicio esquema={esquema}></Inicio>
      <StatusBar style="auto"/>
    </View>
  )
}

const estilos = StyleSheet.create({
  container: {
    flex: 1,
  },
  containerClaro: {
    backgroundColor: "#F4F1EA"
  },
  containerOscuro: {
    backgroundColor: "#12100F"
  },
});