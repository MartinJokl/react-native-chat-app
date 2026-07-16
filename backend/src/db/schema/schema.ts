import { boolean, integer, pgTable, serial, text, timestamp, unique, varchar } from "drizzle-orm/pg-core";
import { user } from "./auth-schema.ts";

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

export const contactUser = pgTable("contactUser", {
  id: serial().primaryKey(),
  userId: text().notNull().references(() => user.id, { onDelete: 'cascade' }),
  contactId: integer().notNull().references(() => contact.id, { onDelete: 'cascade' }),
  blocked: boolean().notNull().default(false),
  customName: text()
});

export const message = pgTable("message", {
  id: serial().primaryKey(),
  senderId: text().notNull().references(() => user.id, { onDelete: 'cascade' }),
  contactId: integer().notNull().references(() => contact.id, { onDelete: 'cascade' }),
  createdAt: timestamp().defaultNow().notNull(),
});