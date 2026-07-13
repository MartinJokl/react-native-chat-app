import { globalStyles } from "@/styles/global";
import { Link } from "expo-router";
import { StyleSheet, Text } from "react-native";

export type Contact = {
  userName: string,
  displayName: string,
  id: number
}

type Props = {
  contact: Contact
}

export default function ContactDisplay({ contact }: Props) {
  return (
    <Link style={styles.contactContainer} href={`/chat/${contact.id}`}>
      <Text style={globalStyles.subTitle}>{contact.displayName}</Text>
      <Text style={globalStyles.text}>@{contact.userName}</Text>
    </Link>
  )
}

const styles = StyleSheet.create({
  contactContainer: {
    ...globalStyles.container,
    marginTop: 8
  }
});