"use client";

import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Plus, Loader2 } from "lucide-react";
import { createTask } from "@/lib/actions/tasks";

export function AddTaskModal({ clientId }: { clientId: string }) {
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    
    const formData = new FormData(e.currentTarget);
    const res = await createTask({
      clientId,
      title: formData.get("title") as string,
      dueDate: formData.get("dueDate") as string,
    });
    
    if (res.success) setOpen(false);
    setLoading(false);
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" className="gap-2 border-blue-200 text-blue-600 hover:bg-blue-50">
          <Plus size={16} /> Assign Compliance Task
        </Button>
      </DialogTrigger>
      <DialogContent className="bg-white">
        <DialogHeader>
          <DialogTitle>New Compliance Task</DialogTitle>
        </DialogHeader>
        <form onSubmit={onSubmit} className="space-y-4 pt-4">
          <div className="space-y-1">
            <label className="text-sm font-semibold text-slate-700">Task Title</label>
            <input name="title" placeholder="e.g. GST GSTR-3B Filing" required className="w-full p-2 border rounded-lg" />
          </div>
          <div className="space-y-1">
            <label className="text-sm font-semibold text-slate-700">Due Date</label>
            <input name="dueDate" type="date" required className="w-full p-2 border rounded-lg" />
          </div>
          <Button type="submit" disabled={loading} className="w-full bg-blue-600 text-white font-bold">
            {loading ? <Loader2 className="animate-spin" /> : "Assign Task"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}