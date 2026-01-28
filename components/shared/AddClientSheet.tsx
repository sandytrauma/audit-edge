"use client";

import { useState } from "react";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Plus, Loader2 } from "lucide-react";
import { createClient } from "@/lib/actions/clients";

export function AddClientSheet() {
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    
    const formData = new FormData(e.currentTarget);
    const res = await createClient({
      businessName: formData.get("businessName") as string,
      contactPerson: formData.get("contactPerson") as string,
      contactEmail: formData.get("contactEmail") as string,
      panNumber: formData.get("panNumber") as string,
    });
    
    if (res.success) {
      setOpen(false);
    } else {
      alert(res.error);
    }
    setLoading(false);
  }

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button className="bg-blue-600 rounded-full hover:bg-blue-700">
          <Plus className="mr-2 h-4 w-4" /> New Client
        </Button>
      </SheetTrigger>
      <SheetContent className="w-[400px] sm:w-[540px] bg-white">
        <SheetHeader>
          <SheetTitle className="text-2xl font-bold">Register New Entity</SheetTitle>
        </SheetHeader>
        
        <form onSubmit={onSubmit} className="space-y-4 mt-8">
          <div className="space-y-1">
            <label className="text-sm font-semibold">Business Name</label>
            <input name="businessName" required className="w-full p-2.5 border rounded-xl bg-slate-50" />
          </div>
          
          <div className="space-y-1">
            <label className="text-sm font-semibold">Contact Person</label>
            <input name="contactPerson" required className="w-full p-2.5 border rounded-xl bg-slate-50" />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-sm font-semibold">PAN Number</label>
              <input name="panNumber" required maxLength={10} className="w-full p-2.5 border rounded-xl bg-slate-50 uppercase font-mono" />
            </div>
            <div className="space-y-1">
              <label className="text-sm font-semibold">Email</label>
              <input name="contactEmail" type="email" required className="w-full p-2.5 border rounded-xl bg-slate-50" />
            </div>
          </div>
          
          <Button type="submit" disabled={loading} className="w-full bg-blue-600 py-6 text-white font-bold mt-4 rounded-xl">
            {loading ? <Loader2 className="animate-spin" /> : "Confirm and Save"}
          </Button>
        </form>
      </SheetContent>
    </Sheet>
  );
}