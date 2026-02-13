import {Hello} from './Hello.jsx';
import { SnowRemoval } from './SnowRemoval.jsx';
import CoinCounter from './CoinCounter.jsx';
import FahrenheitConverter from './FahrenheitConverter.jsx';
import CubeVolume from './CubeVolume.jsx';
import {
  View,
} from 'react-native';

export default function App() {
  return (
    <View>
      <Hello name="Rich" />
      <Hello />
      <Hello name="Biff" />
      <CoinCounter />
      <FahrenheitConverter />
      <CubeVolume />
      <SnowRemoval cm={3} />
    </View>
  );
}

