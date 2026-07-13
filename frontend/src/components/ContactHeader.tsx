import { colors } from "@/styles/global";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useRouter } from "expo-router";
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function ContactHeader({ chatId }: { chatId: number }) {
  const insets = useSafeAreaInsets();

  const router = useRouter();
  
  return (
    <View style={[styles.headerContainer, {paddingTop: Math.max(insets.top, 8)}]}>
      <TouchableOpacity onPress={router.back}>
        <Ionicons name="arrow-back" size={24} color={colors.text} />
      </TouchableOpacity>
      <Text style={styles.contactName}>{chatId}</Text>
      <TouchableOpacity onPress={() => router.push(`/chat/${chatId}/manage`)}>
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
    gap: 8,
    padding: 8
  },
  contactName: {
    fontSize: 24,
    color: colors.text,
    flexGrow: 1
  }
});