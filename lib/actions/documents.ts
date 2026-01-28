"use server";
import { db } from "@/db";
import { documents, clients } from "@/db/schema";
import { eq, desc } from "drizzle-orm";
import { revalidatePath } from "next/cache";

export async function getDocuments() {
  const docs = await db.select({
    id: documents.id,
    name: documents.name,
    url: documents.url,
    category: documents.category,
    uploadDate: documents.uploadDate,
    clientName: clients.businessName,
  })
  .from(documents)
  .leftJoin(clients, eq(documents.clientId, clients.id))
  .orderBy(desc(documents.uploadDate));

  return docs;
}

export async function deleteDocument(id: string) {
  await db.delete(documents).where(eq(documents.id, id));
  revalidatePath("/documents");
}

export async function uploadDocumentAction(formData: FormData) {
  const clientId = formData.get("clientId") as string;
  const name = formData.get("name") as string;
  const url = formData.get("url") as string;
  const category = formData.get("category") as string;

  try {
    await db.insert(documents).values({
      clientId,
      name,
      url,
      category,
      fileType: name.split('.').pop() || 'unknown',
    });

    revalidatePath("/documents");
    return { success: true };
  } catch (error) {
    return { success: false, error: "Database save failed" };
  }
}

export async function saveDocument(data: {
  name: string;
  url: string;
  clientId: string;
  category: string;
}) {
  try {
    await db.insert(documents).values({
      name: data.name,
      url: data.url,
      clientId: data.clientId,
      category: data.category,
      uploadDate: new Date(),
      fileType: data.name.split('.').pop() || 'unknown',
    });

    // This clears the cache so the list updates instantly
    revalidatePath("/documents"); 
    return { success: true };
  } catch (error) {
    console.error("Database Error:", error);
    return { success: false };
  }
}