import ContactHeader from "@/components/ContactHeader";
import { Stack, useLocalSearchParams, useRouter } from "expo-router";


export default function Chat() {
  const id = Number(useLocalSearchParams().id);
  const router = useRouter();

  return (
    <>
      <ContactHeader chatId={id} />
    </>
  );
}