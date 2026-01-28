"use client";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Check, Calendar, Mail } from "lucide-react";
import { convertInquiry } from "@/lib/actions/inquiry";

export function InquiryList({ data }: { data: any[] }) {
  const [filterActive, setFilterActive] = useState(false);

  const filteredData = filterActive 
    ? data.filter(i => {
        const sevenDaysAgo = new Date();
        sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
        return new Date(i.createdAt) > sevenDaysAgo;
      })
    : data;

  return (
    <div className="space-y-4">
      <div className="flex justify-end">
        <Button 
          variant="ghost" 
          size="sm" 
          onClick={() => setFilterActive(!filterActive)}
          className={`text-[10px] h-7 ${filterActive ? 'text-blue-600 bg-blue-50' : 'text-slate-400'}`}
        >
          <Calendar size={12} className="mr-1" />
          {filterActive ? "Showing: Last 7 Days" : "Filter: All Time"}
        </Button>
      </div>

      {filteredData.map((lead) => (
        <div key={lead.id} className="p-4 bg-white border border-slate-100 rounded-2xl shadow-sm hover:border-blue-200 transition-all">
          <div className="flex justify-between items-start mb-2">
            <h4 className="font-bold text-slate-900 text-sm">{lead.name}</h4>
            <span className="text-[10px] text-slate-400">
              {new Date(lead.createdAt).toLocaleDateString()}
            </span>
          </div>
          <p className="text-xs text-slate-500 line-clamp-2 mb-3">{lead.message}</p>
          <div className="flex items-center justify-between mt-2 pt-2 border-t border-slate-50">
            <span className="text-[10px] font-medium text-blue-600 bg-blue-50 px-2 py-0.5 rounded">
              {lead.service}
            </span>
            <Button 
              size="sm" 
              variant="ghost" 
              className="h-8 text-emerald-600 hover:bg-emerald-50 gap-1 text-[11px]"
              onClick={() => convertInquiry(lead.id)}
            >
              <Check size={14} /> Done
            </Button>
          </div>
        </div>
      ))}
    </div>
  );
}