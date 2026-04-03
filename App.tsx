import React, { useState } from 'react';
import {
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  Vibration,
  View,
} from 'react-native';

const App = (): React.JSX.Element => {
  const [isVibrating, setIsVibrating] = useState(false);

  const startContinuousVibration = () => {
    // Pattern: vibrate for 1000ms, pause for 500ms, repeat continuously
    const pattern = [1000, 500];
    
    // Start vibration with pattern repeating
    Vibration.vibrate(pattern, true);
    setIsVibrating(true);
  };

  const stopVibration = () => {
    Vibration.cancel();
    setIsVibrating(false);
  };

  const handleButtonPress = () => {
    if (isVibrating) {
      stopVibration();
    } else {
      startContinuousVibration();
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Vibration Controller</Text>
        
        <Text style={styles.status}>
          Status: {isVibrating ? '🔔 VIBRATING' : '🔕 STOPPED'}
        </Text>
        
        <TouchableOpacity
          style={[styles.button, isVibrating && styles.buttonActive]}
          onPress={handleButtonPress}
          activeOpacity={0.7}
        >
          <Text style={styles.buttonText}>
            {isVibrating ? '⏹️ Stop Vibration' : '▶️ Start Vibration'}
          </Text>
        </TouchableOpacity>
        
        <Text style={styles.info}>
          Press button to start continuous vibration{'\n'}
          Press again to stop
        </Text>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 30,
  },
  status: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 40,
    padding: 15,
    borderRadius: 10,
    backgroundColor: '#fff',
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  button: {
    backgroundColor: '#4CAF50',
    paddingVertical: 18,
    paddingHorizontal: 40,
    borderRadius: 12,
    marginBottom: 30,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 5,
  },
  buttonActive: {
    backgroundColor: '#ff4444',
  },
  buttonText: {
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  info: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    lineHeight: 20,
  },
});

export default App;