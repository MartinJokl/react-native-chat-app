import ContactDisplay from "@/components/ContactDisplay";
import { globalStyles } from "@/styles/global";
import { FullContact } from "@/types/contact";
import { authClient } from "@/utils/auth-client";
import { queryAuthenticated } from "@/utils/fetch";
import { useQuery, useSuspenseQuery } from "@tanstack/react-query";
import { Redirect, useFocusEffect } from "expo-router";
import { useState } from "react";
import { Text } from 'react-native';

export default function Index() {
  const { data: session } = authClient.useSession();
  if (session === null) {
    return <Redirect href="/login" />;
  }

  const { data: contacts, isPending } = useQuery({
    queryKey: ['contacts'],
    queryFn: () => queryAuthenticated<FullContact[]>("/api/contacts")
  });


  if (isPending) {
    return (
      <Text style={globalStyles.subTitle}>Loading...</Text>
    )
  }
  return (
    <>
      {contacts?.map(contact => (
        <ContactDisplay contact={contact} key={contact.contact.id} />
      ))}
    </>
  );
}