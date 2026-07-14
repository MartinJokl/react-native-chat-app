import { useFeedbackText } from "@/hooks/useFeedbackText";
import { colors, globalStyles } from "@/styles/global";
import { authClient } from "@/utils/auth-client";
import { validateDisplayname, validateUsername } from "@/utils/validate";
import { Link, useRouter } from "expo-router";
import { useState } from "react";
import { Text, TextInput, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";


export default function ChangeDisplayname() {
  const router = useRouter();

  const [displayname, setDisplayname] = useState('');

  const [feedbackText, showFeedbackText] = useFeedbackText();


  async function save() {
    const validationMsg = validateDisplayname(displayname);
    if (validationMsg) {
      showFeedbackText(validationMsg);
      return;
    }

    const error = await authClient.updateUser({
      name: displayname
    });
    if (!error.data?.status) {
      showFeedbackText(error.error?.message ?? "Changing display name failed");
      return;
    }
    router.replace("/(tabs)/account");
  }

  return (
    <SafeAreaView>
      <Text style={globalStyles.title}>Change display name</Text>

      <View style={globalStyles.formContainer}>
        <Text style={globalStyles.text}>new display name:</Text>
        <TextInput
          style={globalStyles.input}
          placeholderTextColor={colors.mutedText}
          onChangeText={setDisplayname}
          value={displayname}
          textContentType="name"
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