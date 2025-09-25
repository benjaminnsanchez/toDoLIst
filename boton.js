import { StatusBar } from 'expo-status-bar';
import { StyleSheet,Pressable,Text, View } from 'react-native';

export default function Boton({tipo,onPress}) {
  return (
    <View >
        <Pressable onPress={onPress}>
        <Text>{tipo}</Text>
      </Pressable>
    </View>
  );
}

