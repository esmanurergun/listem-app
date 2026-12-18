import { View, Text } from "react-native";
import { useLocalSearchParams } from "expo-router";

export default function Detay() {
  const { id } = useLocalSearchParams();
  return (
    <View style={{ flex: 1, padding: 20 }}>
      <Text>Kayıt: {id}</Text>
    </View>
  );
}