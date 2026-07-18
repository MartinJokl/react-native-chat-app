import { colors, globalStyles } from "@/styles/global";
import { FetchMessage, FetchMessageResponse, NewMessage } from "@/types/message";
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import ChatMessage from "./ChatMessage";
import { authClient } from "@/utils/auth-client";
import { useContext, useEffect, useRef, useState } from "react";
import Ionicons from "@expo/vector-icons/Ionicons";
import ContactContext from "@/contexts/ContactContext";
import { useInfiniteQuery, useQuery, useQueryClient } from "@tanstack/react-query";
import { queryAuthenticated } from "@/utils/fetch";

type Props = {
  newMessages: NewMessage[];
}

export default function ChatMessages({ newMessages }: Props) {
  const { data: session } = authClient.useSession();
  const queryClient = useQueryClient();

  const [isCloseToBottom, setIsCloseToBottom] = useState<boolean>();
  const [buttonGlow, setButtonGlow] = useState(false);

  const scrollView = useRef<ScrollView>(null);
  const lastView = useRef<View>(null);

  const contact = useContext(ContactContext);

  const { data, hasNextPage, isFetchingNextPage, fetchNextPage, isPending } = useInfiniteQuery({
    queryKey: ['messages', contact?.contact.id],
    queryFn: ({ pageParam }) => 
      queryAuthenticated<FetchMessageResponse>(`/api/messages/${contact!.contact.id}?limit=${30}&page=${pageParam}`),
    enabled: !!contact,
    initialPageParam: 1,
    getNextPageParam: (lastPage, allPages, lastPageParam) =>{
      return lastPage.hasNextPage ? lastPageParam + 1 : undefined;
    },
    
  });
  
  function scrollToBottom(animated: boolean) {
    scrollView.current?.scrollToEnd({
      animated
    });
  }

  useEffect(() => 
    () => { // only remember the first one, so it does not refetch all pages when user comes back
      queryClient.setQueryData(['messages', contact?.contact.id], () => ({
        pages: [data?.pages[0]],
        pageParams: [data?.pageParams[0]],
      }));
  }, [])
  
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
  }, [isPending]);

  useEffect(() => {
    if (data) {
      scrollView.current?.scrollTo({
        y: lastView.current?.clientHeight,
        animated: false
      });
    }
  }, [data])
    
    
  function checkCloseness({ layoutMeasurement, contentOffset, contentSize }: any) {
    const paddingToBottom = 200;
    const closeToBottom = layoutMeasurement.height + contentOffset.y >= contentSize.height - paddingToBottom;
    if (closeToBottom !== isCloseToBottom) {
      setIsCloseToBottom(closeToBottom);
      if (closeToBottom) {
        setButtonGlow(false);
      }
    }

    const paddingToTop = 20;
    const closeToTop = contentOffset.y <= paddingToTop;
    if (closeToTop && !isFetchingNextPage && hasNextPage) {
      fetchNextPage();
    }
  }
    
    
  const fetchedPages = data?.pages.toReversed().map(page => page.messages.toReversed());
  if (fetchedPages === undefined) {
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
        /* --- nefunguje na webu :(
        onMomentumScrollEnd={({ nativeEvent }) => checkCloseness(nativeEvent)}
        onScrollEndDrag={({ nativeEvent }) => checkCloseness(nativeEvent)}
        */
        onScroll={({ nativeEvent }) => checkCloseness(nativeEvent)}
        scrollEventThrottle={16}
      >
        <ChatMessage messageSender="system" sent={true} transparent={!isFetchingNextPage}>
          Loading...
        </ChatMessage>
        {fetchedPages.map((fetchedMessages, index) => (
          <View ref={index === 0 ? lastView : null} key={fetchedMessages[0].id}>
            {fetchedMessages.map(message => {
              let messageSender: 'other' | 'system' | 'me';
              if (message.sender === session?.user.id) messageSender = 'me';
              else if (message.sender === null) messageSender = 'system';
              else messageSender = 'other';
              return (
                <ChatMessage 
                  key={`f${message.id}`} 
                  messageSender={messageSender} 
                  sent={true}
                >
                  {message.content}
                </ChatMessage>
              )
            })}
          </View>
        ))}
        {newMessages.map(message => {
          let messageSender: 'other' | 'system' | 'me';
          if (message.myMessage) messageSender = 'me';
          else if (message.sender === null) messageSender = 'system';
          else messageSender = 'other';
          return (
          <ChatMessage 
            key={message.myMessage ? `nm${message.tempId}` : `no${message.id}`} 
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