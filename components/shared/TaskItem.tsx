"use client";

import { CheckCircle2, Clock, Calendar, AlertTriangle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { toggleTaskStatus } from "@/lib/actions/tasks";
import { useState } from "react";
import { cn } from "@/lib/utils";

export function TaskItem({ task, clientId }: { task: any; clientId: string }) {
  const [loading, setLoading] = useState(false);

  // Logic: Is the due date within the next 7 days?
  const today = new Date();
  const dueDate = new Date(task.dueDate);
  const diffTime = dueDate.getTime() - today.getTime();
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  const isNearDue = diffDays <= 7 && diffDays >= 0 && task.status === "pending";

  const handleToggle = async () => {
    setLoading(true);
    await toggleTaskStatus(task.id, task.status, clientId);
    setLoading(false);
  };

  return (
    <Card className={cn(
      "border-none shadow-sm transition-all bg-white overflow-hidden",
      isNearDue && "ring-2 ring-red-500 bg-red-50/30"
    )}>
      <CardContent className="p-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button 
            onClick={handleToggle}
            disabled={loading}
            className={cn(
              "transition-transform active:scale-90",
              task.status === 'completed' ? 'text-emerald-500' : 'text-slate-300 hover:text-blue-500'
            )}
          >
            <CheckCircle2 size={28} fill={task.status === 'completed' ? "currentColor" : "none"} />
          </button>
          
          <div>
            <p className={cn("font-bold text-slate-900", task.status === 'completed' && "line-through text-slate-400")}>
              {task.title}
            </p>
            <div className="flex items-center gap-3 mt-1">
              <p className="text-xs text-slate-500 flex items-center gap-1">
                <Calendar size={12} /> {dueDate.toLocaleDateString('en-IN')}
              </p>
              {isNearDue && (
                <span className="flex items-center gap-1 text-[10px] font-bold text-red-600 animate-pulse bg-red-100 px-2 py-0.5 rounded">
                  <AlertTriangle size={10} /> DUE IN {diffDays} DAYS
                </span>
              )}
            </div>
          </div>
        </div>

        <Badge variant={task.status === 'completed' ? 'default' : 'outline'} className="capitalize">
          {task.status}
        </Badge>
      </CardContent>
    </Card>
  );
}