import { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
} from 'react-native';
import { earthquakeDamage } from '../earthquakeScale.js';

const styles = StyleSheet.create({
  container: {
    padding: 16,
    marginVertical: 12,
    borderRadius: 8,
    backgroundColor: '#f5f5f5',
    borderLeftWidth: 4,
    borderLeftColor: '#f44336',
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 12,
    color: '#c62828',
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
    backgroundColor: '#ffebee',
    borderRadius: 4,
    borderLeftWidth: 3,
    borderLeftColor: '#f44336',
  },
  resultText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#c62828',
  },
});

export function EarthquakeScale() {
  const [intensity, setIntensity] = useState('5');

  const toNumber = (s) => {
    const n = Number(s);
    return Number.isNaN(n) ? 0 : n;
  };

  const damage = earthquakeDamage(toNumber(intensity));

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🏚️ Earthquake Damage Calculator</Text>

      <Text style={styles.label}>Richter Scale Intensity:</Text>
      <TextInput style={styles.input} value={intensity} onChangeText={setIntensity} keyboardType="numeric" placeholder="5" />

      <View style={styles.result}>
        <Text style={styles.resultText}>Damage Assessment:</Text>
        <Text style={styles.resultText}>{damage}</Text>
      </View>
    </View>
  );
}

export default EarthquakeScale;
