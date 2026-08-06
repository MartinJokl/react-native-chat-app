import { NewMessage } from "@/types/message";
import { ClientWsMessage, ServerWsContactChangeMessage, ServerWsMessage, ServerWsMessageMessage, ServerWsSentMessage } from "@/types/ws-message";
import { wsUrl } from "@/utils/base-url";
import { fetchAuthenticated } from "@/utils/fetch";
import { useQueryClient } from "@tanstack/react-query";
import { useContext, useEffect, useRef, useState } from "react";
import ChatInput from "./ChatInput";
import ChatMessages from "./ChatMessages";
import { ContactContext, ContactIdContext } from "@/contexts/ContactContext";
import { AppState, Platform } from "react-native";
import { showNotification } from "@/utils/notifications";


const pongMessage: string = JSON.stringify({ type: 'pong' });

export default function ChatContainer() {
  const queryClient = useQueryClient();

  const [newMessages, setNewMessages] = useState<NewMessage[]>([]);

  const contact = useContext(ContactContext);
  const chatId = useContext(ContactIdContext);

  const wsRef = useRef<WebSocket | null>(null);
  const currentTempId = useRef<number>(0);

  function sendMessage(content: string): boolean {
    if (!chatId) {
      return false;
    }
    if (!wsRef.current || wsRef.current.readyState !== WebSocket.OPEN) {
      return false;
    }
    currentTempId.current++;
    const toSend: ClientWsMessage = {
      type: 'msg',
      content: content,
      tempId: currentTempId.current
    }
    wsRef.current.send(JSON.stringify(toSend));
    setNewMessages(newMessages => [
      ...newMessages,
      {
        myMessage: true,
        content: content,
        tempId: currentTempId.current,
        createdAt: new Date(),
        sent: false
      }
    ]);
    return true;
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
      if ((Platform.OS === 'android' || Platform.OS === 'ios') && AppState.currentState !== 'active') {
        const title = `${contact?.myInfo.customName || contact?.otherUser.displayname} sent you a message`;
        const maxMessageLengthToShow = 80;
        const body = message.content.length <= maxMessageLengthToShow
          ? message.content
          : `${message.content.substring(0, maxMessageLengthToShow - 3)}...`;
        showNotification(title, body, chatId!);
      }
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
    function handleContactChange(message: ServerWsContactChangeMessage) {
      setNewMessages(newMessages => [
        ...newMessages,
        {
          myMessage: false,
          content: message.content,
          sender: null,
          id: message.id,
          createdAt: message.createdAt
        }
      ]);
      
      queryClient.invalidateQueries({
        queryKey: ['contact', chatId]
      });
    } 
    
    async function connectWebSocket() {
      clearTimeout(pingTimeout);
      const { data: { ticket } } = await fetchAuthenticated<{ ticket: string }>("/api/ws-auth-ticket", "POST");
      if (!allowConnect) return;
      if (wsRef.current && wsRef.current.readyState === WebSocket.OPEN)
        return;
      wsRef.current = new WebSocket(`${wsUrl}/${chatId}?authTicket=${ticket}`);

      wsRef.current.onmessage = ({ data }) => {
        const message: ServerWsMessage = JSON.parse(data);
        if (message.type === "ping") 
          handlePing();
        else if (message.type === "msg")
          handleMessage(message);
        else if (message.type === "sent") {
          handleSent(message);
        }
        else if (message.type === "contact-change") {
          handleContactChange(message);
        }
      };

      wsRef.current.onclose = () => {
        if (!allowConnect) return;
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
      <ChatMessages newMessages={newMessages} />
      <ChatInput sendMessage={sendMessage} />
    </>
  )
}