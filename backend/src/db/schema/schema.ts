import { boolean, index, inet, integer, pgEnum, pgTable, serial, text, timestamp, unique, varchar } from "drizzle-orm/pg-core";
import { user } from "./auth-schema.ts";
import { sql } from "drizzle-orm";

export const request = pgTable("request", {
  id: serial().primaryKey(),
  sender: text().notNull().references(() => user.id, { onDelete: 'cascade' }),
  reciever: text().notNull().references(() => user.id, { onDelete: 'cascade' }),
  message: text().notNull().default(""),
  createdAt: timestamp().defaultNow().notNull(),
}, (t) => [
  unique().on(t.sender, t.reciever)
]);


export const contact = pgTable("contact", {
  id: serial().primaryKey(),
  backgroundColor: varchar({ length: 6 }).notNull().default("000000")
});

export const contactUser = pgTable("contact_user", {
  id: serial().primaryKey(),
  userId: text().notNull().references(() => user.id, { onDelete: 'cascade' }),
  contactId: integer().notNull().references(() => contact.id, { onDelete: 'cascade' }),
  blocked: boolean().notNull().default(false),
  customName: text(),
  lastViewed: timestamp().defaultNow().notNull()
});

export const message = pgTable("message", {
  id: serial().primaryKey(),
  senderId: text().references(() => user.id, { onDelete: 'cascade' }),
  contactId: integer().notNull().references(() => contact.id, { onDelete: 'cascade' }),
  content: text().notNull(),
  createdAt: timestamp().defaultNow().notNull(),
}, (table) => [
  index("createdAt_idx").on(table.createdAt)
]);

export const wsAuthTicket = pgTable("ws_auth_ticket", {
  id: varchar({ length: 24 }).primaryKey(),
  userIp: inet().notNull(),
  userId: text().notNull().references(() => user.id, { onDelete: 'cascade' }),
  expiresAt: timestamp().notNull().default(sql`NOW() + '10 seconds'::interval`)
});

export const notificationPlatformEnum = pgEnum('notification_platform', ['android', 'ios']);

export const notificationPushToken = pgTable("notification_push_token", {
  id: serial().primaryKey(),
  platform: notificationPlatformEnum().notNull(),
  userId: text().notNull().references(() => user.id, { onDelete: 'cascade' }),
  token: text().notNull().unique()
});