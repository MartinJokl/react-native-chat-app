import { ContactContext } from "@/contexts/ContactContext";
import { colors, globalStyles } from "@/styles/global";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useContext, useState } from "react";
import { KeyboardAvoidingView, Text, StyleSheet, TextInput, TouchableOpacity, View } from "react-native";
import Animated, { Easing, useSharedValue, withTiming } from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";

type Props = {
  sendMessage: (content: string) => boolean;
}

export default function ChatInput({ sendMessage }: Props) {
  const contact = useContext(ContactContext);
  const blockedByMe = contact?.myInfo.blocked ?? true;
  const blockedByOther = contact?.otherUser.blocked ?? true;
  
  const insets = useSafeAreaInsets();
  
  const [textInput, setTextInput] = useState('');
  
  const [popupText, setPopupText] = useState('');
  const popupOpacity = useSharedValue(0);

  function showPopup(text: string) {
    setPopupText(text);
    const options = {
      duration: 150,
      easing: Easing.inOut(Easing.quad)
    }
    popupOpacity.value = withTiming(1, options);
    setTimeout(() => {
      popupOpacity.value = withTiming(0, options);
    }, 2000);
  }

  
  function onSendMessage() {
    if (blockedByMe || blockedByOther) {
      showPopup(blockedByMe ? 'You blocked this chat.' : `${contact?.otherUser.displayname} blocked this chat.`);
    }
    else if (sendMessage(textInput)) {
      setTextInput('');
    }
    else {
      showPopup('No internet connection');
    }
  }
  
  return (
    <>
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
          <TouchableOpacity onPress={onSendMessage} style={styles.sendButton} disabled={textInput === ''}>
            <Ionicons name="send" size={36} color={colors.bgDark} />
          </TouchableOpacity>
        </View>
        <Animated.View style={[styles.noInternetContainer, { opacity: popupOpacity }]}>
          <Text style={styles.noInternetText}>{popupText}</Text>
        </Animated.View>
      </KeyboardAvoidingView>
    </>
  )
}

const styles = StyleSheet.create({
  noInternetContainer: {
    position: 'absolute',
    top: -50,
    left: 0,
    right: 0,
    alignItems: 'center'
  },
  noInternetText: {
    textAlign: 'center',
    color: colors.text,
    backgroundColor: colors.bg,
    fontSize: 18,
    padding: 8,
    borderRadius: 8
  },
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