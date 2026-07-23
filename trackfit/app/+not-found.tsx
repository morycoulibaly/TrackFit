import { Text, View,  StyleSheet } from 'react-native';
import { Link, Stack } from 'expo-router';

export default function Index() {
  return (
    <>
    <Stack.Screen options={{ title: 'Not Found' }} />
    <View style={styles.container}>
      <Text style={styles.text}>Home screen</Text>
      <Link href="/" style={styles.button}>
        Go to home
      </Link>
    </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#3b82d8',
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    color: '#fff',
  },
  button: {
    fontSize: 20,
    textDecorationLine: 'underline',
    borderRadius: 5,
    color: '#fff',
  },
});
