import ContactHeader from "@/components/ContactHeader";
import { globalStyles } from "@/styles/global";
import { FullContact } from "@/types/contact";
import { queryAuthenticated } from "@/utils/fetch";
import { useQuery } from "@tanstack/react-query";
import { Stack, useLocalSearchParams, useRouter } from "expo-router";
import { ScrollView, StyleSheet, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";


export default function Chat() {
  const id = Number(useLocalSearchParams().id);
  const router = useRouter();

  const { data: contact, isPending } = useQuery({
    queryKey: ['contact', id],
    queryFn: () => queryAuthenticated<FullContact>(`/api/contacts/${id}`)
  })

  if (isPending) {
    return (
      <SafeAreaView>
        <Text style={globalStyles.subTitle}>Loading...</Text>
      </SafeAreaView>
    ) 
  }

  return (
    <>
      <ContactHeader chatId={id} chatName={contact!.myInfo.customName || contact!.otherUser.displayname} />
      <ScrollView style={[styles.backgroundView, { backgroundColor: `#${contact?.contact.backgroundColor}` }]}>
        
      </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  backgroundView: {
    
  }
});