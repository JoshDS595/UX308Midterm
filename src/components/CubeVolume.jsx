import { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
} from 'react-native';
import { cubeVolume } from '../cubeVolume.js';

const styles = StyleSheet.create({
  container: {
    padding: 16,
    marginVertical: 12,
    borderRadius: 8,
    backgroundColor: '#f5f5f5',
    borderLeftWidth: 4,
    borderLeftColor: '#9c27b0',
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 12,
    color: '#6a1b9a',
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    marginTop: 8,
    marginBottom: 4,
    color: '#333',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 4,
    padding: 8,
    marginBottom: 8,
    fontSize: 14,
    backgroundColor: '#fff',
  },
  result: {
    marginTop: 12,
    padding: 10,
    backgroundColor: '#f3e5f5',
    borderRadius: 4,
    borderLeftWidth: 3,
    borderLeftColor: '#9c27b0',
  },
  resultText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#6a1b9a',
  },
});

export function CubeVolume() {
  const [height, setHeight] = useState('1');

  const toNumber = (s) => {
    const n = Number(s);
    return Number.isNaN(n) ? 0 : n;
  };

  const vol = cubeVolume(toNumber(height));

  return (
    <View style={styles.container}>
      <Text style={styles.title}>📦 Cube Volume Calculator</Text>

      <Text style={styles.label}>Height (m):</Text>
      <TextInput style={styles.input} value={height} onChangeText={setHeight} keyboardType="numeric" placeholder="1" />

      <View style={styles.result}>
        <Text style={styles.resultText}>Volume: {vol.toFixed(6)} m³</Text>
      </View>
    </View>
  );
}

export default CubeVolume;
