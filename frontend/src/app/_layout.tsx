import { colors } from "@/styles/global";
import { Stack } from "expo-router";
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

const queryClient = new QueryClient();

export default function RootLayout() {
  return (
    <QueryClientProvider client={queryClient}>
      <Stack
        screenOptions={{
          contentStyle: {
            backgroundColor: colors.bgDark
          },
          headerStyle: {
            backgroundColor: colors.bg,
          },
          headerTintColor:colors.text,
          headerShown: false,
          headerBackButtonDisplayMode: 'minimal',
          headerShadowVisible: false,
          headerTitleStyle: {
            fontSize: 20,
            fontWeight: 'semibold'
          },
          headerTitleAlign: 'center'
        }}
      >

        <Stack.Screen name="chat/[id]/manage" options={{ headerShown: true, title: 'Contact options' }} />
      </Stack>
    </QueryClientProvider>
  );
}
