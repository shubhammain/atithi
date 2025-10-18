
"use client";

import { useState } from 'react';
import { plannerUsers as initialPlanners } from '@/lib/data';
import type { PlannerUser } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { PlusCircle, Edit, Trash2 } from 'lucide-react';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import PlannerForm from './PlannerForm';

export default function ManageTeam() {
  const [planners, setPlanners] = useState<PlannerUser[]>(initialPlanners);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingPlanner, setEditingPlanner] = useState<PlannerUser | null>(null);
  const [deletingPlannerId, setDeletingPlannerId] = useState<string | null>(null);

  const handleAddNew = () => {
    setEditingPlanner(null);
    setIsFormOpen(true);
  };

  const handleEdit = (planner: PlannerUser) => {
    setEditingPlanner(planner);
    setIsFormOpen(true);
  };

  const handleDeleteInitiate = (plannerId: string) => {
    // For this prototype, we won't allow deleting the main admin user.
    if (plannerId === 'planner-1') {
      alert("Cannot delete the main admin account.");
      return;
    }
    setDeletingPlannerId(plannerId);
  };

  const handleDeleteConfirm = () => {
    if (deletingPlannerId) {
      setPlanners(prev => prev.filter(p => p.id !== deletingPlannerId));
      setDeletingPlannerId(null);
    }
  };

  const handleSave = (plannerToSave: PlannerUser) => {
    if (editingPlanner) {
      setPlanners(prev => prev.map(p => p.id === plannerToSave.id ? plannerToSave : p));
    } else {
      const newPlanner = {
        ...plannerToSave,
        id: `planner-${Date.now()}`,
        avatarUrl: `https://picsum.photos/seed/${Date.now()}/40/40`,
        password: 'password', // Default password for new users
      };
      setPlanners(prev => [...prev, newPlanner]);
    }
    setIsFormOpen(false);
    setEditingPlanner(null);
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between md:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold font-headline">Manage Team</h2>
          <p className="text-muted-foreground">
            Invite new planners and assign departments.
          </p>
        </div>
        <Button onClick={handleAddNew}>
          <PlusCircle className="mr-2 h-4 w-4" />
          Invite Planner
        </Button>
      </div>

      <div className="border rounded-lg">
        <div className="divide-y">
          {planners.map(planner => (
            <div key={planner.id} className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 gap-4">
              <div className="flex items-center gap-4">
                <Avatar>
                  <AvatarImage src={planner.avatarUrl} alt={planner.name} />
                  <AvatarFallback>{planner.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div className="overflow-hidden">
                  <p className="font-semibold truncate">{planner.name}</p>
                  <p className="text-sm text-muted-foreground truncate">{planner.email}</p>
                </div>
              </div>
              <div className="flex items-center gap-4 w-full sm:w-auto">
                 <p className="text-sm font-medium flex-1 sm:flex-none text-right sm:text-left">{planner.department}</p>
                 <div className="flex gap-2">
                    <Button variant="outline" size="icon" onClick={() => handleEdit(planner)}>
                        <Edit className="h-4 w-4" />
                        <span className="sr-only">Edit Planner</span>
                    </Button>
                     <Button variant="destructive" size="icon" onClick={() => handleDeleteInitiate(planner.id)} disabled={planner.id === 'planner-1'}>
                        <Trash2 className="h-4 w-4" />
                        <span className="sr-only">Delete Planner</span>
                    </Button>
                 </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {isFormOpen && (
        <PlannerForm
          isOpen={isFormOpen}
          onClose={() => setIsFormOpen(false)}
          onSave={handleSave}
          planner={editingPlanner}
        />
      )}

      <AlertDialog open={!!deletingPlannerId} onOpenChange={(open) => !open && setDeletingPlannerId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This will permanently remove this planner from your team. This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel onClick={() => setDeletingPlannerId(null)}>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleDeleteConfirm}>Delete</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
