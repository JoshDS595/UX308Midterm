import { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
} from 'react-native';
import { fahrenheit2celcius } from '../fahrenheit2celcius.js';

const styles = StyleSheet.create({
  container: {
    padding: 16,
    marginVertical: 12,
    borderRadius: 8,
    backgroundColor: '#f5f5f5',
    borderLeftWidth: 4,
    borderLeftColor: '#ff6f00',
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 12,
    color: '#e65100',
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
    backgroundColor: '#ffe0b2',
    borderRadius: 4,
    borderLeftWidth: 3,
    borderLeftColor: '#ff6f00',
  },
  resultText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#e65100',
  },
});

export function FahrenheitConverter() {
  const [fahrenheit, setFahrenheit] = useState('32');

  const toNumber = (s) => {
    const n = Number(s);
    return Number.isNaN(n) ? 0 : n;
  };

  const celsius = fahrenheit2celcius(toNumber(fahrenheit));

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🌡️ Temperature Converter</Text>

      <Text style={styles.label}>Fahrenheit:</Text>
      <TextInput style={styles.input} value={fahrenheit} onChangeText={setFahrenheit} keyboardType="numeric" placeholder="32" />

      <View style={styles.result}>
        <Text style={styles.resultText}>Celsius: {celsius.toFixed(2)}°C</Text>
      </View>
    </View>
  );
}

export default FahrenheitConverter;
