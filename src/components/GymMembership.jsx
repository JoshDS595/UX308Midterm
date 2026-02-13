import { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
} from 'react-native';
import { gymMembershipTotal } from '../gymMembership.js';

const styles = StyleSheet.create({
  container: {
    padding: 16,
    marginVertical: 12,
    borderRadius: 8,
    backgroundColor: '#f5f5f5',
    borderLeftWidth: 4,
    borderLeftColor: '#4caf50',
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 12,
    color: '#2e7d32',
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
    backgroundColor: '#e8f5e9',
    borderRadius: 4,
    borderLeftWidth: 3,
    borderLeftColor: '#4caf50',
  },
  resultText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2e7d32',
  },
});

export function GymMembership() {
  const [cost, setCost] = useState('100');
  const [friends, setFriends] = useState('0');

  const toNumber = (s) => {
    const n = Number(s);
    return Number.isNaN(n) ? 0 : n;
  };

  const friendCount = Math.max(0, Math.floor(toNumber(friends)));
  const total = gymMembershipTotal(toNumber(cost), friendCount);

  const baseCost = toNumber(cost);
  const discountPercent = baseCost > 0 ? Math.round(((baseCost - total) / baseCost) * 100 * 100) / 100 : 0;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>💪 Gym Membership Calculator</Text>

      <Text style={styles.label}>Base cost ($):</Text>
      <TextInput style={styles.input} value={cost} onChangeText={setCost} keyboardType="numeric" placeholder="100" />

      <Text style={styles.label}>Friends signed up:</Text>
      <TextInput style={styles.input} value={friends} onChangeText={setFriends} keyboardType="numeric" placeholder="0" />

      <View style={styles.result}>
        <Text style={styles.resultText}>Discount: {discountPercent}%</Text>
        <Text style={styles.resultText}>Total: ${total.toFixed(2)}</Text>
      </View>
    </View>
  );
}

export default GymMembership;
