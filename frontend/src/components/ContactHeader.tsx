import { colors } from "@/styles/global";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useRouter } from "expo-router";
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from "react-native-safe-area-context";

type Props = {
  chatName: string;
  chatId: number;
} 

export default function ContactHeader({ chatName, chatId }: Props) {
  const insets = useSafeAreaInsets();

  const router = useRouter();

  function goBack() {
    if (router.canDismiss()) {
      router.back();
      return;
    }
    router.replace("/");
  }
  
  return (
    <View style={[styles.headerContainer, { paddingTop: Math.max(insets.top, styles.headerContainer.paddingVertical)}]}>
      <TouchableOpacity onPress={goBack} style={styles.headerButton}>
        <Ionicons name="arrow-back" size={24} color={colors.text} />
      </TouchableOpacity>
      <Text style={styles.contactName}>{chatName}</Text>
      <TouchableOpacity onPress={() => router.push(`/chat/${chatId}/manage`)} style={styles.headerButton}>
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