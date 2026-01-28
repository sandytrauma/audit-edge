"use client";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { 
  ShieldCheck, Lock, Send, CheckCircle, 
  ChevronRight, Star, Trophy, Clock, 
  BarChart3, Landmark, Scale 
} from "lucide-react";
import { submitInquiry } from "@/lib/actions/inquiry";
import Link from "next/link";

export default function UnifiedLanding() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  async function handleInquiry(formData: FormData) {
    const res = await submitInquiry(formData);
    if (res.success) {
      setIsSubmitted(true);
    } else {
      alert(res.error);
    }
  }

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2 bg-white">
      {/* LEFT SIDE: Marketing & Inquiry */}
      <div className="p-8 md:p-16 flex flex-col bg-slate-50 overflow-y-auto max-h-screen custom-scrollbar">
        <div className="max-w-xl mx-auto lg:mx-0 space-y-12">
          {/* Brand Identity */}
          <div className="flex items-center gap-2 text-blue-600 font-bold text-2xl tracking-tighter">
            <ShieldCheck size={32} /> AuditEdge
          </div>

          {/* Hero Content */}
          <div className="space-y-4">
            <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 leading-tight">
              Precision Auditing. <br />
              <span className="text-blue-600">Compliance Simplified.</span>
            </h1>
            <p className="text-lg text-slate-600 leading-relaxed">
              Trusted by 100+ businesses to navigate the complexities of GST, Tax Audits, and Corporate Governance.
            </p>
          </div>

          {/* Why Choose Us Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="space-y-2">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600">
                <Clock size={20} />
              </div>
              <h3 className="font-bold text-slate-900">Zero Late Fees</h3>
              <p className="text-sm text-slate-500">Proactive deadline management ensures you never miss a compliance date.</p>
            </div>
            <div className="space-y-2">
              <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center text-emerald-600">
                <Trophy size={20} />
              </div>
              <h3 className="font-bold text-slate-900">Audit Ready</h3>
              <p className="text-sm text-slate-500">Digital-first documentation makes your statutory audits seamless and stress-free.</p>
            </div>
          </div>

          {/* Services Offered List */}
          <div className="space-y-4 pt-4 border-t border-slate-200">
            <h3 className="text-sm font-bold uppercase tracking-widest text-slate-400">Our Core Expertise</h3>
            <div className="grid grid-cols-1 gap-3">
              {[
                { label: "GST Compliance & Annual Returns", icon: <BarChart3 size={16} /> },
                { label: "Income Tax & Tax Audit (44AB)", icon: <Landmark size={16} /> },
                { label: "ROC Filing & Company Formation", icon: <Scale size={16} /> },
              ].map((service, i) => (
                <div key={i} className="flex items-center gap-3 p-3 bg-white rounded-xl shadow-sm border border-slate-100">
                  <div className="text-blue-600">{service.icon}</div>
                  <span className="text-sm font-medium text-slate-700">{service.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Inquiry Form Section */}
          <div className="pt-8 space-y-6">
            <div className="space-y-2">
              <h2 className="text-2xl font-bold text-slate-900">Start Your Consultation</h2>
              <p className="text-slate-500">Submit your details and an associate will contact you.</p>
            </div>

            {isSubmitted ? (
              <div className="bg-emerald-50 border border-emerald-100 p-6 rounded-2xl space-y-2">
                <CheckCircle className="text-emerald-500" />
                <h3 className="font-bold text-emerald-900">Inquiry Received!</h3>
                <p className="text-emerald-700 text-sm">We'll reach out to your email shortly.</p>
                <Button variant="link" onClick={() => setIsSubmitted(false)} className="p-0 h-auto text-emerald-800 underline">Send another</Button>
              </div>
            ) : (
              <form action={handleInquiry} className="space-y-4" suppressHydrationWarning>
                <input name="name" placeholder="Full Name" className="w-full p-4 border rounded-xl bg-white shadow-sm focus:ring-2 ring-blue-100 outline-none transition-all" required suppressHydrationWarning />
                <input name="email" type="email" placeholder="Email Address" className="w-full p-4 border rounded-xl bg-white shadow-sm focus:ring-2 ring-blue-100 outline-none transition-all" required suppressHydrationWarning />
                <select name="service" className="w-full p-4 border rounded-xl bg-white shadow-sm appearance-none cursor-pointer" required suppressHydrationWarning>
                  <option value="">Select Service Type</option>
                  <option value="GST">GST Registration / GSTR Filing</option>
                  <option value="IncomeTax">Income Tax (ITR) / TDS</option>
                  <option value="Audit">Statutory / Internal Audit</option>
                  <option value="Other">Other Advisory</option>
                </select>
                <textarea name="message" placeholder="Briefly describe your requirements..." className="w-full p-4 border rounded-xl bg-white shadow-sm focus:ring-2 ring-blue-100 outline-none transition-all" rows={3} suppressHydrationWarning />
                <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white py-7 rounded-xl font-bold text-lg shadow-lg shadow-blue-100">
                  <Send size={20} className="mr-2"/> Request Call Back
                </Button>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* RIGHT SIDE: Admin Login */}
<div className="flex items-center justify-center p-8 bg-white border-l border-slate-100">
  <div className="w-full max-w-sm space-y-8 text-center">
    <div className="space-y-3">
      <div className="mx-auto w-14 h-14 bg-slate-900 rounded-2xl flex items-center justify-center text-white shadow-xl">
        <Lock size={24} />
      </div>
      <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Partner Portal</h2>
      <p className="text-sm text-slate-400">Restricted access for CA & Staff only.</p>
    </div>

    <div className="p-1 bg-slate-50 rounded-2xl border border-slate-100">
       {/* Use Link to navigate to your auth/login route */}
       <Link href="/login" className="w-full">
         <Button 
           variant="outline" 
           className="w-full bg-white text-slate-900 border border-slate-200 hover:bg-slate-50 py-6 rounded-xl font-bold shadow-sm transition-all active:scale-95"
         >
           Log in to AuditEdge
         </Button>
       </Link>
    </div>
    
    <p className="text-xs text-slate-400">
      For security reasons, multiple failed attempts will lock your IP address.
    </p>
  </div>
</div>
    </div>
  );
}