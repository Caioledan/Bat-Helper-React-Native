import React from 'react';
import { Alert, Image, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { styles } from './styles';
import batLogo from "../../assets/images/The-Batman-Logo-PNG-Picture.png"

export function Forms() {
  return (
    <View style={styles.container}>
      <View style={styles.logo}>
        <Image source={batLogo} style={{width: 150, height: 150, marginTop: 10, marginLeft: 20,}}/>
      </View>

      <View style={styles.forms}>
        <View style={styles.inputGroup}>
          <Text style={styles.text}>Your Name:</Text>
          <TextInput placeholder='Type your name' style={styles.input}/>
        </View>
        <View style={styles.inputGroup}>
          <Text style={styles.text}>Your Phone:</Text>
          <TextInput placeholder='Type your phone number' keyboardType='number-pad' style={styles.input}/>
        </View>
        <View style={styles.inputGroup}>
          <Text style={styles.text}>Your Addres:</Text>
          <TextInput placeholder='Type your addres' style={[styles.input, { height: 100, textAlignVertical: "top"}]}/>
        </View >
        <View style={styles.inputGroup}>
          <Text style={styles.text}>Description:</Text>
          <TextInput placeholder='Type your description' style={[styles.input, { height: 200, textAlignVertical: "top"}]}/>
        </View>
        <TouchableOpacity onPress={() => {Alert.alert("Pedido enviado!")}}>
          <Text style={styles.button}>Send</Text>
        </TouchableOpacity>
      </View>



    </View>
  );
}