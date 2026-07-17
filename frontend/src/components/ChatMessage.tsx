import { colors, globalStyles } from "@/styles/global";
import { StyleSheet, Text, View } from "react-native";


type Props = {
  messageSender: 'me' | 'other' | 'system';
  children: string;
  sent: boolean;
}

export default function ChatMessage({ messageSender, children, sent }: Props) {


  if (messageSender === 'system') {
    return (
      <Text style={globalStyles.subTitle}>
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
  }
});