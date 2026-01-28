"use client";

import { useState } from "react";
import { createFirstAdmin } from "@/lib/actions/auth";
import { motion } from "framer-motion";
import { Database, ShieldCheck, Loader2, CheckCircle2, AlertTriangle, ArrowRight } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function SetupPage() {
  const [status, setStatus] = useState<{ type: "idle" | "loading" | "success" | "error"; message: string }>({
    type: "idle",
    message: "",
  });

  const handleSetup = async () => {
    setStatus({ type: "loading", message: "Connecting to Neon DB..." });
    
    try {
      const res = await createFirstAdmin();
      if (res.success) {
        setStatus({ type: "success", message: "Master Admin account initialized successfully!" });
      } else {
        setStatus({ type: "error", message: res.error || "Initialization failed." });
      }
    } catch (err) {
      setStatus({ type: "error", message: "Could not connect to database. Check your DATABASE_URL." });
    }
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#F8FAFC] p-4">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md rounded-3xl bg-white p-8 shadow-xl border border-slate-100"
      >
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-900 text-white shadow-lg">
            <Database size={28} />
          </div>
          <h1 className="text-2xl font-bold text-slate-900">System Initialization</h1>
          <p className="text-sm text-slate-500 mt-2">
            Configure your AuditEdge environment and create the primary administrator.
          </p>
        </div>

        <div className="space-y-6">
          <div className="rounded-2xl border border-slate-100 bg-slate-50 p-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3 ml-1">Default Credentials</h3>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-slate-500">Email:</span>
                <span className="font-mono font-bold text-slate-900">admin@auditedge.com</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-500">Password:</span>
                <span className="font-mono font-bold text-slate-900">admin123</span>
              </div>
            </div>
          </div>

          {status.type === "success" ? (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
              <div className="flex items-center gap-3 rounded-xl bg-emerald-50 p-4 text-emerald-700 border border-emerald-100">
                <CheckCircle2 size={20} />
                <p className="text-sm font-bold">{status.message}</p>
              </div>
              <Link href="/login" className="block">
                <Button className="w-full bg-slate-900 hover:bg-slate-800 text-white rounded-xl py-6 flex gap-2">
                  Go to Login <ArrowRight size={18} />
                </Button>
              </Link>
            </motion.div>
          ) : (
            <div className="space-y-4">
              {status.type === "error" && (
                <div className="flex items-center gap-3 rounded-xl bg-red-50 p-4 text-red-700 border border-red-100">
                  <AlertTriangle size={20} />
                  <p className="text-sm font-bold">{status.message}</p>
                </div>
              )}
              
              <Button 
                onClick={handleSetup} 
                disabled={status.type === "loading"}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white rounded-xl py-6 font-bold shadow-lg shadow-blue-100"
              >
                {status.type === "loading" ? (
                  <Loader2 className="animate-spin" />
                ) : (
                  "Initialize Database & Admin"
                )}
              </Button>
            </div>
          )}
        </div>

        <p className="mt-8 text-center text-xs text-slate-400">
          Ensure your <code className="bg-slate-100 px-1 rounded text-slate-600">.env.local</code> is correctly configured before clicking.
        </p>
      </motion.div>
    </div>
  );
}