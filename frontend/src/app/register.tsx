import { useFeedbackText } from "@/hooks/useFeedbackText";
import { colors, globalStyles } from "@/styles/global";
import { authClient } from "@/utils/auth-client";
import { validateAll } from "@/utils/validate";
import { Link, Redirect } from "expo-router";
import { useState } from "react";
import { Text, TextInput, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { onAppLoad as notificationsOnAppLoad } from "@/utils/notifications";

export default function RegisterPage() {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [displayname, setDisplayname] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const [feedbackText, showFeedbackText] = useFeedbackText();

  const { data: session } = authClient.useSession();
  if (session !== null) {
    return <Redirect href="/" />;
  } 

  async function register() {
    const validationMsg = validateAll(username, email, displayname, password, confirmPassword);
    if (validationMsg) {
      showFeedbackText(validationMsg);
      return;
    }

    const { error } = await authClient.signUp.email({
      email,
      name: displayname,
      password,
      username
    })
    if (error) {
      showFeedbackText(error.message ?? "Login failed");
      return;
    }
    await notificationsOnAppLoad();
  }

  return (
    <SafeAreaView>
      <Text style={globalStyles.title}>Register</Text>

      <View style={globalStyles.formContainer}>

        <Text style={globalStyles.text}>Username:</Text>
        <TextInput 
          style={globalStyles.input}
          placeholderTextColor={colors.mutedText}
          onChangeText={setUsername}
          value={username}
          textContentType="username"
        />

        <Text style={globalStyles.text}>E-mail:</Text>
        <TextInput 
          style={globalStyles.input}
          placeholderTextColor={colors.mutedText}
          onChangeText={setEmail}
          value={email}
          textContentType="emailAddress"
          keyboardType="email-address"
        />

        <Text style={globalStyles.text}>Display name:</Text>
        <TextInput 
          style={globalStyles.input}
          placeholderTextColor={colors.mutedText}
          onChangeText={setDisplayname}
          value={displayname}
          textContentType="name"
        />

        <Text style={globalStyles.text}>Password:</Text>
        <TextInput 
          style={globalStyles.input}
          placeholderTextColor={colors.mutedText}
          onChangeText={setPassword}
          value={password}
          textContentType="password"
          secureTextEntry={true}
        />

        <Text style={globalStyles.text}>Confirm password:</Text>
        <TextInput 
          style={globalStyles.input}
          placeholderTextColor={colors.mutedText}
          onChangeText={setConfirmPassword}
          value={confirmPassword}
          textContentType="password"
          secureTextEntry={true}
        />

        <TouchableOpacity style={globalStyles.primaryButton} onPress={register}>
          <Text style={globalStyles.buttonText}>Register</Text>
        </TouchableOpacity>
        <Text style={[globalStyles.feedbackText, {color: feedbackText.color}]}>{feedbackText.text}</Text>

        <Text style={[globalStyles.text, { textAlign: 'center' }]}>
          Do you have an account? <Link style={globalStyles.link} href="/login">Login</Link>
        </Text>
      </View>
    </SafeAreaView>
  )
}