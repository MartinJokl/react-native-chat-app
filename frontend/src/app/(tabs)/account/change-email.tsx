import { useFeedbackText } from "@/hooks/useFeedbackText";
import { colors, globalStyles } from "@/styles/global";
import { authClient } from "@/utils/auth-client";
import { validateEmail } from "@/utils/validate";
import { useRouter } from "expo-router";
import { useState } from "react";
import { Text, TextInput, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";


export default function ChangeEmail() {
  const router = useRouter();

  const [email, setEmail] = useState('');

  const [feedbackText, showFeedbackText] = useFeedbackText();


  async function save() {
    const validationMsg = validateEmail(email);
    if (validationMsg) {
      showFeedbackText(validationMsg);
      return;
    }

    const error = await authClient.changeEmail({
      newEmail: email
    });
    if (!error.data?.status) {
      showFeedbackText(error.error?.message ?? "Changing E-mail failed");
      return;
    }
    router.replace("/(tabs)/account");
  }

  return (
    <SafeAreaView>
      <Text style={globalStyles.title}>Change E-mail</Text>

      <View style={globalStyles.formContainer}>
        <Text style={globalStyles.text}>New E-mail:</Text>
        <TextInput 
          style={globalStyles.input}
          placeholderTextColor={colors.mutedText}
          onChangeText={setEmail}
          value={email}
          textContentType="emailAddress"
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