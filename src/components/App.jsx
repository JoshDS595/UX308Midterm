import {Hello} from './Hello.jsx';
import { SnowRemoval } from './SnowRemoval.jsx';
import CoinCounter from './CoinCounter.jsx';
import FahrenheitConverter from './FahrenheitConverter.jsx';
import CubeVolume from './CubeVolume.jsx';
import GymMembership from './GymMembership.jsx';
import EarthquakeScale from './EarthquakeScale.jsx';
import {
  View,
  ScrollView,
  StyleSheet,
  Text,
} from 'react-native';

const styles = StyleSheet.create({
  appContainer: {
    flex: 1,
    backgroundColor: '#fafafa',
  },
  header: {
    backgroundColor: '#1565c0',
    padding: 20,
    borderBottomWidth: 4,
    borderBottomColor: '#0d47a1',
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
  },
  contentContainer: {
    padding: 12,
  },
});

export default function App() {
  return (
    <View style={styles.appContainer}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>📊 UX308 Calculator Suite</Text>
      </View>
      <ScrollView style={styles.contentContainer}>
      <Hello name="Rich" />
      <Hello />
      <Hello name="Biff" />
      <CoinCounter />
      <FahrenheitConverter />
      <CubeVolume />
      <GymMembership />
      <EarthquakeScale />
      <SnowRemoval cm={3} />
      </ScrollView>
    </View>
  );
}

