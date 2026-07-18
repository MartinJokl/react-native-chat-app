import { ContactContext } from "@/contexts/ContactContext";
import { colors, globalStyles } from "@/styles/global";
import { useContext } from "react";
import { StyleSheet, Text, View } from "react-native";


type Props = {
  messageSender: 'me' | 'other' | 'system';
  children: string;
  sent: boolean;
  transparent?: boolean
}

export default function ChatMessage({ messageSender, children, sent, transparent }: Props) {
  const contact = useContext(ContactContext);

  if (messageSender === 'system') {
    const bgColor = contact?.contact.backgroundColor ?? '000000';
    const colorChannels = [0, 2, 4].map((number) => parseInt(bgColor.substring(number, number + 2), 16));
    const bright = colorChannels.reduce((a, b) => Math.max(a, b)) > 160;

    return (
      <Text style={[styles.systemMessage, { color: transparent ? `#${bgColor}` : (bright ? 'black' : 'white')}]}>
        {children}
      </Text>
    )
  }

  return (
    <View style={messageSender === 'me' ? styles.myMessageContainer : styles.otherMessageContainer}>
      <Text style={messageSender === 'me' ? styles.myMessageText : styles.otherMessageText}>
        {children}
      </Text>
    </View>
  )
}


const styleBases =  StyleSheet.create({
  messageContainerBase: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    margin: 1,
    borderRadius: 12,
    maxWidth: '80%'
  },
  messageTextBase: {
    fontSize: 18
  }
});

const styles = StyleSheet.create({
  myMessageContainer: {
    ...styleBases.messageContainerBase,
    backgroundColor: colors.primary,
    marginLeft: 'auto'
  },
  otherMessageContainer: {
    ...styleBases.messageContainerBase,
    backgroundColor: colors.bgLight,
    marginRight: 'auto'
  },
  myMessageText: {
    ...styleBases.messageTextBase,
    color: colors.bgDark,
  },
  otherMessageText: {
    ...styleBases.messageTextBase,
    color: colors.text,
  },
  systemMessage: {
    ...styleBases.messageTextBase,
    textAlign: 'center',
    marginVertical: 6
  }
});