import ContactHeader from "@/components/ContactHeader";
import { useLocalSearchParams } from "expo-router";


export default function Chat() {
  const { id } = useLocalSearchParams();

  return (
    <ContactHeader chatId={Number(id)} />
  );
}