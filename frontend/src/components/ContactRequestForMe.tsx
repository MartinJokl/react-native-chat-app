import { colors, globalStyles } from "@/styles/global";
import { Contact } from "@/types/contact";
import { ContactRequest } from "@/types/contact-request";
import { fetchAuthenticated } from "@/utils/fetch";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useRouter } from "expo-router";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

type Props = {
  request: ContactRequest;
  deleteRequest: (id: number) => void;
}

export default function ContactRequestForMe({ request, deleteRequest }: Props) {
  const router = useRouter();

  async function acceptRequest() {
    const response = await fetchAuthenticated<Contact>(`/api/contact-requests/${request.requestId}`, "POST");
    if (response.successful) {
      router.push(`/chat/${response.data.id}`)
    }
  }

  return (
    <View style={globalStyles.container}>
      <Text style={globalStyles.subTitle}>From: {request.username}</Text>
      <Text style={[globalStyles.text, { marginHorizontal: 'auto', fontStyle: (request.requestMessage ? 'normal' : 'italic') }]}>
        {request.requestMessage || "No message"}
      </Text>
      <TouchableOpacity style={styles.acceptButton} onPress={acceptRequest}>
        <Ionicons name="checkmark-sharp" size={24} />
      </TouchableOpacity>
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
  },
  acceptButton: {
    backgroundColor: colors.success,
    borderRadius: 8,
    position: 'absolute',
    bottom: 6,
    right: 6,
    padding: 2
  }
});