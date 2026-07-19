import { ContactContext } from "@/contexts/ContactContext";
import { colors } from "@/styles/global";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useContext, useEffect, useRef } from "react";
import { StyleSheet, Text, View } from "react-native";
import Animated, { Easing, useSharedValue, withSpring, withTiming } from "react-native-reanimated";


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

  const rightDistance = useSharedValue(34);
  const mounted = useRef(false);

  useEffect(() => {
    if (!mounted.current) {
      if (sent) {
        rightDistance.value = 0;
      }
      mounted.current = true;
    }
    else {
      rightDistance.value = withTiming(0, {
        duration: 100,
        easing: Easing.inOut(Easing.quad)
      })
    }
  }, [sent])

  return (
    <View style={styles.everythingContainer}>
      <Animated.View 
        style={[
          messageSender === 'me' ? styles.myMessageContainer : styles.otherMessageContainer, 
          { marginRight: rightDistance }
        ]}
      >
        <Text style={messageSender === 'me' ? styles.myMessageText : styles.otherMessageText}>
          {children}
        </Text>
      </Animated.View>
      {!sent && <Ionicons name="send" color={colors.bgDark} size={20} style={{ position: 'absolute', right: 8 }} />}
    </View>
  )
}


const styleBases =  StyleSheet.create({
  messageContainerBase: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    margin: 1,
    borderRadius: 12,
    maxWidth: '80%',
  },
  messageTextBase: {
    fontSize: 18,
  }
});

const styles = StyleSheet.create({
  everythingContainer: {
    flexDirection: 'row', 
    alignItems: 'center', 
    gap: 8 
  },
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