import { globalStyles } from "@/styles/global";
import { FullContact } from "@/types/contact";
import { Link } from "expo-router";
import { StyleSheet, Text, View } from "react-native";

type Props = {
  contact: FullContact;
  newMessageCount: number;
}

export default function ContactDisplay({ contact, newMessageCount }: Props) {
  return (
    <Link style={styles.contactContainer} href={`/chat/${contact.contact.id}`}>
      <View style={styles.textWrapper}>
        <Text style={globalStyles.subTitle}>{contact.myInfo.customName || contact.otherUser.displayname}</Text>
        <Text style={globalStyles.centeredText}>{newMessageCount} new messages</Text>
      </View>
    </Link>
  )
}

const styles = StyleSheet.create({
  contactContainer: {
    ...globalStyles.container,
    marginTop: 8,
  },
  textWrapper: {
    flexDirection: 'column',
    width: '100%'
  }
});