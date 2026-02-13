import { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Button,
} from 'react-native';
import { coins } from '../coincounter.js';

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
    <View>
      <Text>Coin Counter</Text>

      <Text>Nickels:</Text>
      <TextInput value={nickels} onChangeText={setNickels} keyboardType="numeric" />

      <Text>Dimes:</Text>
      <TextInput value={dimes} onChangeText={setDimes} keyboardType="numeric" />

      <Text>Quarters:</Text>
      <TextInput value={quarters} onChangeText={setQuarters} keyboardType="numeric" />

      <Text>Loonies:</Text>
      <TextInput value={loonies} onChangeText={setLoonies} keyboardType="numeric" />

      <Text>Toonies:</Text>
      <TextInput value={toonies} onChangeText={setToonies} keyboardType="numeric" />

      <Text>Total: ${total.toFixed(2)}</Text>
    </View>
  );
}

export default CoinCounter;
