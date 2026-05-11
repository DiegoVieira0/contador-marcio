import { useState } from 'react';
import { Image, StyleSheet, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';

import AppButton from '../../components/AppButton';
import Counter from '../../components/Counter';
import Title from '../../components/Title';

export default function App() {
  const [count, setCount] = useState(0);
  const [completed, setCompleted] = useState(false);

  const handlePress = () => {
    const nextCount = count + 1;
    setCount(nextCount);

    if (nextCount === 10) {
      setCompleted(true);
    }
  };

  const handleReset = () => {
    setCount(0);
    setCompleted(false);
  };

  return (
    <View style={styles.container}>
      {completed && (
        <Image
          source={{
            uri: 'https://i.pinimg.com/1200x/b6/9b/e3/b69be3bb3241b54b8e7f0be599ca0659.jpg',
          }}
          style={styles.image}
        />
      )}

      {completed ? (
        <AppButton title="Repetir" onPress={handleReset}/>
      ) : (
        <AppButton title="Aperte" onPress={handlePress}/>
      )}

      <Title completed={completed}/>

      <Counter value={count}/>

      <StatusBar style="auto"/>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#dfd6b8',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
  },

  image: {
    width: 260,
    height: 260,
    borderRadius: 18,
    marginBottom: 20,
  },
});