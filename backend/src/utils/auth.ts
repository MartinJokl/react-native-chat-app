import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { username } from "better-auth/plugins"
import { expo } from "@better-auth/expo";
import db from "../db/db.ts";

export const auth = betterAuth({
  user: {
    changeEmail: {
      enabled: true,
      updateEmailWithoutVerification: true
    }
  },
  database: drizzleAdapter(db, {
    provider: "pg",
  }),
  emailAndPassword: {
    enabled: true,
  }, 
  plugins: [
    username(),
    expo()
  ],
  trustedOrigins: [
    "chat://",

    // Development mode - Expo's exp:// scheme with local IP ranges
    ...(process.env.NODE_ENV === "development" ? ["exp://"] : [])  // Trust all Expo URLs (prefix matching)
  ]
});