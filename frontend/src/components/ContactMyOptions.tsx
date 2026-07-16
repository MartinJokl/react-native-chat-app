import { colors, globalStyles } from "@/styles/global";
import { FullContact } from "@/types/contact"
import { fetchAuthenticated } from "@/utils/fetch";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { TextInput, TouchableOpacity, View, Text, StyleSheet } from "react-native";

type Props = {
  contact: FullContact
}

export default function ContactMyOptions({ contact }: Props) {
  const queryClient = useQueryClient();


  const [lastSavedCustomName, setLastSavedCustomName] = useState(contact.myInfo.customName ?? '');
  const [customName, setCustomName] = useState(contact.myInfo.customName ?? '');
  const [blocked, setBlocked] = useState(contact.myInfo.blocked);

  function invalidateContact() {
    queryClient.invalidateQueries({ queryKey: ['contact', contact.contact.id] });
    queryClient.invalidateQueries({ queryKey: ['contacts'] });
  }

  const { mutate: updateCustomName, isPending: nameIsPending } = useMutation({
    mutationFn: () => fetchAuthenticated(`/api/contacts/${contact.contact.id}`, "PATCH", {
      myInfo: { customName }
    }),
    onMutate: () => customName,
    onSuccess: (data, variables, lastName) => {
      invalidateContact();
      setLastSavedCustomName(lastName);
    }
  });
  const { mutate: block, isPending: blockIsPending } = useMutation({
    mutationFn: (blocked: boolean) => fetchAuthenticated(`/api/contacts/${contact.contact.id}`, "PATCH", {
      myInfo: { blocked }
    }),
    onSuccess: () => { 
      invalidateContact();
      setBlocked(!blocked);
    }
  });

  function onBlockClick() {
    block(!blocked);
  }

  return (
    <View style={styles.optionsContainer}>
      <Text style={globalStyles.subTitle}>Your settings:</Text>
      <Text style={globalStyles.text}>Custom name:</Text>
      <TextInput
        style={globalStyles.input}
        placeholderTextColor={colors.mutedText}
        onChangeText={setCustomName}
        value={customName}
      />
      <TouchableOpacity 
        style={globalStyles.primaryButton} 
        onPress={() => updateCustomName()} 
        disabled={nameIsPending || customName === lastSavedCustomName}
      >
        <Text style={globalStyles.buttonText}>
          {(() => {
            switch (true) {
              case nameIsPending: return "Saving..."
              case customName === lastSavedCustomName: return "✓ Saved"
              default: return "Save"
            }
          })()}
        </Text>
      </TouchableOpacity>

      <View style={[globalStyles.horizontalWrapper, { marginTop: 12 }]}>
        <Text style={globalStyles.centeredText}>Contact {blocked ? '' : 'not '}blocked</Text>
        <TouchableOpacity 
          style={[globalStyles.secondaryButton, { width: 150 }]} 
          onPress={onBlockClick} 
          disabled={blockIsPending}
        >
          <Text style={globalStyles.buttonText}>
            {(() => {
              switch (true) {
                case blockIsPending: return "Saving..."
                case blocked: return "Unblock"
                default: return "block"
              }
            })()}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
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
  }
})