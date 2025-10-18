
"use client";

import { useState } from 'react';
import { initialVendors } from '@/lib/data';
import type { Vendor } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { PlusCircle, Edit, Trash2, IndianRupee, Bell, CalendarIcon } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import VendorForm from './VendorForm';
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
import { cn } from '@/lib/utils';
import { format } from 'date-fns';

const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
    }).format(amount);
};

const getStatusColor = (status: 'Paid' | 'Partially Paid' | 'Pending') => {
    switch (status) {
        case 'Paid': return 'bg-green-500';
        case 'Partially Paid': return 'bg-yellow-500';
        case 'Pending': return 'bg-red-500';
    }
};

export default function ManageVendors() {
  const [vendors, setVendors] = useState<Vendor[]>(initialVendors);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingVendor, setEditingVendor] = useState<Vendor | null>(null);
  const [deletingVendorId, setDeletingVendorId] = useState<string | null>(null);

  const handleAddNew = () => {
    setEditingVendor(null);
    setIsFormOpen(true);
  };

  const handleEdit = (vendor: Vendor) => {
    setEditingVendor(vendor);
    setIsFormOpen(true);
  };

  const handleDeleteInitiate = (vendorId: string) => {
    setDeletingVendorId(vendorId);
  };

  const handleDeleteConfirm = () => {
    if (deletingVendorId) {
      setVendors(prev => prev.filter(v => v.id !== deletingVendorId));
      setDeletingVendorId(null);
    }
  };

  const handleSave = (vendorToSave: Vendor) => {
    if (editingVendor) {
      setVendors(prev => prev.map(v => v.id === vendorToSave.id ? vendorToSave : v));
    } else {
      const newVendor = { ...vendorToSave, id: `vendor-${Date.now()}` };
      setVendors(prev => [...prev, newVendor]);
    }
    setIsFormOpen(false);
    setEditingVendor(null);
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between md:items-center gap-4">
        <div>
            <h2 className="text-2xl font-bold font-headline">Manage Vendors & Budget</h2>
            <p className="text-muted-foreground">
                Track all your vendor payments, contacts, and overall budget status.
            </p>
        </div>
        <Button onClick={handleAddNew}>
          <PlusCircle className="mr-2 h-4 w-4" />
          Add Vendor
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {vendors.map(vendor => (
          <Card key={vendor.id} className="flex flex-col">
            <CardHeader>
              <div className="flex justify-between items-start gap-2">
                <div>
                    <Badge variant="secondary">{vendor.category}</Badge>
                    <CardTitle className="font-headline mt-2">{vendor.name}</CardTitle>
                </div>
                <div className="flex gap-2">
                    <Button variant="outline" size="icon" onClick={() => handleEdit(vendor)}><Edit className="h-4 w-4" /></Button>
                    <Button variant="destructive" size="icon" onClick={() => handleDeleteInitiate(vendor.id)}><Trash2 className="h-4 w-4" /></Button>
                </div>
              </div>
            </CardHeader>
            <CardContent className="flex-grow space-y-4">
               <div>
                  <div className='flex justify-between items-baseline mb-1 text-sm'>
                      <span className='text-muted-foreground'>Paid</span>
                      <span className='text-muted-foreground'>Total</span>
                  </div>
                   <div className='flex justify-between items-baseline'>
                        <span className="text-xl font-bold">{formatCurrency(vendor.amountPaid)}</span>
                        <span className="text-sm text-muted-foreground">/ {formatCurrency(vendor.totalCost)}</span>
                    </div>
                  <div className="w-full bg-secondary rounded-full h-2.5 mt-2">
                    <div 
                        className="h-2.5 rounded-full" 
                        style={{ width: `${(vendor.amountPaid / vendor.totalCost) * 100}%`, backgroundColor: 'hsl(var(--primary))' }}
                    ></div>
                  </div>
               </div>
               <div className='text-sm text-muted-foreground space-y-2'>
                   <p><strong>Contact:</strong> {vendor.contact.name} ({vendor.contact.phone})</p>
                    <div className='flex items-center gap-2'>
                        <strong>Status:</strong>
                        <Badge className={cn(getStatusColor(vendor.status), 'text-white')}>{vendor.status}</Badge>
                    </div>
               </div>
            </CardContent>
            {vendor.status !== 'Paid' && (
                <CardFooter className='flex-col items-start gap-2 pt-4 border-t'>
                    {vendor.dueDate && (
                        <div className="flex items-center gap-2 text-sm">
                            <CalendarIcon className="h-4 w-4 text-muted-foreground" />
                            <span className="text-muted-foreground">Due:</span>
                            <span className="font-medium">{format(vendor.dueDate, "PPP")}</span>
                        </div>
                    )}
                    {vendor.reminder && (
                         <div className="flex items-center gap-2 text-sm text-yellow-600">
                            <Bell className="h-4 w-4" />
                            <span>Reminder is active</span>
                        </div>
                    )}
                </CardFooter>
            )}
          </Card>
        ))}
      </div>
      
      {vendors.length === 0 && (
         <div className="text-center py-12 text-muted-foreground border-2 border-dashed rounded-lg">
            <p>No vendors added yet. Click "Add Vendor" to start.</p>
        </div>
      )}

      {isFormOpen && (
        <VendorForm
          isOpen={isFormOpen}
          onClose={() => setIsFormOpen(false)}
          onSave={handleSave}
          vendor={editingVendor}
        />
      )}

      <AlertDialog open={!!deletingVendorId} onOpenChange={(open) => !open && setDeletingVendorId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action will permanently delete this vendor record.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleDeleteConfirm}>Delete</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
