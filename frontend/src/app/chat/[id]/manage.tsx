import ContactMyOptions from "@/components/ContactMyOptions";
import ContactSharedOptions from "@/components/ContactSharedOptions";
import DeleteConfirmModal from "@/components/DeleteConfirmModal";
import { colors, globalStyles } from "@/styles/global";
import { FullContact } from "@/types/contact";
import { fetchAuthenticated, queryAuthenticated } from "@/utils/fetch";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useState } from "react";
import { KeyboardAvoidingView, Modal, Platform, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';

export default function ManageChat() {
  const queryClient = useQueryClient();
  const router = useRouter();
  
  const id = Number(useLocalSearchParams().id);
  const insets = useSafeAreaInsets();
  
  const [deleteConfirmVisible, setDeleteConfirmVisible] = useState(false);
  const [canScroll, setCanScroll] = useState(true);

  const { data: contact, isPending, error } = useQuery({
    queryKey: ['contact', id],
    queryFn: () => queryAuthenticated<FullContact>(`/api/contacts/${id}`)
  });

  const { mutate: deleteContact } = useMutation({
    mutationFn: () => fetchAuthenticated(`/api/contacts/${id}`, "DELETE"),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ['contacts'] });
      router.dismissAll();
      router.replace("/");
    }
  });

  if (isPending || !contact) {
    return (
      <Text style={globalStyles.subTitle}>Loading...</Text>
    )
  }

  return (
    <>
      <KeyboardAwareScrollView  
        style={{ marginBottom: insets.bottom }}
        enableOnAndroid={true}
        extraScrollHeight={75}
        keyboardShouldPersistTaps="handled"
        scrollEnabled={canScroll}
      >
        <Text style={globalStyles.title}>{contact.otherUser.displayname}</Text>
        <Text style={globalStyles.centeredText}>@{contact.otherUser.username}</Text>

        <ContactSharedOptions contact={contact} canScroll={canScroll} setCanScroll={setCanScroll} />
        <ContactMyOptions contact={contact} />
        <TouchableOpacity style={styles.deleteButton} onPress={() => setDeleteConfirmVisible(true)}>
          <Text style={globalStyles.buttonText}>Delete contact</Text>
        </TouchableOpacity>
      </KeyboardAwareScrollView>
      <DeleteConfirmModal 
        visible={deleteConfirmVisible} 
        setVisible={setDeleteConfirmVisible}
        deleteFunc={deleteContact}
      >
        Do you really want to delete this chat and all messages in it?
      </DeleteConfirmModal>
    </>
  )
}

const styles = StyleSheet.create({
  colorPicker: {
    width: '70%', 
    marginHorizontal: 'auto',
    marginVertical: 10
  },
  optionsContainer: {
    ...globalStyles.container,
    margin: 12
  },
  deleteButton: {
    ...globalStyles.dangerButton,
    margin: 12
  }
})