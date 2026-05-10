import React, { useState, useEffect } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/components/ui/use-toast';
import { supabase } from '@/lib/customSupabaseClient';
import { useAuth } from '@/contexts/SupabaseAuthContext';

const AddLeadDialog = ({ open, onOpenChange, onLeadAdded }) => {
  const { toast } = useToast();
  const { user } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [whatsappNumber, setWhatsappNumber] = useState('');
  const [location, setLocation] = useState('');
  const [assignedTo, setAssignedTo] = useState('');
  const [counselors, setCounselors] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const fetchCounselors = async () => {
      const { data, error } = await supabase
        .from('users')
        .select('id, full_name')
        .in('role', ['counselor', 'admin']);

      if (error) {
        toast({ variant: 'destructive', title: 'Error fetching counselors', description: error.message });
      } else {
        setCounselors(data);
      }
    };

    if (open) {
      fetchCounselors();
    }
  }, [open, toast]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    if (!name || !mobileNumber) {
      toast({ variant: 'destructive', title: 'Validation Error', description: 'Name and Mobile Number are required.' });
      setIsSubmitting(false);
      return;
    }

    const serial_number = `MANUAL-${new Date().getTime()}`;

    const { data, error } = await supabase
      .from('leads')
      .insert([
        {
          serial_number,
          name,
          email,
          mobile_number: mobileNumber,
          whatsapp_number: whatsappNumber || mobileNumber,
          location,
          source: 'manual',
          status: 'new',
          assigned_to: assignedTo || null,
          contacted_by: user.id,
        },
      ])
      .select()
      .single();

    if (error) {
      toast({ variant: 'destructive', title: 'Failed to add lead', description: error.message });
    } else {
      toast({ title: 'Lead Added Successfully!', description: `${name} has been added to the CRM.` });
      onLeadAdded(data);
      onOpenChange(false);
      // Reset form
      setName('');
      setEmail('');
      setMobileNumber('');
      setWhatsappNumber('');
      setLocation('');
      setAssignedTo('');
    }
    setIsSubmitting(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Add New Lead</DialogTitle>
          <DialogDescription>
            Enter the details for a walk-in or manually sourced lead.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit}>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="name" className="text-right">Name</Label>
              <Input id="name" value={name} onChange={(e) => setName(e.target.value)} className="col-span-3" required />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="email" className="text-right">Email</Label>
              <Input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="col-span-3" />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="mobile" className="text-right">Mobile No.</Label>
              <Input id="mobile" value={mobileNumber} onChange={(e) => setMobileNumber(e.target.value)} className="col-span-3" required />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="whatsapp" className="text-right">WhatsApp No.</Label>
              <Input id="whatsapp" value={whatsappNumber} onChange={(e) => setWhatsappNumber(e.target.value)} className="col-span-3" placeholder="Same as mobile if blank" />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="location" className="text-right">Location</Label>
              <Input id="location" value={location} onChange={(e) => setLocation(e.target.value)} className="col-span-3" />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="assign" className="text-right">Assign To</Label>
              <select
                id="assign"
                value={assignedTo}
                onChange={(e) => setAssignedTo(e.target.value)}
                className="col-span-3 flex h-10 w-full items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <option value="">Assign later</option>
                {counselors.map(c => (
                  <option key={c.id} value={c.id}>{c.full_name}</option>
                ))}
              </select>
            </div>
          </div>
          <DialogFooter>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? 'Saving...' : 'Save Lead'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default AddLeadDialog;