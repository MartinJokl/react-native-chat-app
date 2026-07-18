import { colors, globalStyles } from "@/styles/global";
import { FetchMessage, FetchMessageResponse, NewMessage } from "@/types/message";
import { Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import ChatMessage from "./ChatMessage";
import { authClient } from "@/utils/auth-client";
import { useContext, useEffect, useRef, useState } from "react";
import Ionicons from "@expo/vector-icons/Ionicons";
import { ContactContext, ContactIdContext } from "@/contexts/ContactContext";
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

  const contact = useContext(ContactContext);
  const contactId = useContext(ContactIdContext);

  const startingDate = useRef(Date.now());

  const { data, hasNextPage, isFetchingNextPage, fetchNextPage, isPending } = useInfiniteQuery({
    queryKey: ['messages', contactId],
    queryFn: ({ pageParam }) => {
      isPrepending.current = true;
      return queryAuthenticated<FetchMessageResponse>(
        `/api/messages/${contactId}?limit=${30}&page=${pageParam}&upto=${startingDate.current}`);
    },
    enabled: !!contactId,
    initialPageParam: 1,
    getNextPageParam: (lastPage, allPages, lastPageParam) => {
      return lastPage.hasNextPage ? lastPageParam + 1 : undefined;
    },
  });
  
  function scrollToBottom(animated: boolean) {
    scrollView.current?.scrollToEnd({
      animated
    });
  }

  useEffect(() => {
    return () => {
      queryClient.resetQueries({ queryKey: ['messages', contactId]});
    }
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

  const [contentHeight, setContentHeight] = useState(1166); // estimate
  const isPrepending = useRef(false);
  useEffect(() => {
    isPrepending.current = false;
  }, [newMessages])

  function handleContentSizeChange(width: number, height: number) {
    if (Platform.OS !== 'web' || !isPrepending.current) return;
    
    if (contentHeight > 0 && height > contentHeight) {
      const heightDifference = height - contentHeight;

      console.log(heightDifference);
      setTimeout(() => {
        scrollView.current?.scrollTo({
          y: heightDifference,
          animated: false,
        });
      })
    }
    setContentHeight(height);
  };
  
    
  const fetchedMessages = data?.pages.toReversed().flatMap(page => page.messages.toReversed());
  
  return (
    <View style={{ 
      flex: 1, 
      backgroundColor: contact?.contact.backgroundColor.padStart(7, '#') ?? colors.bgDark 
    }}>
      {fetchedMessages === undefined ? (
        <Text style={globalStyles.subTitle}>Loading...</Text>
      ) : (
        <>
          <ScrollView 
            showsVerticalScrollIndicator={true}
            ref={scrollView}
            // --- nefunguje na webu :(
            onMomentumScrollEnd={({ nativeEvent }) => checkCloseness(nativeEvent)}
            onScrollEndDrag={({ nativeEvent }) => checkCloseness(nativeEvent)}
            
            onScroll={Platform.OS === 'web' ? ({ nativeEvent }) => checkCloseness(nativeEvent) : undefined}
            scrollEventThrottle={16}
            onContentSizeChange={handleContentSizeChange} // for web
            maintainVisibleContentPosition={{
              minIndexForVisible: 1
            }}
          >
            <ChatMessage messageSender="system" sent={true} transparent={!isFetchingNextPage}>
              Loading...
            </ChatMessage>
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
        </>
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