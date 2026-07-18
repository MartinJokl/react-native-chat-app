import { colors, globalStyles } from "@/styles/global";
import { FetchMessage, NewMessage } from "@/types/message";
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import ChatMessage from "./ChatMessage";
import { authClient } from "@/utils/auth-client";
import { useContext, useEffect, useRef, useState } from "react";
import Ionicons from "@expo/vector-icons/Ionicons";
import ContactContext from "@/contexts/ContactContext";
import { useQuery } from "@tanstack/react-query";
import { queryAuthenticated } from "@/utils/fetch";

type Props = {
  newMessages: NewMessage[];
}

export default function ChatMessages({ newMessages }: Props) {
  const { data: session } = authClient.useSession();

  const [isCloseToBottom, setIsCloseToBottom] = useState<boolean>();
  const [buttonGlow, setButtonGlow] = useState(false);

  const scrollView = useRef<ScrollView>(null);

  const contact = useContext(ContactContext);

  const { data: fetchedMessages } = useQuery({
    queryKey: ['messages', contact?.contact.id],
    queryFn: () => queryAuthenticated<FetchMessage[]>(`/api/messages/${contact!.contact.id}?limit=100`),
    enabled: !!contact,
  });

  function scrollToBottom(animated: boolean) {
    scrollView.current?.scrollToEnd({
      animated
    });
  }

  useEffect(() => {
    if (isCloseToBottom === undefined) 
      return;
    if (isCloseToBottom) {
      scrollToBottom(true);
    }
    else {
      setButtonGlow(true);
    }
  }, [newMessages]);

  useEffect(() => {
    scrollToBottom(false);
    setIsCloseToBottom(true);
  }, [fetchedMessages]);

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
    <View style={{ 
      flex: 1, 
      backgroundColor: contact?.contact.backgroundColor.padStart(7, '#') ?? colors.bgDark 
    }}>
      <ScrollView 
        showsVerticalScrollIndicator={true} 
        ref={scrollView}
        onMomentumScrollEnd={({ nativeEvent }) => checkBottomCloseness(nativeEvent)}
        onScrollEndDrag={({ nativeEvent }) => checkBottomCloseness(nativeEvent)}
      >
        {fetchedMessages.map(message => {
          let messageSender: 'other' | 'system' | 'me';
          if (message.sender === session?.user.id) messageSender = 'me';
          else if (message.sender === null) messageSender = 'system';
          else messageSender = 'other';
          return (
            <ChatMessage 
              key={message.id} 
              messageSender={messageSender} 
              sent={true}
            >
              {message.content}
            </ChatMessage>
          )
        })}
        {newMessages.map(message => {
          let messageSender: 'other' | 'system' | 'me';
          if (message.myMessage) messageSender = 'me';
          else if (message.sender === null) messageSender = 'system';
          else messageSender = 'other';
          return (
          <ChatMessage 
            key={message.myMessage ? message.tempId : message.id} 
            messageSender={messageSender} 
            sent={!message.myMessage || message.sent}
          >
            {message.content}
          </ChatMessage>
        )})}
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