import React from 'react';
import { StyleSheet, Text, View, StatusBar } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

export default function App() {
  return (
    <LinearGradient colors={['#4c669f', '#3b5998', '#192f6a']} style={styles.container}>
      <StatusBar barStyle="light-content" />
      <View style={styles.box}>
        <Text style={styles.title}>Welcome to</Text>
        <Text style={styles.highlight}>React & Node</Text>
        <Text style={styles.subtitle}>Your journey starts here now 🚀</Text>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  box: {
    backgroundColor: 'rgba(255,255,255,0.15)',
    padding: 30,
    borderRadius: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.4,
    shadowOffset: { width: 0, height: 8 },
    shadowRadius: 10,
    elevation: 10, // Android shadow
  },
  title: {
    fontSize: 26,
    color: '#fff',
    fontWeight: '600',
    marginBottom: 8,
  },
  highlight: {
    fontSize: 38,
    color: '#ffd700',
    fontWeight: 'bold',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#eee',
    fontStyle: 'italic',
  },
});
