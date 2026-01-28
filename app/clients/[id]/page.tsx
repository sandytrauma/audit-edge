import { getClientById } from "@/lib/actions/clients";
import { AddTaskModal } from "@/components/shared/AddTaskModal";
import { TaskItem } from "@/components/shared/TaskItem"; // 1. Added this import
import { Building2, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";

export default async function ClientDetailPage({ params }: { params: { id: string } }) {
  const { id } = await params;
  const data = await getClientById(id);

  if (!data || !data.client) return notFound();
  const { client, tasks } = data;

  return (
    <div className="p-6 md:p-10 space-y-8">
      <div className="flex justify-between items-end">
        <div className="space-y-4">
          <Link href="/clients" className="inline-flex items-center gap-2 text-sm text-slate-500 hover:text-blue-600">
            <ArrowLeft size={16} /> Directory
          </Link>
          <h1 className="text-3xl font-bold text-slate-900">{client.businessName}</h1>
        </div>
        <AddTaskModal clientId={id} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-4">
          <h2 className="text-xl font-bold text-slate-800">Compliance Roadmap</h2>
          <div className="grid gap-3">
            {tasks.length > 0 ? (
              tasks.map((task) => (
                // 2. Updated to use the TaskItem component
                <TaskItem key={task.id} task={task} clientId={id} />
              ))
            ) : (
              <div className="p-10 border-2 border-dashed rounded-3xl text-center text-slate-400">
                No tasks assigned yet.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}