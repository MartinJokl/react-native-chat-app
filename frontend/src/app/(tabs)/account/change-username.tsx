import { useFeedbackText } from "@/hooks/useFeedbackText";
import { colors, globalStyles } from "@/styles/global";
import { authClient } from "@/utils/auth-client";
import { validateUsername } from "@/utils/validate";
import { Link, useRouter } from "expo-router";
import { useState } from "react";
import { Text, TextInput, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";


export default function ChangeUsername() {
  const router = useRouter();

  const [username, setUsername] = useState('');

  const [feedbackText, showFeedbackText] = useFeedbackText();


  async function save() {
    const validationMsg = validateUsername(username);
    if (validationMsg) {
      showFeedbackText(validationMsg);
      return;
    }

    const error = await authClient.updateUser({
      username: username,
    });
    if (!error.data?.status) {
      showFeedbackText(error.error?.message ?? "Changing username failed");
      return;
    }
    router.replace("/(tabs)/account");
  }

  return (
    <SafeAreaView>
      <Text style={globalStyles.title}>Change username</Text>

      <View style={globalStyles.formContainer}>
        <Text style={globalStyles.text}>New username:</Text>
        <TextInput 
          style={globalStyles.input}
          placeholderTextColor={colors.mutedText}
          onChangeText={setUsername}
          value={username}
          textContentType="username"
        />

        <View style={globalStyles.horizontalWrapper}>
          <TouchableOpacity style={[globalStyles.primaryButton, globalStyles.grow]} onPress={save}>
            <Text style={globalStyles.buttonText}>Save</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[globalStyles.secondaryButton, globalStyles.grow]} onPress={router.back}>
            <Text style={globalStyles.buttonText}>Cancel</Text>
          </TouchableOpacity>

        </View>
        <Text style={[globalStyles.feedbackText, {color: feedbackText.color}]}>{feedbackText.text}</Text>
      </View>
    </SafeAreaView>
  )
}