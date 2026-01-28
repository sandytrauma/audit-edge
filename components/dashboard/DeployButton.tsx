"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { deployStatutoryTask } from "@/lib/actions/tasks";
import { Loader2, Rocket } from "lucide-react";

// Note: If you have a toast library like Sonner installed, you can use it here
// import { toast } from "sonner";

interface DeployButtonProps {
  title: string;
  dueDate: Date;
  description: string;
}

export function DeployButton({ title, dueDate, description }: DeployButtonProps) {
  const [loading, setLoading] = useState(false);

  async function handleDeploy() {
    // Basic browser confirmation to prevent accidental clicks
    const confirmed = confirm(
      `Are you sure? This will create a specific task for ALL active clients for "${title}".`
    );
    
    if (!confirmed) return;
    
    setLoading(true);
    try {
      const res = await deployStatutoryTask(title, dueDate, description);
      
      if (res.success) {
        alert(`Success! Created ${res.count} tasks for your clients.`);
        // If using sonner: toast.success(`Deployed ${res.count} tasks!`);
      } else {
        alert(res.error || "Failed to deploy tasks.");
      }
    } catch (error) {
      alert("An unexpected error occurred.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <Button 
      onClick={handleDeploy}
      disabled={loading}
      className="bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold shadow-md shadow-blue-100 transition-all active:scale-95"
    >
      {loading ? (
        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
      ) : (
        <Rocket className="mr-2 h-4 w-4" />
      )}
      {loading ? "Deploying..." : "Deploy to All Clients"}
    </Button>
  );
}