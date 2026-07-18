import ChatContainer from "@/components/ChatContainer";
import ContactHeader from "@/components/ContactHeader";
import { ContactIdContext, ContactContext } from "@/contexts/ContactContext";
import { globalStyles } from "@/styles/global";
import { FullContact } from "@/types/contact";
import { queryAuthenticated } from "@/utils/fetch";
import { useQuery } from "@tanstack/react-query";
import { useLocalSearchParams } from "expo-router";
import { StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";


export default function Chat() {
  const id = Number(useLocalSearchParams().id);

  const { data: contact } = useQuery({
    queryKey: ['contact', id],
    queryFn: () => queryAuthenticated<FullContact>(`/api/contacts/${id}`)
  });

  return (
    <ContactContext value={contact}>
      <ContactIdContext value={id}>
        <ContactHeader />
        <ChatContainer />
      </ContactIdContext>
    </ContactContext>
  );
}