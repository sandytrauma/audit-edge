"use server";

import { db } from "@/db";
import { clients, tasks } from "@/db/schema";
import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";

export async function createTask(data: {
  clientId: string;
  title: string;
  dueDate: string;
}) {
  try {
    await db.insert(tasks).values({
      clientId: data.clientId,
      title: data.title,
      dueDate: new Date(data.dueDate),
      status: "pending",
    });

    revalidatePath(`/clients/${data.clientId}`);
    return { success: true };
  } catch (error) {
    console.error("Task Creation Error:", error);
    return { success: false, error: "Failed to assign task." };
  }
}

export async function toggleTaskStatus(taskId: string, currentStatus: string, clientId: string) {
  try {
    const newStatus = currentStatus === "pending" ? "completed" : "pending";
    
    await db.update(tasks)
      .set({ status: newStatus })
      .where(eq(tasks.id, taskId));

    revalidatePath(`/clients/${clientId}`);
    revalidatePath("/"); // Update dashboard stats too
    return { success: true };
  } catch (error) {
    console.error("Update Error:", error);
    return { success: false };
  }
}

export async function deployStatutoryTask(title: string, dueDate: Date, description: string) {
  try {
    const allClients = await db.select().from(clients);
    if (allClients.length === 0) return { success: false, error: "No clients found." };

    const tasksToInsert = allClients.map((client) => ({
      clientId: client.id,
      title: title,
      description: `${description} for ${client.businessName}`,
      dueDate: dueDate,
      status: "pending",
      priority: "high",
    }));

    await db.insert(tasks).values(tasksToInsert);

    revalidatePath("/deadlines");
    revalidatePath("/");
    return { success: true, count: allClients.length };
  } catch (error) {
    return { success: false, error: "Deployment failed." };
  }
}