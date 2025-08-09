import React, { useState } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';

import { styles } from './styles';

export function HomeButton() {
    const [formsLigado, setFormsLigado] = useState(false);

    async function handleForms(){
        setFormsLigado(!formsLigado);
    }

  return (
    <View style={styles.container}>
        <TouchableOpacity onPress={handleForms}>
            <Text style={styles.button}>
                Activate Bat Signal
            </Text>
        </TouchableOpacity>
    </View>
  );
}