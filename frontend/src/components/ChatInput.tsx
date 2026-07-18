import { ContactContext } from "@/contexts/ContactContext";
import { colors, globalStyles } from "@/styles/global";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useContext, useState } from "react";
import { KeyboardAvoidingView, Platform, StyleSheet, TextInput, TouchableOpacity, View } from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";

type Props = {
  sendMessage: (content: string) => void;
}

export default function ChatInput({ sendMessage }: Props) {
  const contact = useContext(ContactContext);
  const blocked = (contact?.myInfo.blocked || contact?.otherUser.blocked) ?? true;
  
  const insets = useSafeAreaInsets();
  
  const [textInput, setTextInput] = useState('');
  
  function onSendMessage() {
    sendMessage(textInput);
    setTextInput('');
  }
  
  return (
    <KeyboardAvoidingView 
      style={styles.pushTop} 
      behavior="padding"
      keyboardVerticalOffset={-insets.bottom} 
    >
      <View style={[styles.inputContainer, { paddingBottom: insets.bottom + styles.inputContainer.padding }]}>

        <TextInput
          style={styles.chatInput}
          placeholderTextColor={colors.mutedText}
          onChangeText={setTextInput}
          value={textInput}
          multiline={true}
          />
        <TouchableOpacity onPress={onSendMessage} style={styles.sendButton} disabled={textInput === '' || blocked}>
          <Ionicons name="send" size={36} color={colors.bgDark} />
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  )
}

const styles = StyleSheet.create({
  pushTop: {
    marginTop: 'auto',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.bg,
    padding: 12,
    gap: 12,
  },
  sendButton: {
    backgroundColor: colors.primary,
    height: 50,
    width: 50,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center'
  },
  chatInput: {
    ...globalStyles.input,
    marginBottom: 0,
    height: '100%',
    flex: 1,
  }
});