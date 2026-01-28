"use server";
import { db } from "@/db";
import { tasks, clients, statutoryMaster } from "@/db/schema";
import { asc, gte, and, eq } from "drizzle-orm";
import { setDate } from "date-fns";
import { revalidatePath } from "next/cache";

export async function getDeadlines() {
  try {
    const today = new Date();
    
    // 1. Fetch Client Tasks & Clients
    const clientTasks = await db.select().from(tasks)
      .where(gte(tasks.dueDate, today))
      .orderBy(asc(tasks.dueDate));
    const allClients = await db.select().from(clients);

    // 2. Fetch Statutory Rules
    const rules = await db.select().from(statutoryMaster);

    // 3. Generate statutory dates with PROGRESS calculation
    const statutoryDeadlines = await Promise.all(rules.map(async (rule) => {
      const dueDate = setDate(today, rule.dayOfMonth);
      
      // Calculate progress: How many tasks with this title exist for this month?
      const relatedTasks = await db.select().from(tasks).where(
        and(
          eq(tasks.title, rule.title),
          eq(tasks.dueDate, dueDate)
        )
      );

      const total = relatedTasks.length;
      const completed = relatedTasks.filter(t => t.status === "completed").length;

      return {
        id: `stat-${rule.id}`,
        title: rule.title,
        description: rule.description,
        dueDate: dueDate,
        clientName: "GOVERNMENT",
        priority: "high",
        isStatutory: true,
        stats: total > 0 ? {
          total,
          completed,
          percent: Math.round((completed / total) * 100)
        } : null
      };
    }));

    // 4. Merge and Sort
    return [
      ...clientTasks.map(t => ({ 
        ...t, 
        clientName: allClients.find(c => c.id === t.clientId)?.businessName || "General",
        isStatutory: false 
      })),
      ...statutoryDeadlines
    ].sort((a, b) => new Date(a.dueDate!).getTime() - new Date(b.dueDate!).getTime());
  } catch (error) {
    console.error(error);
    return [];
  }
}

export async function seedStatutoryRules() {
  try {
    // 1. Check if rules already exist to avoid duplicates
    const existing = await db.select().from(statutoryMaster);
    if (existing.length > 0) {
      return { success: true, message: "Rules already exist." };
    }

    // 2. The standard rules for your CA firm
    const initialRules = [
      { title: "GSTR-1 Filing", dayOfMonth: 11, category: "GST", description: "Monthly return of outward supplies" },
      { title: "GSTR-3B Filing", dayOfMonth: 20, category: "GST", description: "Monthly self-assessed summary return" },
      { title: "TDS Payment", dayOfMonth: 7, category: "Income Tax", description: "Monthly deposit of tax deducted" },
      { title: "PF & ESIC Deposit", dayOfMonth: 15, category: "Payroll", description: "Monthly social security contributions" },
    ];

    // 3. Insert into DB
    await db.insert(statutoryMaster).values(initialRules);

    revalidatePath("/deadlines");
    return { success: true, message: "Statutory Master seeded successfully!" };
  } catch (error) {
    console.error("Seeding Error:", error);
    return { success: false, error: "Failed to seed rules." };
  }
}