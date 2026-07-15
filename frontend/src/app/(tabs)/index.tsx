import ContactDisplay from "@/components/ContactDisplay";
import { globalStyles } from "@/styles/global";
import { FullContact } from "@/types/contact";
import { authClient } from "@/utils/auth-client";
import { fetchAuthenticated } from "@/utils/fetch";
import { Redirect, useFocusEffect } from "expo-router";
import { useState } from "react";
import { Text } from 'react-native';

export default function Index() {
  const [contacts, setContacts] = useState<FullContact[] | null>(null);


  useFocusEffect(() => {
    async function fetchData() {
      const response = await fetchAuthenticated<FullContact[]>("/api/contacts");
      if (response.successful) {
        setContacts(response.data);
      }
    }
    fetchData();
  });

  const { data: session } = authClient.useSession();
  if (session === null) {
    return <Redirect href="/login" />;
  }


  if (contacts === null) {
    return (
      <Text style={globalStyles.subTitle}>Loading...</Text>
    )
  }
  return (
    <>
      {contacts.map(contact => (
        <ContactDisplay contact={contact} key={contact.contact.id} />
      ))}
    </>
  );
}