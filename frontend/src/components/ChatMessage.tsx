import { colors } from "@/styles/global";
import { StyleSheet, Text, View } from "react-native";


type Props = {
  myMessage: boolean;
  children: string;
  sent: boolean;
}

export default function ChatMessage({ myMessage, children, sent }: Props) {


  return (
    <View style={myMessage ? styles.myMessageContainer : styles.otherMessageContainer}>
      <Text style={myMessage ? styles.myMessageText : styles.otherMessageText}>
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