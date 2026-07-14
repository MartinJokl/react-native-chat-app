import { useFeedbackText } from "@/hooks/useFeedbackText";
import { colors, globalStyles } from "@/styles/global";
import { MessageResponse } from "@/types/message-response";
import { fetchAuthenticated } from "@/utils/fetch";
import { useRouter } from "expo-router";
import { useState } from "react";
import { Text, TextInput, TouchableOpacity, View } from "react-native";


export default function AddContact() {
  const router = useRouter();

  const [username, setUsername] = useState('');
  const [message, setMessage] = useState('');

  const [feedbackText, showFeedbackText] = useFeedbackText();

  async function sendRequest() {
    const response = await fetchAuthenticated<MessageResponse>("/api/contact-requests", "POST", {
      recieverUsername: username,
      message
    });
    if (!response.successful) {
      showFeedbackText(response.data.message);
      return;
    }
    router.replace("/contact-requests");
  }

  return (
    <View style={globalStyles.formContainer}>
      <Text style={globalStyles.text}>Username:</Text>
      <TextInput
        style={globalStyles.input}
        placeholderTextColor={colors.mutedText}
        onChangeText={setUsername}
        value={username}
        textContentType="username"
      />

      <Text style={globalStyles.text}>Message:</Text>
      <TextInput
        style={globalStyles.input}
        placeholderTextColor={colors.mutedText}
        placeholder="(Optional message with the request)"
        onChangeText={setMessage}
        value={message}
        multiline={true}
      />

      <TouchableOpacity style={globalStyles.primaryButton} onPress={sendRequest}>
        <Text style={globalStyles.buttonText}>Send request</Text>
      </TouchableOpacity>
      <Text style={[globalStyles.feedbackText, { color: feedbackText.color }]}>{feedbackText.text}</Text>
    </View>
  )
}