"use server";

import { db } from "@/db";
import { users } from "@/db/schema";
import { eq } from "drizzle-orm";
import bcrypt from "bcryptjs";

/**
 * Setup Action: Creates the very first master admin.
 * Used by /setup page.
 */
export async function createFirstAdmin() {
  try {
    // Check if any admin already exists to prevent duplicates
    const [existingAdmin] = await db
      .select()
      .from(users)
      .where(eq(users.email, "admin@auditedge.com"));

    if (existingAdmin) {
      return { error: "Admin already initialized." };
    }

    const hashedPassword = await bcrypt.hash("admin123", 10);
    
    await db.insert(users).values({
      name: "Sandeep Admin",
      email: "admin@auditedge.com",
      password: hashedPassword,
    });

    return { success: true };
  } catch (error) {
    console.error("Setup Error:", error);
    return { error: "Database connection failed." };
  }
}

/**
 * Standard Registration Action: Creates a new user from the UI.
 * Used by /register page.
 */
export async function registerUser(formData: FormData) {
  const name = formData.get("name") as string;
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;

  if (!name || !email || !password) {
    return { error: "All fields are required" };
  }

  try {
    const [existingUser] = await db
      .select()
      .from(users)
      .where(eq(users.email, email));

    if (existingUser) {
      return { error: "User already exists." };
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    await db.insert(users).values({
      name,
      email,
      password: hashedPassword,
    });

    return { success: true };
  } catch (e) {
    console.error("Registration Error:", e);
    return { error: "Could not create account." };
  }
}