import { useState } from 'react';
import {
  View,
  Text,
  TextInput,
} from 'react-native';
import { fahrenheit2celcius } from '../fahrenheit2celcius.js';

export function FahrenheitConverter() {
  const [fahrenheit, setFahrenheit] = useState('32');

  const toNumber = (s) => {
    const n = Number(s);
    return Number.isNaN(n) ? 0 : n;
  };

  const celsius = fahrenheit2celcius(toNumber(fahrenheit));

  return (
    <View>
      <Text>Fahrenheit → Celsius</Text>

      <Text>Fahrenheit:</Text>
      <TextInput value={fahrenheit} onChangeText={setFahrenheit} keyboardType="numeric" />

      <Text>Celsius: {celsius.toFixed(2)}°C</Text>
    </View>
  );
}

export default FahrenheitConverter;
