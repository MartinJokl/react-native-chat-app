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
          headerShown: false
        }}
      />
    </QueryClientProvider>
  );
}
