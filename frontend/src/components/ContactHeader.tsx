import { ContactContext , ContactIdContext } from "@/contexts/ContactContext";
import { colors } from "@/styles/global";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useRouter } from "expo-router";
import { useContext } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from "react-native-safe-area-context";


export default function ContactHeader() {
  const insets = useSafeAreaInsets();

  const router = useRouter();

  function goBack() {
    if (router.canDismiss()) {
      router.back();
      return;
    }
    router.replace("/");
  }

  const contact = useContext(ContactContext);
  const contactId = useContext(ContactIdContext);
  
  return (
    <View style={[styles.headerContainer, { paddingTop: Math.max(insets.top, styles.headerContainer.paddingVertical)}]}>
      <TouchableOpacity onPress={goBack} style={styles.headerButton}>
        <Ionicons name="arrow-back" size={24} color={colors.text} />
      </TouchableOpacity>
      {contact === undefined
      ? (
        <Text style={styles.contactName}>Loading...</Text>
      ) : (
        <Text style={styles.contactName}>
          {contact.myInfo.customName || contact.otherUser.displayname}
        </Text>
      
      )}
      <TouchableOpacity onPress={() => router.push(`/chat/${contactId}/manage`)} style={styles.headerButton}>
        <Ionicons name="ellipsis-vertical" size={24} color={colors.text} />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  headerContainer: {
    backgroundColor: colors.bg,
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    paddingVertical: 2,
  },
  contactName: {
    fontSize: 20,
    color: colors.text,
    flexGrow: 1,
    fontWeight: 'semibold',
    textAlign: 'center'
  },
  headerButton: {
    padding: 16
  }
});