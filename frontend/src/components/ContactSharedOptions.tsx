import { colors, globalStyles } from "@/styles/global";
import { FullContact } from "@/types/contact";
import { fetchAuthenticated } from "@/utils/fetch";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet, TouchableWithoutFeedback, Touchable } from "react-native";
import ColorPicker, { HueCircular, Panel1 } from "reanimated-color-picker";

type Props = {
  contact: FullContact;
  canScroll: boolean
  setCanScroll: (canScroll: boolean) => void
}

export default function ContactSharedOptions({ contact, canScroll, setCanScroll }: Props) {
  const queryClient = useQueryClient();


  const [color, setColor] = useState<string>(contact.contact.backgroundColor);
  const [lastSavedColor, setLastSavedColor] = useState<string>(contact.contact.backgroundColor);

  function onSelectColor({ hex }: { hex: string }) {
    setColor(hex.slice(1));
    setCanScroll(true);
  };
  function onColorChange() {
    if (canScroll) setCanScroll(false);
  }

  const { mutate: updateColor, isPending: isColorPending } = useMutation({
    mutationFn: () => fetchAuthenticated(`/api/contacts/${contact.contact.id}`, "PATCH", {
      contact: {
        backgroundColor: color
      }
    }),
    onMutate: () => color,
    onSuccess: (data, variables, lastColor) => {
      queryClient.invalidateQueries({ queryKey: ['contact', contact.contact.id] });
      queryClient.invalidateQueries({ queryKey: ['contacts'] });
      setLastSavedColor(lastColor);
    }
  });


  return (
    <View style={styles.optionsContainer}>
      <Text style={globalStyles.subTitle}>Shared settings:</Text>
      <Text style={globalStyles.centeredText}>Background color: </Text>
      <ColorPicker
        value={`#${color}`}
        sliderThickness={26}
        thumbSize={32}
        onCompleteJS={onSelectColor}
        boundedThumb
        style={styles.colorPicker}
        onChangeJS={onColorChange}
        >
      <HueCircular containerStyle={{ justifyContent: 'center', backgroundColor: colors.bg }} thumbShape='pill' thumbColor="white">
        <Panel1 style={{ borderRadius: 22, width: '70%', height: '70%', alignSelf: 'center' }} />
      </HueCircular>
      </ColorPicker>
      <TouchableOpacity 
        style={globalStyles.primaryButton} 
        onPress={() => updateColor()}
        disabled={isColorPending || color === lastSavedColor}
        >
        <Text style={globalStyles.buttonText}>
          {(() => {
            switch (true) {
              case isColorPending: return "Saving..."
              case color === lastSavedColor: return "✓ Saved"
              default: return "Save"
            }
          })()}
        </Text>
      </TouchableOpacity>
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