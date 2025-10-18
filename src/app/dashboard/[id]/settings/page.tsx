
"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import { weddingProjects, plannerUsers } from "@/lib/data";
import type { WeddingProject, PlannerUser } from "@/lib/types";
import ProjectSettingsForm from "@/components/dashboard/settings/ProjectSettingsForm";
import PlannerProfileForm from "@/components/dashboard/settings/PlannerProfileForm";
import { useAuth } from "@/context/AuthContext";
import { useToast } from "@/hooks/use-toast";

export default function SettingsPage() {
  const params = useParams();
  const { plannerId, plannerDepartment } = useAuth();
  const { toast } = useToast();

  const [project, setProject] = useState<WeddingProject | undefined>(
    weddingProjects.find((p) => p.id === params.id)
  );

  const [planner, setPlanner] = useState<PlannerUser | undefined>(
    plannerUsers.find((p) => p.id === plannerId)
  );

  const handleProjectSave = (updatedProjectData: WeddingProject) => {
    // In a real app, this would be an API call.
    // For now, we update the mock data source.
    const projectIndex = weddingProjects.findIndex(p => p.id === updatedProjectData.id);
    if (projectIndex !== -1) {
        weddingProjects[projectIndex] = updatedProjectData;
    }
    setProject(updatedProjectData);
    toast({
      title: "Project Saved",
      description: "Your wedding project details have been updated.",
    });
  };

  const handlePlannerSave = (updatedPlannerData: PlannerUser) => {
    const plannerIndex = plannerUsers.findIndex(p => p.id === updatedPlannerData.id);
    if (plannerIndex !== -1) {
        plannerUsers[plannerIndex] = updatedPlannerData;
    }
    setPlanner(updatedPlannerData);
     toast({
      title: "Profile Updated",
      description: "Your personal information has been saved.",
    });
  };

  if (!project || !planner) {
    return <div>Loading...</div>;
  }

  const isAdmin = plannerDepartment === 'Admin';

  return (
    <div className="space-y-8">
       <div>
        <h2 className="text-2xl font-bold font-headline">Settings</h2>
        <p className="text-muted-foreground">
          Manage settings for the wedding project and your planner profile.
        </p>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        {isAdmin && <ProjectSettingsForm project={project} onSave={handleProjectSave} />}
        <PlannerProfileForm planner={planner} onSave={handlePlannerSave} />
      </div>
    </div>
  );
}
