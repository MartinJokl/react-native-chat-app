import { useFeedbackText } from "@/hooks/useFeedbackText";
import { colors, globalStyles } from "@/styles/global";
import { authClient } from "@/utils/auth-client";
import { Link, Redirect } from "expo-router";
import { useState } from "react";
import { Text, TextInput, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { onAppLoad as notificationsOnAppLoad } from "@/utils/notifications";


export default function LoginPage() {
  const [usernameOrEmail, setUsernameOrEmail] = useState('');
  const [password, setPassword] = useState('');

  const [feedbackText, showFeedbackText] = useFeedbackText();

  const { data: session } = authClient.useSession();
  if (session !== null) {
    return <Redirect href="/" />;
  } 

  async function login() {
    let success: boolean;
    if (usernameOrEmail.includes("@"))
      success = await loginEmail();
    else 
      success = await loginUsername();

    if (success) {
      await notificationsOnAppLoad();
    }
  }

  async function loginEmail(): Promise<boolean> {
    const { error } = await authClient.signIn.email({
      email: usernameOrEmail,
      password
    });
    if (error) {
      showFeedbackText(error.message ?? "Login failed");
      return false;
    }
    return true;
  }

  async function loginUsername(): Promise<boolean> {
    const { error } = await authClient.signIn.username({
      username: usernameOrEmail,
      password
    });
    if (error) {
      showFeedbackText(error.message ?? "Login failed");
      return false;
    }
    return true;
  }

  return (
    <SafeAreaView>
      <Text style={globalStyles.title}>Login</Text>

      <View style={globalStyles.formContainer}>
        <Text style={globalStyles.text}>Username or E-mail:</Text>
        <TextInput 
          style={globalStyles.input}
          placeholderTextColor={colors.mutedText}
          onChangeText={setUsernameOrEmail}
          value={usernameOrEmail}
          textContentType="username"
          keyboardType="email-address"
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
        <TouchableOpacity style={globalStyles.primaryButton} onPress={login}>
          <Text style={globalStyles.buttonText}>Log in</Text>
        </TouchableOpacity>
        <Text style={[globalStyles.feedbackText, {color: feedbackText.color}]}>{feedbackText.text}</Text>

        <Text style={[globalStyles.text, { textAlign: 'center' }]}>
          Do you not have an account? <Link style={globalStyles.link} href="/register">Register</Link>
        </Text>
      </View>
    </SafeAreaView>
  )
}