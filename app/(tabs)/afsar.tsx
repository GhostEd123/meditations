import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function AfsarScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Profile Screen (Afsar)</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F5F5F5',
  },
  text: {
    color: '#3F414E',
    fontSize: 24,
    fontWeight: 'bold',
  },
});
