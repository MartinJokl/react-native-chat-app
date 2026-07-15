import { colors, globalStyles } from "@/styles/global"
import Ionicons from "@expo/vector-icons/Ionicons"
import { ExternalPathString, RelativePathString, useRouter } from "expo-router"
import { StyleSheet, TouchableOpacity } from "react-native"


type EditButtonProps = {
  redirectPath: string
}

export default function EditButton({ redirectPath } : EditButtonProps) {
  const router = useRouter();

  return (
    <TouchableOpacity onPress={() => router.push(redirectPath as RelativePathString)} style={styles.editButton}>
      <Ionicons name='pencil' size={22} color={colors.bgDark} />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  editButton: {
    backgroundColor: colors.primary,
    justifyContent: 'center',
    margin: 4,
    borderRadius: 4,
    width: 26,
    height: 26,
    alignItems: 'center'
  }
});