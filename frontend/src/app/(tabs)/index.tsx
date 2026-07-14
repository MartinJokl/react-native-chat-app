import ContactDisplay from "@/components/ContactDisplay";
import { authClient } from "@/utils/auth-client";
import { Redirect } from "expo-router";

const contacts = [
  {
    displayName: "Pepa",
    userName: "pepa_48",
    id: 1
  },
  {
    displayName: "Gwendolin",
    userName: "sigmac",
    id: 2
  },
  {
    displayName: "Mrbeast",
    userName: "mrbeast5000000",
    id: 3
  },
]

export default function Index() {
  const { data: session } = authClient.useSession();
  if (session === null) {
    return <Redirect href="/account/login" />;
  }

  return (
    <>
      {contacts.map(contact => (
        <ContactDisplay contact={contact} key={contact.id} />
      ))}
    </>
  );
}