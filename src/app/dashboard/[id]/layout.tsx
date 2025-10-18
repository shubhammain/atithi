

import { weddingProjects, plannerUsers } from "@/lib/data";
import { notFound } from "next/navigation";
import DashboardSidebar from "@/components/dashboard/DashboardSidebar";
import { SidebarProvider, SidebarTrigger, SidebarInset } from "@/components/ui/sidebar";
import { ReactNode } from "react";
import DraggableAIPlannerAgent from "@/components/dashboard/overview/AIPlannerAssistant";
import { useAuth } from "@/context/AuthContext";
import { cookies } from "next/headers";

export default function WeddingManagementLayout({
  params,
  children,
}: {
  params: { id: string };
  children: ReactNode;
}) {
  const project = weddingProjects.find((p) => p.id === params.id);

  if (!project) {
    notFound();
  }

  // We can't use useAuth() in server components, so we can't easily get the logged in planner.
  // This is a placeholder for a real auth system. For now, we'll just show the admin user.
  const planner = plannerUsers[0];

  return (
    <SidebarProvider>
      <DashboardSidebar />
      <SidebarInset>
        <div className="p-4 md:p-8">
          <div className="flex items-center gap-4 mb-8">
            <SidebarTrigger className="md:hidden" />
            <div>
              <h1 className="text-2xl md:text-3xl font-bold font-headline">
                {project.coupleNames}
              </h1>
              <p className="text-muted-foreground text-sm md:text-base">
                Managing your wedding event.
              </p>
            </div>
          </div>
          {children}
        </div>
        <DraggableAIPlannerAgent />
      </SidebarInset>
    </SidebarProvider>
  );
}
