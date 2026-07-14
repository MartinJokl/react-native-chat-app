import { createAuthClient } from "better-auth/react";
import { expoClient } from "@better-auth/expo/client";
import * as SecureStore from "expo-secure-store";
import { baseURL } from "./fetch";
import { usernameClient } from "better-auth/client/plugins";

export const authClient = createAuthClient({
  baseURL: baseURL,
  plugins: [
    expoClient({
      scheme: "chat",
      storagePrefix: "chat",
      storage: SecureStore,
    }),
    usernameClient()
  ]
});