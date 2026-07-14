import EditButton from "@/components/EditButton";
import { colors, globalStyles } from "@/styles/global";
import { authClient } from "@/utils/auth-client";
import { Redirect, useRouter } from "expo-router";
import { TouchableOpacity, Text, View, StyleSheet } from "react-native";

export default function Account() {
  const router = useRouter();

  const { data: session } = authClient.useSession();
  if (session === null) {
    return <Redirect href="/login" />;
  }
  const user = session.user;

  async function logout() {
    await authClient.signOut();
  }

  return (
    <>
      <View style={styles.gridContainer}>
        <View style={styles.gridRow}>
          <Text style={styles.gridLabel}>Username:</Text>
          <Text style={styles.gridValue}>{user.username}</Text>
          <EditButton redirectPath="/account/change-username" />
        </View>
        <View style={styles.gridRow}>
          <Text style={styles.gridLabel}>Display name:</Text>
          <Text style={styles.gridValue}>{user.name}</Text>
          <EditButton redirectPath="/account/change-displayname" />
        </View>
        <View style={styles.gridRow}>
          <Text style={styles.gridLabel}>E-mail:</Text>
          <Text style={styles.gridValue}>{user.email}</Text>
          <EditButton redirectPath="/account/change-email" />
        </View>
        <View style={styles.gridRow}>
          <Text style={styles.gridLabel}>Password:</Text>
          <Text style={styles.gridValue}>********</Text>
          <EditButton redirectPath="/account/change-password" />
        </View>
      </View>

      <TouchableOpacity style={globalStyles.primaryButton} onPress={logout}>
        <Text style={globalStyles.buttonText}>Log out</Text>
      </TouchableOpacity>
    </>
  )
}

const styles = StyleSheet.create({
  gridContainer: {
    display: 'flex',
    flexDirection: 'column',
    padding: 8
  },
  gridRow: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between'
  },
  gridLabel: {
    color: colors.mutedText,
    fontSize: 22,
    flexGrow: 1
  },
  gridValue: {
    color: colors.text,
    fontSize: 22,
    width: 175
  }
});