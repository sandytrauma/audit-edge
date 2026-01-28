"use server";
import { db } from "@/db";
import { clients, tasks, inquiries } from "@/db/schema"; // Import inquiries
import { desc } from "drizzle-orm";

export async function getDashboardData() {
  try {
    const allClients = await db.select().from(clients);
    const allTasks = await db.select().from(tasks);
    
    
    // NEW: Fetch inquiries from the database
   const allInquiries = await db.select().from(inquiries).orderBy(desc(inquiries.createdAt));

    const recentWithNames = allTasks.map(task => {
      const client = allClients.find(c => c.id === task.clientId);
      return {
        ...task,
        clientName: client?.businessName || "Unknown"
      };
    }).slice(0, 5);

    return {
      stats: {
        clients: allClients.length,
        tasks: allTasks.filter(t => t.status === "pending").length,
inquiryCount: allInquiries.filter(i => i.status === "new").length,      },
      recentTasks: recentWithNames,
     inquiries: allInquiries.filter(i => i.status === "new"),
    // Send 'converted' inquiries to the conversion page
    conversions: allInquiries.filter(i => i.status === "converted")// Pass the actual list here
    };
    
  } catch (error) {
    console.error("Dashboard Fetch Error:", error);
    return null;
  }
}