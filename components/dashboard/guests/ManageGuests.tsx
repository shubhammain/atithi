
"use client";

import { useState } from 'react';
import type { Guest } from '@/lib/types';
import { initialGuests, weddingEvents } from '@/lib/data';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Edit, PlusCircle, Trash2, Users, Code, MoreVertical, Calendar, Upload } from 'lucide-react';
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
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import GuestForm from './GuestForm';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import BulkAddGuestsDialog from './BulkAddGuestsDialog';


const getRsvpVariant = (status: 'Confirmed' | 'Pending' | 'Declined'): "default" | "secondary" | "destructive" => {
    switch(status) {
        case 'Confirmed': return 'default';
        case 'Pending': return 'secondary';
        case 'Declined': return 'destructive';
    }
}

export default function ManageGuests() {
  const [guests, setGuests] = useState<Guest[]>(initialGuests);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isBulkAddOpen, setIsBulkAddOpen] = useState(false);
  const [editingGuest, setEditingGuest] = useState<Guest | null>(null);
  const [deletingGuestId, setDeletingGuestId] = useState<string | null>(null);

  const handleAddNew = () => {
    setEditingGuest(null);
    setIsFormOpen(true);
  };

  const handleEdit = (guest: Guest) => {
    setEditingGuest(guest);
    setIsFormOpen(true);
  };

  const handleDeleteInitiate = (guestId: string) => {
    setDeletingGuestId(guestId);
  };

  const handleDeleteConfirm = () => {
    if (deletingGuestId) {
      setGuests(prev => prev.filter(guest => guest.id !== deletingGuestId));
      setDeletingGuestId(null);
    }
  };

  const handleSave = (guestToSave: Guest) => {
    if (editingGuest) {
      setGuests(prev => prev.map(g => g.id === guestToSave.id ? guestToSave : g));
    } else {
        const newGuest = { 
            ...guestToSave, 
            id: `guest-${Date.now()}`,
            uniqueCode: `SHUB-${guestToSave.leadGuestName.substring(0,2).toUpperCase()}${Date.now().toString().slice(-2)}`,
            rsvpStatus: 'Pending' as const, // New guests are pending
        };
      setGuests(prev => [...prev, newGuest]);
    }
    setIsFormOpen(false);
    setEditingGuest(null);
  };

  const handleBulkSave = (newGuests: Omit<Guest, 'id' | 'uniqueCode' | 'rsvpStatus'>[]) => {
    const guestsToAdd: Guest[] = newGuests.map((g, i) => ({
      ...g,
      id: `guest-${Date.now()}-${i}`,
      uniqueCode: `SHUB-${g.leadGuestName.substring(0, 2).toUpperCase()}${Date.now().toString().slice(-(i + 2))}`,
      rsvpStatus: 'Pending',
    }));
    setGuests(prev => [...prev, ...guestsToAdd]);
    setIsBulkAddOpen(false);
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between md:items-center gap-4">
        <div>
            <h2 className="text-2xl font-bold font-headline">Manage Guest List</h2>
            <p className="text-muted-foreground">
                Add, edit, or remove guests. You can also assign them to specific events.
            </p>
        </div>
        <div className="flex items-center gap-2 justify-end">
            <Button variant="outline" onClick={() => setIsBulkAddOpen(true)}>
                <Upload className="mr-2 h-4 w-4" />
                Bulk Add
            </Button>
            <Button onClick={handleAddNew}>
            <PlusCircle className="mr-2 h-4 w-4" />
            Add Guest
            </Button>
        </div>
      </div>

      {/* Desktop Table View */}
      <div className="border rounded-lg hidden md:block">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Lead Guest</TableHead>
              <TableHead>Side</TableHead>
              <TableHead>Group</TableHead>
              <TableHead>RSVP</TableHead>
              <TableHead>+ Guests</TableHead>
              <TableHead>Events</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {guests.map(guest => (
              <TableRow key={guest.id}>
                <TableCell className="font-medium">{guest.leadGuestSuffix} {guest.leadGuestName}</TableCell>
                <TableCell>
                  <Badge variant={guest.side === 'Bride' ? 'secondary' : 'outline'}>{guest.side}</Badge>
                </TableCell>
                <TableCell>{guest.group}</TableCell>
                 <TableCell>
                  <Badge variant={getRsvpVariant(guest.rsvpStatus)}>{guest.rsvpStatus}</Badge>
                </TableCell>
                <TableCell>
                  {guest.accompanyingGuests.length > 0 ? (
                    <Badge variant="outline" className="flex items-center gap-1.5 w-fit">
                        <Users className="h-3 w-3"/>
                        {guest.accompanyingGuests.length}
                    </Badge>
                  ) : '0'}
                </TableCell>
                <TableCell>
                  <Badge variant="secondary">{guest.assignedEvents.length} assigned</Badge>
                </TableCell>
                <TableCell className="text-right">
                    <div className="flex gap-2 justify-end">
                        <Button variant="outline" size="icon" onClick={() => handleEdit(guest)}>
                            <Edit className="h-4 w-4" />
                            <span className="sr-only">Edit Guest</span>
                        </Button>
                        <Button variant="destructive" size="icon" onClick={() => handleDeleteInitiate(guest.id)}>
                            <Trash2 className="h-4 w-4" />
                            <span className="sr-only">Delete Guest</span>
                        </Button>
                    </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

       {/* Mobile Card View */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:hidden">
        {guests.map(guest => (
          <Card key={guest.id} className="flex flex-col">
            <CardHeader>
                <div className="flex justify-between items-start">
                    <div>
                        <CardTitle>{guest.leadGuestSuffix} {guest.leadGuestName}</CardTitle>
                        <CardDescription>{guest.group}</CardDescription>
                        <div className="flex items-center flex-wrap gap-2 mt-2">
                             <Badge variant={getRsvpVariant(guest.rsvpStatus)}>{guest.rsvpStatus}</Badge>
                             <Badge variant={guest.side === 'Bride' ? 'secondary' : 'outline'}>{guest.side}</Badge>
                        </div>
                    </div>
                     <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon">
                                <MoreVertical className="h-4 w-4"/>
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                            <DropdownMenuItem onClick={() => handleEdit(guest)}>
                                <Edit className="mr-2 h-4 w-4"/> Edit
                            </DropdownMenuItem>
                             <DropdownMenuItem onClick={() => handleDeleteInitiate(guest.id)} className="text-destructive">
                                <Trash2 className="mr-2 h-4 w-4"/> Delete
                            </DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                </div>
            </CardHeader>
            <CardContent className="flex-grow">
                 <Accordion type="single" collapsible className="w-full">
                    <AccordionItem value="more-info" className="border-b-0">
                        <AccordionTrigger className="text-sm py-2">More Info</AccordionTrigger>
                        <AccordionContent className="space-y-3 pt-2 text-sm text-muted-foreground">
                             <div className="flex items-center gap-2">
                                <Users className="h-4 w-4"/>
                                <span>{guest.accompanyingGuests.length > 0 ? `+ ${guest.accompanyingGuests.length} guests: ${guest.accompanyingGuests.join(', ')}` : 'No accompanying guests'}</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Code className="h-4 w-4"/>
                                <span>Code: <Badge variant="outline">{guest.uniqueCode}</Badge></span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Calendar className="h-4 w-4" />
                                <div className="flex items-center gap-2">Assigned to <Badge variant="secondary">{guest.assignedEvents.length} events</Badge></div>
                            </div>
                        </AccordionContent>
                    </AccordionItem>
                 </Accordion>
            </CardContent>
          </Card>
        ))}
      </div>


       {guests.length === 0 && (
         <div className="text-center py-12 text-muted-foreground border-2 border-dashed rounded-lg">
            <p>No guests have been added yet. Click "Add Guest" to start.</p>
        </div>
      )}

      {isFormOpen && (
        <GuestForm
          isOpen={isFormOpen}
          onClose={() => {
            setIsFormOpen(false);
            setEditingGuest(null);
          }}
          onSave={handleSave}
          guest={editingGuest}
        />
      )}

      {isBulkAddOpen && (
        <BulkAddGuestsDialog
            isOpen={isBulkAddOpen}
            onClose={() => setIsBulkAddOpen(false)}
            onSave={handleBulkSave}
        />
      )}

       <AlertDialog open={!!deletingGuestId} onOpenChange={(open) => !open && setDeletingGuestId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>

            <AlertDialogDescription>
              This will permanently remove the guest from the list and all associated data. This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel onClick={() => setDeletingGuestId(null)}>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleDeleteConfirm}>Delete</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
