"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { LayoutDashboard, Users, Calendar, FileText, Settings, ChevronLeft, LogOut, ShieldCheck, Calendar1Icon, ChevronRight } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";
import { cn } from "@/lib/utils";

const menuItems = [
  { icon: LayoutDashboard, label: "Overview", href: "/" },
  { icon: Users, label: "Clients", href: "/clients" },
    { icon: ChevronRight, label: "Convirsions", href: "/convirsions" },
  { icon: Calendar1Icon, label: "Deadlines", href: "/deadlines" },
  { icon: FileText, label: "Documents", href: "/documents" },
  { icon: Settings, label: "Settings", href: "/settings" },
];

export function Sidebar() {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const pathname = usePathname();

  return (
    <motion.div
      animate={{ width: isCollapsed ? 80 : 280 }}
      className="relative flex flex-col h-screen bg-white border-r border-slate-200 p-4 shrink-0 z-20"
    >
      <button 
        onClick={() => setIsCollapsed(!isCollapsed)}
        className="absolute -right-3 top-10 bg-blue-600 text-white rounded-full p-1 shadow-md z-50"
      >
        <ChevronLeft className={cn("w-4 h-4 transition-transform", isCollapsed && "rotate-180")} />
      </button>

      <div className="flex items-center gap-3 px-2 mb-10">
        <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center shrink-0">
          <ShieldCheck className="text-white w-6 h-6" />
        </div>
        {!isCollapsed && <span className="font-bold text-xl text-slate-900">AuditEdge</span>}
      </div>

      <nav className="flex-1 space-y-1">
        {menuItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link key={item.label} href={item.href} className={cn(
              "flex items-center gap-4 p-3 rounded-xl transition-all",
              isActive ? "bg-blue-50 text-blue-600" : "text-slate-600 hover:bg-slate-50"
            )}>
              <item.icon className="w-6 h-6 shrink-0" />
              {!isCollapsed && <span className="font-medium">{item.label}</span>}
            </Link>
          );
        })}
      </nav>

      <div className="pt-4 border-t border-slate-100">
        <button onClick={() => signOut()} className="flex w-full items-center gap-4 p-3 text-slate-500 hover:text-red-600">
          <LogOut className="w-6 h-6" />
          {!isCollapsed && <span className="font-medium">Sign Out</span>}
        </button>
      </div>
    </motion.div>
  );
}