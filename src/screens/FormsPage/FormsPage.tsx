import React from 'react';
import { View } from 'react-native';
import { Forms } from '../../components/Forms/Forms';
import { styles } from './styles';

export function FormsPage() {
  return (
    <View style={styles.container}>
      <Forms/>
    </View>
  );
}