import { colors, globalStyles } from "@/styles/global";
import { Modal, TouchableOpacity, View, Text } from "react-native";


type Props = {
  children: string;
  visible: boolean;
  setVisible: (visible: boolean) => void;
  deleteFunc: () => void;
}

export default function DeleteConfirmModal({ children, visible, setVisible ,deleteFunc }: Props) {
  return (
    <Modal
      animationType="slide"
      backdropColor={colors.modalBackdrop}
      visible={visible}
      onRequestClose={() => {
        setVisible(false);
      }}
    >
      <View style={globalStyles.modalContainer}>
        <Text style={[globalStyles.title, { marginVertical: 'auto' }]}>{children}</Text>
        <View style={[globalStyles.horizontalWrapper, { marginTop: 12 }]}>
          <TouchableOpacity style={[globalStyles.secondaryButton, globalStyles.grow]} onPress={() => setVisible(false)}>
            <Text style={globalStyles.buttonText}>Cancel</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[globalStyles.dangerButton, globalStyles.grow]} onPress={deleteFunc}>
            <Text style={globalStyles.buttonText}>Delete</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  )
}