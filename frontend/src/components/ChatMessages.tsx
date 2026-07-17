import { colors, globalStyles } from "@/styles/global";
import { FetchMessage, NewMessage } from "@/types/message";
import { ClientWsMessage, ServerWsMessage, ServerWsMessageMessage, ServerWsSentMessage } from "@/types/ws-message";
import { wsUrl } from "@/utils/base-url";
import { fetchAuthenticated, queryAuthenticated } from "@/utils/fetch";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useQuery } from "@tanstack/react-query";
import { useEffect, useRef, useState } from "react";
import { Text, TextInput, TouchableOpacity, View } from "react-native";

type Props = {
  chatId: number
}

const pongMessage: string = JSON.stringify({ type: 'pong' });

export default function ChatMessages({ chatId }: Props) {
  const [newMessages, setNewMessages] = useState<NewMessage[]>([]);
  const [textInput, setTextInput] = useState('');
  
  const { data: oldMessages, isPending: IsPending } = useQuery({
    queryKey: ['messages', chatId],
    queryFn: () => queryAuthenticated<FetchMessage[]>(`/api/messages/${chatId}`)
  });

  const wsRef = useRef<WebSocket | null>(null);
  const currentTempId = useRef<number>(0);

  function sendMessage() {
    if (wsRef.current && wsRef.current.OPEN) {
      currentTempId.current++;
      const toSend: ClientWsMessage = {
        type: 'msg',
        contact: chatId,
        content: textInput,
        tempId: currentTempId.current
      }
      wsRef.current.send(JSON.stringify(toSend));
      setNewMessages(newMessages => [
        ...newMessages,
        {
          myMessage: true,
          content: textInput,
          tempId: currentTempId.current,
          createdAt: new Date(),
          sent: false
        }
      ]);
    }
  }

  useEffect(() => {
    let pingTimeout: number | null = null;
    let allowConnect = true;

    function handlePing() {
      if (!allowConnect) return;
      wsRef.current?.send(pongMessage);
      clearTimeout(pingTimeout);
      pingTimeout = setTimeout(() => {
        wsRef.current?.close();
      }, 35_000);
    }

    function handleMessage(message: ServerWsMessageMessage) { 
      if (message.contact != chatId) return;
      setNewMessages(newMessages => [
        ...newMessages,
        {
          myMessage: false,
          content: message.content,
          sender: message.sender,
          id: message.id,
          createdAt: message.createdAt
        }
      ]);
    }
    function handleSent(sentMessage: ServerWsSentMessage) {
      if (sentMessage.contact != chatId) return;
      setNewMessages(newMessages => {
        for (let i = newMessages.length - 1; i >= 0; i--) {
          const currentMsg = newMessages[i];
          if (!currentMsg.myMessage || currentMsg.tempId !== sentMessage.tempId) {
            continue;
          }
          
          const update = [...newMessages];
          update[i] = {
            ...currentMsg,
            id: sentMessage.id,
            sent: true
          }
          return update;
        }
        return newMessages;
      })
    }
    
    async function connectWebSocket() {
      clearTimeout(pingTimeout);
      const { data: { ticket } } = await fetchAuthenticated<{ ticket: string }>("/api/ws-auth-ticket", "POST");
      if (!allowConnect) return;
      wsRef.current = new WebSocket(`${wsUrl}?authTicket=${ticket}`);

      wsRef.current.onmessage = ({ data }) => {
        const message: ServerWsMessage = JSON.parse(data);
        if (message.type === "ping") 
          handlePing();
        else if (message.type === "msg")
          handleMessage(message);
        else if (message.type === "sent") {
          handleSent(message);
        }
      };

      wsRef.current.onclose = () => {
          setTimeout(() => {
            if (!allowConnect) return;
            connectWebSocket();
          }, 5000);
      }
    }

    connectWebSocket();

    return () => {
      allowConnect = false;
      wsRef.current?.close();
    }
  }, []);

  return (
    <>

      {newMessages.map(message => (
        message.myMessage 
        ? (
          <Text key={message.tempId} style={globalStyles.text}>{message.content} - {message.sent ? 'sent' : 'not sent'}</Text>
        ) : (
          <Text key={message.id} style={globalStyles.text}>{message.content}</Text>
        )
      ))}

      <View style={globalStyles.horizontalWrapper}>
        <TextInput 
          style={[globalStyles.input, globalStyles.grow]}
          placeholderTextColor={colors.mutedText}
          onChangeText={setTextInput}
          value={textInput}
        />
        <TouchableOpacity onPress={sendMessage} style={globalStyles.primaryButton}>
          <Ionicons name="logo-microsoft" size={24} color={colors.bgDark} />
        </TouchableOpacity>
      </View>
    </>
  )
}