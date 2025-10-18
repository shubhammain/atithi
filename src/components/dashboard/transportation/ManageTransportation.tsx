
"use client";

import { useState } from 'react';
import { initialTransportDetails } from '@/lib/data';
import type { TransportDetail } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { PlusCircle, Edit, Trash2, Bus, Armchair, Users, Clock, Pin, Phone } from 'lucide-react';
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
import TransportationForm from './TransportationForm';

export default function ManageTransportation() {
  const [transports, setTransports] = useState<TransportDetail[]>(initialTransportDetails);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingTransport, setEditingTransport] = useState<TransportDetail | null>(null);
  const [deletingTransportId, setDeletingTransportId] = useState<string | null>(null);

  const handleAddNew = () => {
    setEditingTransport(null);
    setIsFormOpen(true);
  };

  const handleEdit = (transport: TransportDetail) => {
    setEditingTransport(transport);
    setIsFormOpen(true);
  };

  const handleDeleteInitiate = (transportId: string) => {
    setDeletingTransportId(transportId);
  };

  const handleDeleteConfirm = () => {
    if (deletingTransportId) {
      setTransports(prev => prev.filter(t => t.id !== deletingTransportId));
      setDeletingTransportId(null);
    }
  };

  const handleSave = (transportToSave: TransportDetail) => {
    if (editingTransport) {
      setTransports(prev => prev.map(t => t.id === transportToSave.id ? transportToSave : t));
    } else {
      const newTransport = { 
        ...transportToSave,
        id: `transport-${Date.now()}`,
        seatsAvailable: transportToSave.totalSeats,
        pendingRequests: 0,
      };
      setTransports(prev => [...prev, newTransport]);
    }
    setIsFormOpen(false);
    setEditingTransport(null);
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between md:items-center gap-4">
        <div>
            <h2 className="text-2xl font-bold font-headline">Manage Transportation</h2>
            <p className="text-muted-foreground">
                Define transport services, manage capacity, and handle guest seat requests.
            </p>
        </div>
        <Button onClick={handleAddNew}>
          <PlusCircle className="mr-2 h-4 w-4" />
          Add Transport Service
        </Button>
      </div>

      <div className="space-y-6">
        {transports.map(transport => (
          <Card key={transport.id} className="shadow-sm">
            <CardHeader>
              <div className="flex justify-between items-start gap-4">
                <div>
                  <CardTitle className="font-headline text-xl flex items-center gap-2"><Bus /> {transport.vehicleType}</CardTitle>
                  <CardDescription>From {transport.pickupLocation} to {transport.dropoffLocation}</CardDescription>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="icon" onClick={() => handleEdit(transport)}>
                    <Edit className="h-4 w-4" />
                    <span className="sr-only">Edit</span>
                  </Button>
                  <Button variant="destructive" size="icon" onClick={() => handleDeleteInitiate(transport.id)}>
                    <Trash2 className="h-4 w-4" />
                    <span className="sr-only">Delete</span>
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent className="grid md:grid-cols-2 gap-6 text-sm">
              <div className="space-y-4">
                 <div className="flex items-center gap-2">
                    <Armchair className="h-4 w-4 text-muted-foreground" />
                    <span>Capacity: <span className='font-bold'>{transport.seatsAvailable} available</span> of {transport.totalSeats} total</span>
                 </div>
                 <div className="flex items-center gap-2">
                    <Users className="h-4 w-4 text-muted-foreground" />
                    <Badge variant={transport.pendingRequests > 0 ? "destructive" : "secondary"}>{transport.pendingRequests} pending requests</Badge>
                 </div>
                 <div className="flex items-center gap-2">
                    <Pin className="h-4 w-4 text-muted-foreground" />
                    <span>Est. Duration: {transport.estimatedDuration}</span>
                 </div>
              </div>
              <div className="space-y-4">
                 <div className="flex items-start gap-2">
                    <Clock className="h-4 w-4 text-muted-foreground mt-1" />
                    <div>
                        <h4 className="font-semibold">Schedule</h4>
                        <ul className='list-disc pl-5 mt-1 text-muted-foreground'>
                            {transport.schedule.map((s, i) => <li key={i}>{s.time}: {s.note}</li>)}
                        </ul>
                    </div>
                 </div>
                 <div className="flex items-start gap-2">
                    <Phone className="h-4 w-4 text-muted-foreground mt-1" />
                    <div>
                        <h4 className="font-semibold">Contact</h4>
                        <p className='text-muted-foreground'>{transport.contact.name} - {transport.contact.phone}</p>
                    </div>
                 </div>
              </div>
            </CardContent>
            {transport.pendingRequests > 0 && 
                <CardFooter>
                     <Button variant="secondary" className='w-full'>View and Approve Requests</Button>
                </CardFooter>
            }
          </Card>
        ))}
      </div>
      
       {transports.length === 0 && (
         <div className="text-center py-12 text-muted-foreground border-2 border-dashed rounded-lg">
            <p>No transport services have been created yet.</p>
        </div>
      )}

      {isFormOpen && (
        <TransportationForm
          isOpen={isFormOpen}
          onClose={() => {
            setIsFormOpen(false);
            setEditingTransport(null);
          }}
          onSave={handleSave}
          transport={editingTransport}
        />
      )}

      <AlertDialog open={!!deletingTransportId} onOpenChange={(open) => !open && setDeletingTransportId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This will permanently delete this transport service. This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel onClick={() => setDeletingTransportId(null)}>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleDeleteConfirm}>Delete</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
