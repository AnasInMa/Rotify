import { View, StyleSheet } from "react-native";
import { StatusBar } from 'expo-status-bar';
import Inicio from "./Inicio";

export default function App() {
  return (
    <View style={estilos.container}>
      <Inicio></Inicio>
      <StatusBar style="auto" />
    </View>
  )
}

const estilos = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ffdebd"
  },
});