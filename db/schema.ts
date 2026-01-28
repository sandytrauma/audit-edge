import { pgTable, uuid, text, timestamp, varchar, integer } from "drizzle-orm/pg-core";

export const users = pgTable("users", {
  id: uuid("id").defaultRandom().primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull().unique(),
  password: text("password").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const clients = pgTable("clients", {
  id: uuid("id").defaultRandom().primaryKey(),
  businessName: text("business_name").notNull(),
  panNumber: varchar("pan_number", { length: 10 }).unique(),
  contactPerson: text("contact_person").notNull(),
  contactEmail: text("contact_email"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const tasks = pgTable("tasks", {
  id: uuid("id").defaultRandom().primaryKey(),
  clientId: uuid("client_id").references(() => clients.id, { onDelete: "cascade" }),
  title: text("title").notNull(),
  status: varchar("status", { length: 20 }).default("pending"), // pending, completed
  dueDate: timestamp("due_date"),
  createdAt: timestamp("created_at").defaultNow(),
});


export const inquiries = pgTable("inquiries", {
  id: uuid("id").defaultRandom().primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull(),
  service: text("service").notNull(),
  message: text("message"),
  status: text("status").default("new"), // new, contacted, closed
  createdAt: timestamp("created_at").defaultNow(),
});

export const statutoryMaster = pgTable("statutory_master", {
  id: uuid("id").defaultRandom().primaryKey(),
  title: text("title").notNull(), // e.g., "GSTR-1 Filing"
  description: text("description"),
  dayOfMonth: integer("day_of_month").notNull(), // e.g., 11
  category: varchar("category", { length: 50 }), // e.g., "GST", "Income Tax"
  reminderDays: integer("reminder_days").default(3),
});

export const documents = pgTable("documents", {
  id: uuid("id").defaultRandom().primaryKey(),
  clientId: uuid("client_id").references(() => clients.id).notNull(),
  name: text("name").notNull(), // e.g., "PAN_Card.pdf"
  url: text("url").notNull(),
  category: varchar("category", { length: 50 }).default("General"), // GST, Income Tax, Audit
  fileType: varchar("file_type", { length: 20 }), // pdf, png, xlsx
  uploadDate: timestamp("upload_date").defaultNow(),
});