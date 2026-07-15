import { globalStyles } from "@/styles/global";
import { FullContact } from "@/types/contact";
import { Link } from "expo-router";
import { StyleSheet, Text } from "react-native";

type Props = {
  contact: FullContact
}

export default function ContactDisplay({ contact }: Props) {
  return (
    <Link style={styles.contactContainer} href={`/chat/${contact.contact.id}`}>
      <Text style={globalStyles.subTitle}>{contact.myInfo.customName || contact.otherUser.displayname}</Text>
    </Link>
  )
}

const styles = StyleSheet.create({
  contactContainer: {
    ...globalStyles.container,
    marginTop: 8
  }
});