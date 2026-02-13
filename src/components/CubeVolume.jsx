import { useState } from 'react';
import {
  View,
  Text,
  TextInput,
} from 'react-native';
import { cubeVolume } from '../cubeVolume.js';

export function CubeVolume() {
  const [height, setHeight] = useState('1');

  const toNumber = (s) => {
    const n = Number(s);
    return Number.isNaN(n) ? 0 : n;
  };

  const vol = cubeVolume(toNumber(height));

  return (
    <View>
      <Text>Cube Volume Calculator</Text>

      <Text>Height (m):</Text>
      <TextInput value={height} onChangeText={setHeight} keyboardType="numeric" />

      <Text>Volume: {vol.toFixed(6)} m³</Text>
    </View>
  );
}

export default CubeVolume;
