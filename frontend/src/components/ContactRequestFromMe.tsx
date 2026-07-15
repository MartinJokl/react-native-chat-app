import { colors, globalStyles } from "@/styles/global";
import { ContactRequest } from "@/types/contact-request";
import Ionicons from "@expo/vector-icons/Ionicons";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

type Props = {
  request: ContactRequest;
  deleteRequest: (id: number) => void;
}

export default function ContactRequestFromMe({ request, deleteRequest }: Props) {
  return (
    <View style={globalStyles.container}>
      <Text style={globalStyles.subTitle}>For: {request.username}</Text>
      <Text style={[globalStyles.text, { marginHorizontal: 'auto', fontStyle: (request.requestMessage ? 'normal' : 'italic')}]}>
        {request.requestMessage || "No message"}
      </Text>
      <TouchableOpacity style={styles.deleteButton} onPress={() => deleteRequest(request.requestId)}>
        <Ionicons name="close" size={24} />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  deleteButton: {
    backgroundColor: colors.error,
    borderRadius: 8,
    position: 'absolute',
    top: 6,
    right: 6,
    padding: 2
  }
});