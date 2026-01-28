import { auth } from "@/lib/auth";
import DashboardMain from "@/components/dashboard/DashboardMain";
import UnifiedLanding from "@/components/landing/UnifiedLandingPage";

export default async function Page() {
  const session = await auth();

  // If no session, show the public landing/login page
  if (!session) {
    return <UnifiedLanding />;
  }

  // If session exists, show the CA Dashboard
  return <DashboardMain user={session.user} />;
}