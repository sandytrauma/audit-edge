"use client";

import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { saveDocument, uploadDocumentAction } from "@/lib/actions/documents";
import { Plus, Loader2, FileCheck, AlertCircle } from "lucide-react";
import { FileDropzone } from "@/components/dashboard/FileDropZone";

export function UploadModal({ clients }: { clients: any[] }) {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [fileData, setFileData] = useState<{ url: string; name: string } | null>(null);
  const [selectedClient, setSelectedClient] = useState("");
  const [category, setCategory] = useState("General");
  const [error, setError] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);

  async function handleSave() {
    if (!fileData || !selectedClient) {
      setError("Please select a client and upload a file.");
      return;
    }
    
    setLoading(true);
    setError(null);

    try {
      const formData = new FormData();
      formData.append("clientId", selectedClient);
      formData.append("name", fileData.name);
      formData.append("url", fileData.url);
      formData.append("category", category);

      const res = await uploadDocumentAction(formData);
      
      if (res.success) {
        setOpen(false);
        setFileData(null);
        setSelectedClient("");
      } else {
        setError(res.error || "Failed to save document record.");
      }
    } catch (err) {
      setError("An unexpected error occurred.");
    } finally {
      setLoading(false);
    }
  }

  const handleUploadSuccess = async (url: string, name: string) => {
    setIsUploading(true);
    
    const result = await saveDocument({
      name: name,
      url: url,
      clientId: selectedClient,
      category: category,
    });

    setIsUploading(false);

    if (result.success) {
      alert("Document saved to Vault!");
      // Logic to close modal here
    }
  };

  return (
    <Dialog open={open} onOpenChange={(val) => {
      setOpen(val);
      if (!val) {
        setFileData(null);
        setError(null);
      }
    }}>
      <DialogTrigger asChild>
        <Button className="bg-blue-600 hover:bg-blue-700 rounded-xl shadow-md shadow-blue-100 transition-all active:scale-95">
          <Plus size={18} className="mr-2" /> Upload Document
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[500px] rounded-3xl">
        <DialogHeader>
          <DialogTitle className="text-xl font-bold text-slate-900">Client Document Upload</DialogTitle>
          <FileDropzone onUploadComplete={handleUploadSuccess} />
        </DialogHeader>
        
        <div className="space-y-6 pt-4">
          {error && (
            <div className="p-3 bg-red-50 border border-red-100 rounded-xl flex items-center gap-2 text-sm text-red-600 font-medium">
              <AlertCircle size={16} /> {error}
            </div>
          )}

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label className="text-slate-600 font-bold text-xs uppercase ml-1">Client</Label>
              <Select onValueChange={setSelectedClient} value={selectedClient}>
                <SelectTrigger className="rounded-xl border-slate-200 bg-slate-50/50">
                  <SelectValue placeholder="Select Client" />
                </SelectTrigger>
                <SelectContent>
                  {clients.map(c => (
                    <SelectItem key={c.id} value={c.id}>{c.businessName}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label className="text-slate-600 font-bold text-xs uppercase ml-1">Category</Label>
              <Select onValueChange={setCategory} defaultValue="General">
                <SelectTrigger className="rounded-xl border-slate-200 bg-slate-50/50">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {["GST", "Income Tax", "Audit", "Corporate", "General"].map(cat => (
                    <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label className="text-slate-600 font-bold text-xs uppercase ml-1">File Attachment</Label>
            {!fileData ? (
              <FileDropzone onUploadComplete={(url: any, name: any) => setFileData({ url, name })} />
            ) : (
              <div className="flex items-center justify-between p-4 bg-blue-50/50 border border-blue-100 rounded-2xl">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-blue-600 rounded-lg text-white">
                    <FileCheck size={20} />
                  </div>
                  <div className="text-sm">
                    <p className="font-bold text-slate-900 truncate max-w-[200px]">{fileData.name}</p>
                    <p className="text-blue-600 font-medium text-xs">Ready for vault</p>
                  </div>
                </div>
                <Button 
                  size="sm" 
                  variant="ghost" 
                  className="text-slate-400 hover:text-red-500 font-bold" 
                  onClick={() => setFileData(null)}
                >
                  Change
                </Button>
              </div>
            )}
          </div>

          <Button 
            onClick={handleSave} 
            className="w-full bg-blue-600 hover:bg-blue-700 rounded-xl py-6 font-bold shadow-lg shadow-blue-100 transition-all active:scale-[0.98]" 
            disabled={loading || !fileData || !selectedClient}
          >
            {loading ? (
              <span className="flex items-center gap-2">
                <Loader2 className="animate-spin" size={20} /> Securing File...
              </span>
            ) : (
              "Finalize & Save to Vault"
            )}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}