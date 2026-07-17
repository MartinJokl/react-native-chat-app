import { colors, globalStyles } from "@/styles/global";
import { FetchMessage, NewMessage } from "@/types/message";
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import ChatMessage from "./ChatMessage";
import { authClient } from "@/utils/auth-client";
import { useEffect, useRef, useState } from "react";
import Ionicons from "@expo/vector-icons/Ionicons";

type Props = {
  fetchedMessages: FetchMessage[] | undefined;
  newMessages: NewMessage[];
}

export default function ChatMessages({ fetchedMessages, newMessages }: Props) {
  const { data: session } = authClient.useSession();

  const [isCloseToBottom, setIsCloseToBottom] = useState(true);
  const [buttonGlow, setButtonGlow] = useState(false);

  const scrollView = useRef<ScrollView>(null);

  function scrollToBottom(animated: boolean) {
    scrollView.current?.scrollToEnd({
      animated: true
    });
  }

  useEffect(() => {
    if (!isCloseToBottom) return;
    scrollToBottom(true);
  }, [newMessages]);

  useEffect(() => {
    scrollToBottom(false);
  }, []);

  useEffect(() => {
    if (!isCloseToBottom) {
      setButtonGlow(true);
    }
  }, [newMessages]);


  function checkBottomCloseness({ layoutMeasurement, contentOffset, contentSize }: any) {
    const paddingToBottom = 200;
    const close = layoutMeasurement.height + contentOffset.y >= contentSize.height - paddingToBottom;
    if (close !== isCloseToBottom) {
      setIsCloseToBottom(close);
      if (close) {
        setButtonGlow(false);
      }
    }
  }


  if (fetchedMessages === undefined) {
    return (
      <Text style={globalStyles.subTitle}>Loading...</Text>
    )
  }
  return (
    <View style={{ flex: 1}}>
    <ScrollView 
      showsVerticalScrollIndicator={true} 
      ref={scrollView}
      onScroll={({ nativeEvent }) => checkBottomCloseness(nativeEvent)}
    >
      {fetchedMessages.map(message => (
        <ChatMessage 
          key={message.id} 
          myMessage={message.sender === session?.user.id} 
          sent={true}
        >
          {message.content}
        </ChatMessage>
        
      ))}
      {newMessages.map(message => (
        <ChatMessage 
          key={message.myMessage ? message.tempId : message.id} 
          myMessage={message.myMessage} 
          sent={!message.myMessage || message.sent}
        >
          {message.content}
        </ChatMessage>
      ))}
    </ScrollView>
    {isCloseToBottom || (
      <TouchableOpacity 
        style={[styles.scrollToBottomButton, buttonGlow && { backgroundColor: colors.success }]} 
        onPress={() => scrollToBottom(true)}
      >
        <Ionicons name="arrow-down" size={20} color={colors.bgDark} />
      </TouchableOpacity>
    )}
    </View>
  )
}

const styles = StyleSheet.create({
  scrollToBottomButton: {
    backgroundColor: colors.border,
    padding: 2,
    width: 'auto',
    alignSelf: 'center',
    position: 'absolute',
    bottom: 6,
    borderRadius: 100
  }
});