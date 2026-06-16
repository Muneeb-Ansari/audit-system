import { pgTable, serial, text } from "drizzle-orm/pg-core";

export const login = pgTable("login", {
  id: serial("id").primaryKey(),
  email: text("email").notNull(),
  password: text("password").notNull(),
});

export const register = pgTable("register", {
  id: serial("id").primaryKey(),
  firstName: text("first_name").notNull(),
  lastName: text("last_name").notNull(),
  email: text("email").notNull(),
  address: text("address"),
  phoneNumber: text("phone_number"),
  password: text("password").notNull(),
  // confirmPassword: text("confirm_password").notNull(),
});