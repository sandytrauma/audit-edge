"use client";

import { useEffect, useState } from "react";
import { Users, AlertCircle, TrendingUp, FileCheck, Loader2, LogOut, Mail } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { getDashboardData } from "@/lib/actions/dashboard";
import { AddClientSheet } from "@/components/shared/AddClientSheet";
import { signOut } from "next-auth/react";
import { InquiryList } from "./InquiryList";

export default function DashboardMain({ user }: { user: any }) {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  // FIX: Clear stuck overlays and pointer-events from Radix/Shadcn transitions
  useEffect(() => {
    document.body.style.pointerEvents = "auto";
    document.body.style.overflow = "auto";
  }, []);

  useEffect(() => {
    async function init() {
      const response = await getDashboardData();
      if (response) setData(response);
      setLoading(false);
    }
    init();
  }, []);

  if (loading) return (
    <div className="flex h-screen w-full items-center justify-center">
      <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
    </div>
  );

  // Stats definition - Including the real Inquiry Count from the server
  const stats = [
    { label: "Active Clients", value: data?.stats?.clients || 0, icon: Users, color: "text-blue-600", bg: "bg-blue-50" },
    { label: "Pending Tasks", value: data?.stats?.tasks || 0, icon: AlertCircle, color: "text-amber-600", bg: "bg-amber-50" },
    { label: "New Inquiries", value: data?.stats?.inquiryCount || 0, icon: Mail, color: "text-purple-600", bg: "bg-purple-50" },
    { label: "Completed Audits", value: "89", icon: FileCheck, color: "text-emerald-600", bg: "bg-emerald-50" },
  ];

  return (
    <div className="p-6 md:p-10 bg-slate-50 min-h-screen">
      {/* --- HEADER --- */}
      <header className="mb-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">AuditEdge Dashboard</h1>
          <p className="text-slate-500 font-medium text-sm">Welcome back, {user?.name || "Partner"}</p>
        </div>
        <div className="flex items-center gap-3">
          <AddClientSheet />
          <Button 
            variant="outline" 
            size="icon" 
            className="rounded-full border-slate-200 bg-white shadow-sm hover:bg-red-50 hover:text-red-600 transition-all"
            onClick={() => signOut({ callbackUrl: "/" })}
          >
            <LogOut size={18} />
          </Button>
        </div>
      </header>

      {/* --- STATS GRID --- */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        {stats.map((stat, i) => (
          <Card key={i} className="border-none shadow-sm bg-white">
            <CardContent className="p-6">
              <div className={`inline-flex rounded-xl p-3 ${stat.bg} ${stat.color} mb-4`}>
                <stat.icon size={24} />
              </div>
              <p className="text-sm font-semibold text-slate-500">{stat.label}</p>
              <p className="text-2xl font-bold text-slate-900">{stat.value}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* --- MAIN CONTENT GRID --- */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* LEFT: Priority Tasks Table (2 Columns wide) */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between px-2">
            <h3 className="text-lg font-bold text-slate-800 tracking-tight">Priority Tasks</h3>
            <Badge variant="outline" className="text-slate-400">Recent</Badge>
          </div>
          
          <Card className="border-none shadow-sm bg-white overflow-hidden">
            <CardContent className="p-0">
              <table className="w-full text-left">
                <thead className="bg-slate-50 text-[10px] uppercase font-bold text-slate-400">
                  <tr>
                    <th className="px-6 py-4 tracking-wider">Client</th>
                    <th className="px-6 py-4 tracking-wider">Task</th>
                    <th className="px-6 py-4 tracking-wider text-center">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {data?.recentTasks?.length > 0 ? (
                    data.recentTasks.map((task: any, i: number) => (
                      <tr key={i} className="text-sm hover:bg-slate-50/50 transition-colors group">
                        <td className="px-6 py-4 font-bold text-slate-900">{task.clientName}</td>
                        <td className="px-6 py-4 text-slate-600">{task.title}</td>
                        <td className="px-6 py-4 text-center">
                          <span className="bg-amber-100 text-amber-700 px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wide">
                            {task.status}
                          </span>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={3} className="px-6 py-10 text-center text-slate-400 italic">
                        No pending tasks found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </CardContent>
          </Card>
        </div>

        {/* RIGHT: Recent Inquiries (1 Column wide) */}
        <div className="space-y-4">
          <div className="flex items-center justify-between px-2">
            <h3 className="text-lg font-bold text-slate-800 tracking-tight flex items-center gap-2">
              New Inquiries
              <Badge className="bg-blue-600 hover:bg-blue-700">
                {data?.inquiries?.length || 0}
              </Badge>
            </h3>
          </div>
          
          <div className="max-h-[600px] overflow-y-auto pr-2 custom-scrollbar space-y-3">
            <InquiryList data={data?.inquiries || []} />
          </div>
        </div>
      </div>
    </div>
  );
}