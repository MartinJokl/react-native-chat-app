import { useFeedbackText } from "@/hooks/useFeedbackText";
import { colors, globalStyles } from "@/styles/global";
import { authClient } from "@/utils/auth-client";
import { validatePassword, validateUsername } from "@/utils/validate";
import { Link, useRouter } from "expo-router";
import { useState } from "react";
import { Text, TextInput, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";


export default function ChangePassword() {
  const router = useRouter();

  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [newConfirmPassword, setNewConfirmPassword] = useState('');

  const [feedbackText, showFeedbackText] = useFeedbackText();


  async function save() {
    const validationMsg = validatePassword(newPassword, newConfirmPassword);
    if (validationMsg) {
      showFeedbackText(validationMsg);
      return;
    }

    const { error } = await authClient.changePassword({
      newPassword,
      currentPassword: oldPassword
    });
    if (error) {
      if (error.message === "Invalid password")
        error.message = "Wrong old password";
      showFeedbackText(error.message ?? "Changing username failed");
      return;
    }
    router.replace("/(tabs)/account");
  }

  return (
    <SafeAreaView>
      <Text style={globalStyles.title}>Change password</Text>

      <View style={globalStyles.formContainer}>
        <Text style={globalStyles.text}>Old password:</Text>
        <TextInput 
          style={globalStyles.input}
          placeholderTextColor={colors.mutedText}
          onChangeText={setOldPassword}
          value={oldPassword}
          textContentType="password"
          secureTextEntry={true}
        />
        <Text style={globalStyles.text}>New password:</Text>
        <TextInput 
          style={globalStyles.input}
          placeholderTextColor={colors.mutedText}
          onChangeText={setNewPassword}
          value={newPassword}
          textContentType="password"
          secureTextEntry={true}
        />
        <Text style={globalStyles.text}>Confirm new password:</Text>
        <TextInput
          style={globalStyles.input}
          placeholderTextColor={colors.mutedText}
          onChangeText={setNewConfirmPassword}
          value={newConfirmPassword}
          textContentType="password"
          secureTextEntry={true}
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