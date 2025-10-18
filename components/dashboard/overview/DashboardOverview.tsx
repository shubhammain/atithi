
"use client";

import { initialGuests, weddingProjects, initialVendors, initialTasks } from "@/lib/data";
import { useParams } from "next/navigation";
import BudgetStatus from "./BudgetStatus";
import GuestBreakdown from "./GuestBreakdown";
import RSVPSummary from "./RSVPSummary";
import UpcomingTasks from "./UpcomingTasks";
import { useAuth } from "@/context/AuthContext";
import { useMemo } from "react";

export default function DashboardOverview() {
    const params = useParams();
    const { plannerDepartment } = useAuth();
    const project = weddingProjects.find(p => p.id === params.id);

    const filteredVendors = useMemo(() => {
        if (plannerDepartment === 'Admin' || plannerDepartment === 'Vendors & Budget') {
            if (plannerDepartment === 'Admin') return initialVendors;
            // A non-admin vendor manager would see all vendor items
            return initialVendors;
        }
        // Other departments see only vendors related to them
        return initialVendors.filter(v => v.department === plannerDepartment);
    }, [plannerDepartment]);

    const filteredTasks = useMemo(() => {
        if (plannerDepartment === 'Admin') {
            return initialTasks;
        }
        return initialTasks.filter(t => t.department === plannerDepartment);
    }, [plannerDepartment]);

    const totalGuests = initialGuests.reduce((acc, guest) => acc + 1 + guest.accompanyingGuests.length, 0);

    const budgetData = {
        total: project?.budget || 0,
        spent: filteredVendors.reduce((acc, vendor) => acc + vendor.amountPaid, 0),
    };
    
    const totalBudgetData = {
         total: project?.budget || 0,
        spent: initialVendors.reduce((acc, vendor) => acc + vendor.amountPaid, 0),
    }

    if (!project) {
        return null;
    }

    return (
        <div className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <RSVPSummary guestData={initialGuests} totalGuests={totalGuests} />
                <GuestBreakdown guestData={initialGuests} />
                <BudgetStatus data={plannerDepartment === 'Admin' ? totalBudgetData : budgetData} projectId={project.id} department={plannerDepartment}/>
            </div>
             <UpcomingTasks tasks={filteredTasks} />
        </div>
    );
}
