"use server";

import { db } from "@/db";
import { clients, tasks } from "@/db/schema";
import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";

export async function createClient(data: {
  businessName: string;
  contactPerson: string;
  contactEmail: string;
  panNumber: string;
}) {
  try {
    await db.insert(clients).values({
      businessName: data.businessName,
      contactPerson: data.contactPerson,
      contactEmail: data.contactEmail,
      panNumber: data.panNumber.toUpperCase(),
    });

    revalidatePath("/clients");
    revalidatePath("/");
    return { success: true };
  } catch (error) {
    console.error("Database Error:", error);
    return { success: false, error: "PAN Number already exists in the records." };
  }
}

export async function getClients() {
  try {
    return await db.select().from(clients);
  } catch (error) {
    console.error("Fetch Error:", error);
    return [];
  }
}

export async function getClientById(id: string) {
  try {
    // 1. Fetch the client
    const clientResult = await db.select().from(clients).where(eq(clients.id, id));
    
    // 2. Fetch linked tasks
    const tasksResult = await db.select().from(tasks).where(eq(tasks.clientId, id));

    return {
      client: clientResult[0],
      tasks: tasksResult
    };
  } catch (error) {
    console.error("Database fetch error:", error);
    return null;
  }
}