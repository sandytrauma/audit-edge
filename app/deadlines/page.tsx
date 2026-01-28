import { getDeadlines, seedStatutoryRules } from "@/lib/actions/deadlines";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar as CalendarIcon, ShieldAlert, AlertCircle, RefreshCcw, CheckCircle2 } from "lucide-react";
import { format, isToday, isWithinInterval, addDays, differenceInDays } from "date-fns";
import { DeployButton } from "@/components/dashboard/DeployButton";
import { toggleTaskStatus } from "@/lib/actions/tasks";

type DeadlineStats = {
  percent: number;
  completed: number;
  total: number;
};

type DeadlineItem = {
  id: string;
  clientName: string;
  isStatutory: boolean;
  clientId: string | null;
  title: string;
  status: string | null;
  dueDate: Date | null;
  createdAt: Date | null;
  description?: string;
  stats?: DeadlineStats;
};

export default async function DeadlinesPage() {
  const rawDeadlines = await getDeadlines();
  
  const deadlines: DeadlineItem[] = (rawDeadlines || []).map((item: any) => ({
    id: item.id,
    clientName: item.clientName || "General",
    isStatutory: !!item.isStatutory,
    clientId: item.clientId ?? null,
    title: item.title,
    status: item.status ?? "pending",
    dueDate: item.dueDate ? new Date(item.dueDate) : null,
    createdAt: item.createdAt ? new Date(item.createdAt) : null,
    description: item.description ?? undefined,
    stats: item.stats ?? undefined,
  }));

  return (
    <div className="p-6 md:p-10 bg-slate-50 min-h-screen">
      <div className="max-w-5xl mx-auto space-y-8">
        <header className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Compliance Calendar</h1>
            <p className="text-slate-500 font-medium">Monitoring statutory filings and client obligations.</p>
          </div>
          <form action={async () => {
            "use server";
            await seedStatutoryRules();
          }}>
            <Button variant="ghost" size="sm" className="text-slate-400 hover:text-slate-600">
              <RefreshCcw size={14} className="mr-2" /> Sync Master
            </Button>
          </form>
        </header>

        <div className="grid gap-6">
          {deadlines.length > 0 ? (
            deadlines.map((item) => {
              if (!item.dueDate) return null;
              const dateObj = item.dueDate;
              const isStatutory = item.isStatutory;
              const isCompleted = item.status === "completed";
              
              const daysLeft = differenceInDays(dateObj, new Date());
              const isUrgent = isStatutory && item.stats && daysLeft <= 2 && item.stats.percent < 50;

              return (
                <Card 
                  key={item.id} 
                  className={`border-none shadow-sm transition-all ${
                    isStatutory ? "ring-1 ring-blue-500/20" : "bg-white"
                  } ${isCompleted ? "opacity-60 grayscale-[0.5]" : ""}`}
                >
                  <div className="flex">
                    {/* Date Column */}
                    <div className={`w-24 md:w-32 flex flex-col items-center justify-center border-r p-4 ${
                      isStatutory ? "bg-blue-600 text-white" : "bg-white text-slate-900"
                    }`}>
                      <span className="text-[10px] uppercase font-bold opacity-70">{format(dateObj, "MMM")}</span>
                      <span className="text-3xl font-black">{format(dateObj, "dd")}</span>
                    </div>

                    <CardContent className={`flex-1 p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 ${
                      isStatutory ? "bg-blue-50/20" : "bg-white"
                    }`}>
                      <div className="space-y-3 flex-1">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2 flex-wrap">
                            <Badge variant="outline" className="text-[10px] font-bold">
                              {isStatutory ? "Statutory" : "Client Task"}
                            </Badge>
                            <h3 className={`font-bold text-slate-900 ${isCompleted ? "line-through" : ""}`}>
                              {item.title}
                            </h3>
                          </div>
                          <p className="text-sm text-slate-500 font-medium">
                            {item.clientName}
                          </p>
                        </div>

                        {/* Progress Bar for Statutory items */}
                        {isStatutory && item.stats && (
                          <div className="max-w-xs space-y-1">
                            <div className="h-1.5 w-full bg-blue-100 rounded-full">
                              <div className="h-full bg-blue-600 rounded-full transition-all" style={{ width: `${item.stats.percent}%` }} />
                            </div>
                            <p className="text-[10px] text-slate-400">{item.stats.percent}% Completed</p>
                          </div>
                        )}
                      </div>

                      <div className="flex items-center gap-4">
                        {isStatutory ? (
                          <DeployButton title={item.title} dueDate={dateObj} description={item.description || ""} />
                        ) : (
                          /* UPDATED MANAGE BUTTON AS TOGGLE */
                          <form action={async () => {
                            "use server";
                            if (item.id && item.clientId) {
                              await toggleTaskStatus(item.id, item.status || "pending", item.clientId);
                            }
                          }}>
                            <Button 
                              variant={isCompleted ? "ghost" : "outline"} 
                              size="sm" 
                              className={`rounded-xl font-bold ${isCompleted ? "text-green-600" : "border-slate-200"}`}
                            >
                              {isCompleted ? <CheckCircle2 size={18} /> : "Mark Done"}
                            </Button>
                          </form>
                        )}
                      </div>
                    </CardContent>
                  </div>
                </Card>
              );
            })
          ) : (
            <div className="text-center py-20 bg-white rounded-3xl border-2 border-dashed">
              <CalendarIcon size={48} className="mx-auto text-slate-200 mb-4" />
              <Button onClick={() => seedStatutoryRules()}>Initialize Master</Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}