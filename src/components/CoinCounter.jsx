import { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
} from 'react-native';
import { coins } from '../coincounter.js';

const styles = StyleSheet.create({
  container: {
    padding: 16,
    marginVertical: 12,
    borderRadius: 8,
    backgroundColor: '#f5f5f5',
    borderLeftWidth: 4,
    borderLeftColor: '#2196F3',
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 12,
    color: '#1565c0',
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
    backgroundColor: '#e3f2fd',
    borderRadius: 4,
    borderLeftWidth: 3,
    borderLeftColor: '#2196F3',
  },
  resultText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1565c0',
  },
});

export function CoinCounter() {
  const [nickels, setNickels] = useState('0');
  const [dimes, setDimes] = useState('0');
  const [quarters, setQuarters] = useState('0');
  const [loonies, setLoonies] = useState('0');
  const [toonies, setToonies] = useState('0');

  const toNumber = (s) => {
    const n = Number(s);
    return Number.isNaN(n) ? 0 : n;
  };

  const total = coins(
    toNumber(nickels),
    toNumber(dimes),
    toNumber(quarters),
    toNumber(loonies),
    toNumber(toonies)
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>💰 Coin Counter</Text>

      <Text style={styles.label}>Nickels ($0.05):</Text>
      <TextInput style={styles.input} value={nickels} onChangeText={setNickels} keyboardType="numeric" placeholder="0" />

      <Text style={styles.label}>Dimes ($0.10):</Text>
      <TextInput style={styles.input} value={dimes} onChangeText={setDimes} keyboardType="numeric" placeholder="0" />

      <Text style={styles.label}>Quarters ($0.25):</Text>
      <TextInput style={styles.input} value={quarters} onChangeText={setQuarters} keyboardType="numeric" placeholder="0" />

      <Text style={styles.label}>Loonies ($1.00):</Text>
      <TextInput style={styles.input} value={loonies} onChangeText={setLoonies} keyboardType="numeric" placeholder="0" />

      <Text style={styles.label}>Toonies ($2.00):</Text>
      <TextInput style={styles.input} value={toonies} onChangeText={setToonies} keyboardType="numeric" placeholder="0" />

      <View style={styles.result}>
        <Text style={styles.resultText}>Total: ${total.toFixed(2)}</Text>
      </View>
    </View>
  );
}

export default CoinCounter;
