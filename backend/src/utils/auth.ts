import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { username } from "better-auth/plugins"
import { expo } from "@better-auth/expo";
import db from "../db/db.ts";
import { APIError, createAuthMiddleware } from "better-auth/api";

export const auth = betterAuth({
  user: {
    changeEmail: {
      enabled: true,
      updateEmailWithoutVerification: true
    },
    deleteUser: {
      enabled: true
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

    ...(process.env.NODE_ENV === "development" ? ["exp://", "http://localhost:8081"] : [])
  ],
  hooks: {
    before: createAuthMiddleware(async (ctx) => { // force username
      if (ctx.path !== '/sign-up/email' && (ctx.path !== '/update-user' || ctx.body.name)) return;

      if (!ctx.body.username) {
        throw new APIError('BAD_REQUEST', {
          message: 'Username is required'
        })
      }
    })
  }
});