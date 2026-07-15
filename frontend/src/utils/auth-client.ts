import { createAuthClient } from "better-auth/react";
import { expoClient } from "@better-auth/expo/client";
import * as SecureStore from "expo-secure-store";
import baseUrl from "./base-url";
import { usernameClient } from "better-auth/client/plugins";
import webStorage from "./web-storage";



export const authClient = createAuthClient({
  baseURL: baseUrl,
  plugins: [
    expoClient({
      scheme: "chat",
      storagePrefix: "chat",
      storage: process.env.EXPO_OS === 'web' ? webStorage : SecureStore,
    }),
    usernameClient()
  ]
});
