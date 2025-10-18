
"use client";

import { useState } from 'react';
import { initialRoomAssignments, initialGuests } from '@/lib/data';
import type { RoomAssignment, Guest } from '@/lib/types';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from '@/components/ui/button';
import { Edit, PlusCircle, Trash2 } from 'lucide-react';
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
import AccommodationForm from './AccommodationForm';

export default function ManageAccommodation() {
  const [assignments, setAssignments] = useState<RoomAssignment[]>(initialRoomAssignments);
  const [guests] = useState<Guest[]>(initialGuests);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingAssignment, setEditingAssignment] = useState<RoomAssignment | null>(null);
  const [deletingAssignmentId, setDeletingAssignmentId] = useState<string | null>(null);

  const getGuestName = (guestId: string) => {
    const guest = guests.find(g => g.id === guestId);
    return guest ? `${guest.leadGuestSuffix} ${guest.leadGuestName}` : 'Unknown Guest';
  };

  const handleAddNew = () => {
    setEditingAssignment(null);
    setIsFormOpen(true);
  };

  const handleEdit = (assignment: RoomAssignment) => {
    setEditingAssignment(assignment);
    setIsFormOpen(true);
  };

  const handleDeleteInitiate = (assignmentId: string) => {
    setDeletingAssignmentId(assignmentId);
  };

  const handleDeleteConfirm = () => {
    if (deletingAssignmentId) {
      setAssignments(prev => prev.filter(a => a.id !== deletingAssignmentId));
      setDeletingAssignmentId(null);
    }
  };

  const handleSave = (assignmentToSave: RoomAssignment) => {
    if (editingAssignment) {
      setAssignments(prev => prev.map(a => a.id === assignmentToSave.id ? assignmentToSave : a));
    } else {
      const newAssignment = { 
        ...assignmentToSave, 
        id: `room-${Date.now()}`,
      };
      setAssignments(prev => [...prev, newAssignment]);
    }
    setIsFormOpen(false);
    setEditingAssignment(null);
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between md:items-center gap-4">
        <div>
            <h2 className="text-2xl font-bold font-headline">Manage Accommodation</h2>
            <p className="text-muted-foreground">
                Assign rooms to guests and manage booking details.
            </p>
        </div>
        <Button onClick={handleAddNew}>
          <PlusCircle className="mr-2 h-4 w-4" />
          Add Assignment
        </Button>
      </div>

      <div className="border rounded-lg">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Guest</TableHead>
              <TableHead>Hotel</TableHead>
              <TableHead>Room</TableHead>
              <TableHead>Check-In</TableHead>
              <TableHead>Check-Out</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {assignments.map(assignment => (
              <TableRow key={assignment.id}>
                <TableCell className="font-medium">{getGuestName(assignment.guestId)}</TableCell>
                <TableCell>{assignment.hotel}</TableCell>
                <TableCell>{assignment.roomNumber}</TableCell>
                <TableCell>{assignment.checkIn}</TableCell>
                <TableCell>{assignment.checkOut}</TableCell>
                <TableCell className="text-right">
                  <div className="flex gap-2 justify-end">
                    <Button variant="outline" size="icon" onClick={() => handleEdit(assignment)}>
                      <Edit className="h-4 w-4" />
                      <span className="sr-only">Edit Assignment</span>
                    </Button>
                    <Button variant="destructive" size="icon" onClick={() => handleDeleteInitiate(assignment.id)}>
                      <Trash2 className="h-4 w-4" />
                      <span className="sr-only">Delete Assignment</span>
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
      
      {assignments.length === 0 && (
         <div className="text-center py-12 text-muted-foreground border-2 border-dashed rounded-lg">
            <p>No room assignments created yet. Click "Add Assignment" to start.</p>
        </div>
      )}

      {isFormOpen && (
        <AccommodationForm
          isOpen={isFormOpen}
          onClose={() => {
            setIsFormOpen(false);
            setEditingAssignment(null);
          }}
          onSave={handleSave}
          assignment={editingAssignment}
          guests={guests}
        />
      )}

      <AlertDialog open={!!deletingAssignmentId} onOpenChange={(open) => !open && setDeletingAssignmentId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This will permanently delete this room assignment. This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel onClick={() => setDeletingAssignmentId(null)}>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleDeleteConfirm}>Delete</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
