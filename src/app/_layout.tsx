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
        headerTintColor:colors.text
      }}
    >
      <Stack.Screen name="(tabs)" options={{headerShown: false}} />
      <Stack.Screen name="chat/[id]" options={({ route }: { route: any }) => ({ title: route.params?.id })} />
    </Stack>
  );
}
