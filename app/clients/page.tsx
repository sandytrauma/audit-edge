import { getClients } from "@/lib/actions/clients";
import { AddClientSheet } from "@/components/shared/AddClientSheet";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { Building2, User2, Mail, CreditCard, ArrowUpRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import Link from "next/link";

export default async function ClientsPage() {
  const allClients = await getClients();

  return (
    <div className="p-6 md:p-10 space-y-6">
      {/* Page Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Clients List</h1>
          <p className="text-slate-500 font-medium">View and manage all entity registrations.</p>
        </div>
        <AddClientSheet />
      </div>

      {/* Table Card */}
      <Card className="border-none shadow-sm overflow-hidden bg-white">
        <CardContent className="p-0">
          <Table>
            <TableHeader className="bg-slate-50/80">
              <TableRow>
                <TableHead className="py-4 font-bold text-slate-700">Business Name</TableHead>
                <TableHead className="font-bold text-slate-700">Contact Person</TableHead>
                <TableHead className="font-bold text-slate-700">Identity (PAN)</TableHead>
                <TableHead className="font-bold text-slate-700">Email Address</TableHead>
                <TableHead className="text-right font-bold text-slate-700 px-6">Action</TableHead>
              </TableRow>
            </TableHeader>
            
            <TableBody>
              {allClients.map((client) => (
                <TableRow key={client.id} className="hover:bg-slate-50/50 transition-colors group">
                  <TableCell className="py-4">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-blue-50 text-blue-600 rounded-lg group-hover:bg-blue-600 group-hover:text-white transition-colors">
                        <Building2 size={16} />
                      </div>
                      <span className="font-bold text-slate-900">{client.businessName}</span>
                    </div>
                  </TableCell>
                  
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <User2 className="text-slate-400 h-4 w-4" />
                      <span className="text-slate-700 font-medium">{client.contactPerson}</span>
                    </div>
                  </TableCell>
                  
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <CreditCard className="text-slate-400 h-4 w-4" />
                      <span className="font-mono text-sm font-semibold uppercase text-slate-600 tracking-wider">
                        {client.panNumber}
                      </span>
                    </div>
                  </TableCell>
                  
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Mail className="text-slate-400 h-4 w-4" />
                      <span className="text-slate-600">{client.contactEmail}</span>
                    </div>
                  </TableCell>
                  
                  <TableCell className="text-right px-6">
                    <Link href={`/clients/${client.id}`}>
                      <button className="inline-flex items-center gap-2 text-xs font-bold text-blue-600 px-4 py-2 bg-blue-50 hover:bg-blue-600 hover:text-white rounded-lg transition-all active:scale-95">
                        View Profile
                        <ArrowUpRight size={14} />
                      </button>
                    </Link>
                  </TableCell>
                </TableRow>
              ))}

              {/* Empty State */}
              {allClients.length === 0 && (
                <TableRow>
                  <TableCell colSpan={5} className="h-48 text-center">
                    <div className="flex flex-col items-center justify-center space-y-2">
                      <p className="text-slate-400 italic font-medium">No clients found in your database.</p>
                      <p className="text-xs text-slate-300">Click the "New Client" button to add your first record.</p>
                    </div>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}