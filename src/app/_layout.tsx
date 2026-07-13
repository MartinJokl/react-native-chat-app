import { colors } from "@/styles/global";
import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack
      screenOptions={{
        contentStyle: {
          backgroundColor: colors.bgDark
        },
        headerStyle: {
          backgroundColor: colors.bg,
        },
        headerTintColor:colors.text,
        headerShown: false
      }}
    />
  );
}
