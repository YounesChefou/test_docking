import { Image } from 'expo-image';
import { View, Platform, StyleSheet, Button, Alert } from 'react-native';

import { HelloWave } from '@/components/HelloWave';
import ParallaxScrollView from '@/components/ParallaxScrollView';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';

import { useState } from 'react'

export default function GarageScreen() {
  const [IsDocked1, setDocked1] = useState(false)
  const [IsDocked2, setDocked2] = useState(false)
  const [IsDocked3, setDocked3] = useState(false)

  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#A1CEDC', dark: '#1D3D47' }}
      headerImage={
        <Image
          source={require('@/assets/images/partial-react-logo.png')}
          style={styles.reactLogo}
        />
      }>
      <ThemedView style={styles.stepContainer}>
        <ThemedText type="title">Start your engines.</ThemedText>
        <Button
          onPress={() => setDocked1(true) }
          title={IsDocked1 ? "Getter 1 Standby !" : "Getter 1 !"}
          color="#840000"
          accessibilityLabel="Getter 1"
          disabled={IsDocked1}
        />
        <Button
          onPress={() => setDocked2(true) }
          title={IsDocked2 ? "Getter 2 Standby !" : "Getter 2 !"}
          color="#000084"
          accessibilityLabel="Getter 2"
          disabled={IsDocked2}
        />

        <Button
          onPress={() => setDocked3(true) }
          title={IsDocked3 ? "Getter 3 Standby !" : "Getter 3 !"}
          color="#848400"
          accessibilityLabel="Getter 3"
          disabled={IsDocked3}
        />

      </ThemedView>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  stepContainer: {
    gap: 8,
    marginBottom: 8,
  },
  reactLogo: {
    height: 178,
    width: 290,
    bottom: 0,
    left: 0,
    position: 'absolute',
  },
});
