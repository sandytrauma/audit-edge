"use server";

import { db } from "@/db";
import { inquiries } from "@/db/schema";
import { desc, eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";

export async function submitInquiry(formData: FormData) {
  try {
    const name = formData.get("name") as string;
    const email = formData.get("email") as string;
    const service = formData.get("service") as string;
    const message = formData.get("message") as string;

    await db.insert(inquiries).values({
      name,
      email,
      service,
      message,
    });

    return { success: true };
  } catch (error) {
    console.error("Inquiry Error:", error);
    return { success: false, error: "Something went wrong. Please try again." };
  }
}

export async function getInquiries() {
  return await db.select().from(inquiries).orderBy(desc(inquiries.createdAt));
}

export async function updateInquiryStatus(id: string, status: string) {
  await db.update(inquiries).set({ status }).where(eq(inquiries.id, id));
  revalidatePath("/"); // Refresh the dashboard data
}

export async function convertInquiry(id: string) {
  await db.update(inquiries)
    .set({ status: "converted" })
    .where(eq(inquiries.id, id));
  
  revalidatePath("/"); // Update Dashboard
  revalidatePath("/conversions"); // Update Conversion page
}