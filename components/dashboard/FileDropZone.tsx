"use client";

import { UploadButton } from "@uploadthing/react";
import type { OurFileRouter } from "@/app/api/uploadthing/core";
import { UploadCloud } from "lucide-react"; // Import a nice icon

export function FileDropzone({ onUploadComplete }: { onUploadComplete: (url: string, name: string) => void }) {
  return (
    <div className="flex flex-col items-center justify-center w-full min-h-[220px] border-2 border-dashed border-slate-200 rounded-2xl bg-slate-50 p-6 transition-colors hover:bg-slate-100/50">
      <div className="flex flex-col items-center gap-2 mb-4">
        <div className="p-3 bg-blue-100 rounded-full">
          <UploadCloud className="w-6 h-6 text-blue-600" />
        </div>
        <p className="text-sm font-medium text-slate-700">Upload client documents</p>
        <p className="text-xs text-slate-400 text-center px-4">
          Select a PDF, Image, or Excel file (Max 16MB)
        </p>
      </div>

      <UploadButton<OurFileRouter, "clientDocument">
        endpoint="clientDocument"
        onClientUploadComplete={(res) => {
          if (res?.[0]) {
            onUploadComplete(res[0].url, res[0].name);
          }
        }}
        onUploadError={(error: Error) => {
          alert(`Upload failed: ${error.message}`);
        }}
        appearance={{
          button: "bg-blue-600 hover:bg-blue-700 text-sm font-semibold py-2 px-6 rounded-lg transition-all shadow-sm",
          allowedContent: "hidden" // Hides the default sub-text to keep it clean
        }}
      />
    </div>
  );
}