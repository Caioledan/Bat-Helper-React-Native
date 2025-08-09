import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import Home from "./src/screens/Home/Home";
import { FormsPage } from "./src/screens/FormsPage/FormsPage";
import { useState } from "react";

export default function App() {
    const [formsLigado, setFormsLigado] = useState(false);
  
    async function handleForms(){
        setFormsLigado(!formsLigado);
    }

  return (
    <View style={styles.container}>
      {formsLigado ? (<FormsPage/>) : (<Home/> )}
      <TouchableOpacity onPress={handleForms} style={{display: formsLigado ? "none" : "flex"}}>
        <Text style={styles.button}>
            Activate Bat Signal
         </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingBottom: 100,
  },
    button: {
    backgroundColor: "#585858",
    color: "white",
    padding: 10,
    borderRadius: 8,
    fontSize: 20,
    fontWeight: "bold",
  },
})