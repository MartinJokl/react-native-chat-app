import ContactDisplay from "@/components/ContactDisplay";
import { globalStyles } from "@/styles/global";
import { FullContactWithNewMessageCount } from "@/types/contact";
import { authClient } from "@/utils/auth-client";
import { queryAuthenticated } from "@/utils/fetch";
import { useQuery } from "@tanstack/react-query";
import { Redirect, useFocusEffect } from "expo-router";
import { Text } from 'react-native';

export default function Index() {
  const { data: session } = authClient.useSession();
  
  const { data: contacts, isPending, refetch } = useQuery({
    queryKey: ['contacts'],
    queryFn: () => queryAuthenticated<FullContactWithNewMessageCount[]>("/api/contacts"),
  });

  useFocusEffect(() => {
    refetch();
  })

  if (session === null) {
    return <Redirect href="/login" />;
  }

  if (isPending) {
    return (
      <Text style={globalStyles.subTitle}>Loading...</Text>
    )
  }
  return (
    <>
      {contacts?.map(contact => (
        <ContactDisplay contact={contact} key={contact.contact.id} newMessageCount={contact.newMessageCount} />
      ))}
    </>
  );
}