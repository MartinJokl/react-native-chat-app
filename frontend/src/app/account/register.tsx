import { useFeedbackText } from "@/hooks/useFeedbackText";
import { colors, globalStyles } from "@/styles/global";
import { authClient } from "@/utils/auth-client";
import { Link, useRouter } from "expo-router";
import { useState } from "react";
import { Text, TextInput, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";


export default function RegisterPage() {
  const router = useRouter();

  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [displayname, setDisplayname] = useState('');
  const [password, setPassword] = useState('');

  const [feedbackText, showFeedbackText] = useFeedbackText();

  function validateData(): boolean {
    if (username.length < 3) {
      showFeedbackText("Username is too short.");
      return false;
    }
    if (username.length > 30) {
      showFeedbackText("Username is too long.");
      return false;
    }

    if (!email.includes("@")) { // TODO: improve
      showFeedbackText("Email is invalid.");
      return false;
    }

    if (displayname.length === 0){
      showFeedbackText("Enter a display name.");
      return false;
    }

    if (password.length < 8){
      showFeedbackText("Password is too short.");
      return false;
    }
    if (password.length > 128){
      showFeedbackText("Password is too long.");
      return false;
    }

    return true;
  }

  async function login() {
    if (!validateData())
      return;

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
    router.replace("/(tabs)");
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

        <TouchableOpacity style={globalStyles.primaryButton} onPress={login}>
          <Text style={globalStyles.buttonText}>Register</Text>
        </TouchableOpacity>
        <Text style={[globalStyles.feedbackText, {color: feedbackText.color}]}>{feedbackText.text}</Text>

        <Text style={[globalStyles.text, { textAlign: 'center' }]}>
          Do you have an account? <Link style={globalStyles.link} href="/account/login">Login</Link>
        </Text>
      </View>
    </SafeAreaView>
  )
}