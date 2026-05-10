import React, { useState, useEffect, useCallback, useMemo } from 'react';
    import { Helmet } from 'react-helmet';
    import { motion } from 'framer-motion';
    import { useAuth } from '@/contexts/SupabaseAuthContext';
    import { supabase } from '@/lib/customSupabaseClient';
    import { Button } from '@/components/ui/button';
    import { useToast } from '@/components/ui/use-toast';
    import { LogOut, ChevronsUpDown, Search, Download, PlusCircle, Upload } from 'lucide-react';
    import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
    import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
    import { Input } from '@/components/ui/input';
    import { Badge } from '@/components/ui/badge';
    import AddLeadDialog from '@/components/admin/AddLeadDialog';

    const statusColors = {
      new: 'bg-blue-500',
      contacted: 'bg-yellow-500',
      follow_up: 'bg-orange-500',
      converted: 'bg-green-500',
      lost: 'bg-red-500',
      closed: 'bg-gray-500',
      default: 'bg-gray-400',
    };

    const CrmDashboardPage = () => {
      const { user, signOut } = useAuth();
      const { toast } = useToast();
      const [leads, setLeads] = useState([]);
      const [loading, setLoading] = useState(true);
      const [searchTerm, setSearchTerm] = useState('');
      const [sortConfig, setSortConfig] = useState({ key: 'created_at', direction: 'descending' });
      const [isAddLeadOpen, setIsAddLeadOpen] = useState(false);

      const fetchLeads = useCallback(async () => {
        setLoading(true);
        const { data, error } = await supabase
          .from('leads')
          .select('*')
          .order('created_at', { ascending: false })
          .limit(100);

        if (error) {
          toast({ variant: 'destructive', title: 'Error fetching leads', description: error.message });
          setLeads([]);
        } else {
          setLeads(data);
        }
        setLoading(false);
      }, [toast]);

      useEffect(() => {
        fetchLeads();

        const channel = supabase
          .channel('leads_channel')
          .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'leads' }, (payload) => {
            setLeads(prev => [payload.new, ...prev]);
            toast({
              title: "🚀 New Lead Received!",
              description: `A new lead from ${payload.new.name || 'a new source'} has arrived.`,
            });
          })
          .subscribe();

        return () => {
          supabase.removeChannel(channel);
        };
      }, [fetchLeads, toast]);

      const sortedLeads = useMemo(() => {
        let filtered = leads.filter(lead =>
          (lead.name?.toLowerCase() || '').includes(searchTerm.toLowerCase()) ||
          (lead.email?.toLowerCase() || '').includes(searchTerm.toLowerCase()) ||
          (lead.mobile_number?.toLowerCase() || '').includes(searchTerm.toLowerCase())
        );

        return [...filtered].sort((a, b) => {
          const aVal = a[sortConfig.key];
          const bVal = b[sortConfig.key];

          if (aVal < bVal) {
            return sortConfig.direction === 'ascending' ? -1 : 1;
          }
          if (aVal > bVal) {
            return sortConfig.direction === 'ascending' ? 1 : -1;
          }
          return 0;
        });
      }, [leads, searchTerm, sortConfig]);

      const requestSort = (key) => {
        let direction = 'ascending';
        if (sortConfig.key === key && sortConfig.direction === 'ascending') {
          direction = 'descending';
        }
        setSortConfig({ key, direction });
      };
      
      const handleSignOut = async () => {
        await signOut();
        toast({ title: 'Signed out successfully.' });
      };

      const handleNotImplemented = () => {
        toast({ title: "🚧 This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀" });
      };

      const onLeadAdded = (newLead) => {
        setLeads(prev => [newLead, ...prev]);
        fetchLeads(); // Re-fetch to ensure data consistency
      };

      return (
        <>
          <Helmet>
            <title>Live Leads - Edulease Horizon CRM</title>
          </Helmet>
          <div className="flex h-screen bg-secondary">
            <aside className="w-64 bg-background p-6 flex flex-col justify-between border-r border-border">
              <div>
                <div className="flex items-center space-x-2 mb-10">
                  <img src="https://storage.googleapis.com/hostinger-horizons-assets-prod/c0ee1518-50f1-47ac-8785-bff4d07341a1/1dd2e9b8ef11f76ba5747e7993728fbd.jpg" alt="Logo" className="h-12" style={{mixBlendMode: 'lighten'}}/>
                  <span className="font-bold text-xl text-foreground">CRM</span>
                </div>
                <nav className="space-y-2">
                  <Button variant="ghost" className="w-full justify-start text-primary bg-primary/10">📥 Live Leads</Button>
                </nav>
              </div>
              <div className="space-y-2">
                <p className="text-sm text-muted-foreground px-3 truncate">Welcome, {user?.email}</p>
                <Button variant="outline" className="w-full" onClick={handleSignOut}><LogOut className="mr-2 h-4 w-4" /> Logout</Button>
              </div>
            </aside>

            <main className="flex-1 p-8 overflow-y-auto">
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
                <div className="flex justify-between items-center mb-8">
                  <h1 className="text-3xl font-bold text-foreground">📥 Live Leads — Edulease Horizon CRM</h1>
                  <div className="flex items-center space-x-2">
                    <Button variant="outline" onClick={handleNotImplemented}><Upload className="mr-2 h-4 w-4" /> Import</Button>
                    <Button variant="outline" onClick={handleNotImplemented}><Download className="mr-2 h-4 w-4" /> Export</Button>
                    <Button onClick={() => setIsAddLeadOpen(true)}><PlusCircle className="mr-2 h-4 w-4" /> Add Lead</Button>
                  </div>
                </div>

                <Card>
                  <CardHeader>
                    <div className="flex justify-between items-center">
                      <CardTitle>Real-time Lead Feed</CardTitle>
                      <div className="relative w-full max-w-sm">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input placeholder="Search leads..." className="pl-9" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>SL No.</TableHead>
                          <TableHead onClick={() => requestSort('name')} className="cursor-pointer"><div className="flex items-center">Name <ChevronsUpDown className="ml-2 h-4 w-4" /></div></TableHead>
                          <TableHead>Email</TableHead>
                          <TableHead>Mobile</TableHead>
                          <TableHead>Location</TableHead>
                          <TableHead>Status</TableHead>
                          <TableHead onClick={() => requestSort('created_at')} className="cursor-pointer"><div className="flex items-center">Received <ChevronsUpDown className="ml-2 h-4 w-4" /></div></TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {loading ? (
                          <TableRow><TableCell colSpan={7} className="text-center h-24">Loading leads...</TableCell></TableRow>
                        ) : sortedLeads.length === 0 ? (
                          <TableRow><TableCell colSpan={7} className="text-center h-24">No leads found. Waiting for new leads...</TableCell></TableRow>
                        ) : (
                          sortedLeads.map(lead => (
                            <TableRow key={lead.id} className="hover:bg-muted/50">
                              <TableCell>{lead.serial_number}</TableCell>
                              <TableCell className="font-medium">{lead.name}</TableCell>
                              <TableCell>{lead.email}</TableCell>
                              <TableCell>{lead.mobile_number}</TableCell>
                              <TableCell>{lead.location}</TableCell>
                              <TableCell>
                                <Badge className={`${statusColors[lead.status] || statusColors.default} text-white`}>{lead.status}</Badge>
                              </TableCell>
                              <TableCell>{new Date(lead.created_at).toLocaleString()}</TableCell>
                            </TableRow>
                          ))
                        )}
                      </TableBody>
                    </Table>
                  </CardContent>
                </Card>
              </motion.div>
            </main>
          </div>
          <AddLeadDialog isOpen={isAddLeadOpen} setIsOpen={setIsAddLeadOpen} onLeadAdded={onLeadAdded} />
        </>
      );
    };

    export default CrmDashboardPage;