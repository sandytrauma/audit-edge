import { getDashboardData } from "@/lib/actions/dashboard";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle } from "lucide-react";

export default async function ConversionsPage() {
  const data = await getDashboardData();
  const conversions = data?.conversions || [];

  return (
    <div className="p-10 space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Conversions</h1>
        <p className="text-slate-500">History of contacted leads and successfully onboarded clients.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {conversions.map((item: any) => (
          <Card key={item.id} className="border-none shadow-sm ring-1 ring-slate-100">
            <CardContent className="pt-6">
              <div className="flex justify-between items-start mb-4">
                <div className="w-10 h-10 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center">
                  <CheckCircle size={20} />
                </div>
                <Badge className="bg-emerald-100 text-emerald-700 hover:bg-emerald-100">Converted</Badge>
              </div>
              <h3 className="font-bold text-lg">{item.name}</h3>
              <p className="text-sm text-slate-500 mb-4">{item.email}</p>
              <div className="text-xs text-slate-400">
                Service: <span className="text-slate-900 font-medium">{item.service}</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}