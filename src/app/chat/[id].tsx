import { globalStyles } from "@/styles/global";
import { useLocalSearchParams } from "expo-router";
import { Text } from "react-native";


export default function Chat() {
  const { id } = useLocalSearchParams();

  return (
    <Text style={globalStyles.text}>{id}</Text>
  )
}