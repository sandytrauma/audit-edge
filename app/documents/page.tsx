

import { getDocuments } from "@/lib/actions/documents";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { FileText, Download, Trash2, FolderOpen, Search } from "lucide-react";
import { format } from "date-fns";
import { Input } from "@/components/ui/input";
import { getClients } from "@/lib/actions/clients";
import { UploadModal } from "@/components/dashboard/UploadModal";


export default async function DocumentsPage() {
  const docs = await getDocuments();

  const clients = await getClients();

  return (
    <div className="p-6 md:p-10 bg-slate-50 min-h-screen">
      <div className="max-w-6xl mx-auto space-y-8">
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Document Vault</h1>
            <p className="text-slate-500 font-medium">Centralized repository for all client records.</p>
          </div>
          <UploadModal clients={clients} />
          
        </header>

        {/* Search & Filter Bar */}
        <div className="flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <Input className="pl-10 bg-white border-none shadow-sm rounded-xl" placeholder="Search by document or client name..." />
          </div>
          <div className="flex gap-2 overflow-x-auto pb-2">
            {["All", "GST", "Income Tax", "Audit", "Corporate"].map((cat) => (
              <Badge key={cat} variant="secondary" className="px-4 py-1 cursor-pointer hover:bg-white bg-slate-200/50 text-slate-600 border-none">
                {cat}
              </Badge>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {docs.length > 0 ? (
            docs.map((doc) => (
              <Card key={doc.id} className="border-none shadow-sm hover:shadow-md transition-all group bg-white">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="p-3 bg-blue-50 rounded-2xl text-blue-600">
                      <FileText size={24} />
                    </div>
                    <Badge className="bg-slate-100 text-slate-600 border-none uppercase text-[10px]">
                      {doc.category}
                    </Badge>
                  </div>
                  
                  <div className="space-y-1 mb-6">
                    <h3 className="font-bold text-slate-900 truncate" title={doc.name}>
                      {doc.name}
                    </h3>
                    <p className="text-xs text-slate-500 font-medium flex items-center gap-1">
                      <FolderOpen size={12} /> {doc.clientName}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-slate-50">
                    <span className="text-[10px] text-slate-400 font-bold uppercase">
                      {doc.uploadDate ? format(new Date(doc.uploadDate), "dd MMM yyyy") : ""}
                    </span>
                    <div className="flex gap-2">
                      <a href={doc.url} target="_blank" rel="noopener noreferrer">
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-400 hover:text-blue-600">
                          <Download size={16} />
                        </Button>
                      </a>
                      <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-400 hover:text-red-600">
                        <Trash2 size={16} />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))
          ) : (
            <div className="col-span-full py-20 bg-white rounded-3xl border-2 border-dashed border-slate-200 text-center">
              <FolderOpen size={48} className="mx-auto text-slate-200 mb-4" />
              <p className="text-slate-400">No documents found. Start by uploading client files.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}