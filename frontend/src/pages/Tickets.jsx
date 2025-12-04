import React, { useState } from 'react';
import { useTrip } from '../context/TripContext';
import { Card, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from '../components/ui/dialog';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Plus, Trash2, Edit2, Train, Plane, Clock, MapPin, Armchair, Calendar } from 'lucide-react';
import { cn } from '../lib/utils';

const TICKET_TYPES = ['Train', 'Flight', 'Bus'];

export default function Tickets() {
  const { tickets, addTicket, updateTicket, deleteTicket } = useTrip();
  const [isOpen, setIsOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    type: 'Train',
    number: '',
    from: '',
    to: '',
    date: '',
    time: '',
    seat: '',
    price: ''
  });

  const handleSubmit = () => {
    if (editingId) {
      updateTicket(editingId, formData);
    } else {
      addTicket(formData);
    }
    setIsOpen(false);
    setEditingId(null);
    resetForm();
  };

  const handleEdit = (ticket) => {
    setFormData(ticket);
    setEditingId(ticket.id);
    setIsOpen(true);
  };

  const resetForm = () => {
    setFormData({
      type: 'Train',
      number: '',
      from: '',
      to: '',
      date: '',
      time: '',
      seat: '',
      price: ''
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-foreground">Tickets</h1>
        <Dialog open={isOpen} onOpenChange={(open) => { setIsOpen(open); if(!open) { setEditingId(null); resetForm(); } }}>
          <DialogTrigger asChild>
            <Button className="rounded-full gap-2 shadow-lg bg-gradient-primary hover:brightness-110 border-none">
              <Plus size={18} /> Add Ticket
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>{editingId ? 'Edit Ticket' : 'Add New Ticket'}</DialogTitle>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Type</Label>
                  <Select value={formData.type} onValueChange={(val) => setFormData({...formData, type: val})}>
                    <SelectTrigger>
                      <SelectValue placeholder="Type" />
                    </SelectTrigger>
                    <SelectContent>
                      {TICKET_TYPES.map(t => <SelectItem key={t} value={t}>{t}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Number</Label>
                  <Input placeholder="e.g. JL123" value={formData.number} onChange={(e) => setFormData({...formData, number: e.target.value})} />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>From</Label>
                  <Input placeholder="Origin" value={formData.from} onChange={(e) => setFormData({...formData, from: e.target.value})} />
                </div>
                <div className="space-y-2">
                  <Label>To</Label>
                  <Input placeholder="Destination" value={formData.to} onChange={(e) => setFormData({...formData, to: e.target.value})} />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                 <div className="space-y-2">
                  <Label>Date</Label>
                  <Input type="date" value={formData.date} onChange={(e) => setFormData({...formData, date: e.target.value})} />
                </div>
                <div className="space-y-2">
                  <Label>Time</Label>
                  <Input type="time" value={formData.time} onChange={(e) => setFormData({...formData, time: e.target.value})} />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Seat/Coach</Label>
                  <Input placeholder="12A" value={formData.seat} onChange={(e) => setFormData({...formData, seat: e.target.value})} />
                </div>
                <div className="space-y-2">
                  <Label>Price ($)</Label>
                  <Input type="number" value={formData.price} onChange={(e) => setFormData({...formData, price: e.target.value})} />
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button onClick={handleSubmit}>{editingId ? 'Update' : 'Add Ticket'}</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {tickets.length === 0 && (
          <div className="col-span-full text-center py-20 text-muted-foreground bg-secondary/30 rounded-3xl border-2 border-dashed border-border">
            <Train className="mx-auto h-12 w-12 mb-4 opacity-50" />
            <p>No tickets added yet. Start planning your journey!</p>
          </div>
        )}
        {tickets.map((ticket) => (
          <Card key={ticket.id} className="relative overflow-hidden border-none shadow-md hover:shadow-xl transition-all duration-300 group bg-white">
             {/* Ticket Top Strip */}
             <div className={cn(
               "h-2 w-full", 
               ticket.type === 'Flight' ? "bg-sky-500" : ticket.type === 'Bus' ? "bg-emerald-500" : "bg-indigo-500"
             )} />
             
             <CardContent className="p-6">
                <div className="flex justify-between items-start mb-6">
                   <div className="flex items-center gap-3">
                      <div className={cn(
                        "p-3 rounded-2xl",
                        ticket.type === 'Flight' ? "bg-sky-100 text-sky-600" : ticket.type === 'Bus' ? "bg-emerald-100 text-emerald-600" : "bg-indigo-100 text-indigo-600"
                      )}>
                        {ticket.type === 'Flight' ? <Plane size={20} /> : <Train size={20} />}
                      </div>
                      <div>
                        <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">{ticket.type}</p>
                        <p className="font-bold text-lg">{ticket.number}</p>
                      </div>
                   </div>
                   <div className="text-right">
                      <p className="text-sm font-medium text-foreground">${ticket.price}</p>
                   </div>
                </div>

                <div className="flex items-center justify-between relative mb-6">
                   <div className="text-left">
                      <p className="text-2xl font-bold text-foreground">{ticket.from.substring(0, 3).toUpperCase()}</p>
                      <p className="text-xs text-muted-foreground truncate max-w-[80px]">{ticket.from}</p>
                   </div>
                   
                   {/* Dotted Line */}
                   <div className="flex-1 border-t-2 border-dashed border-border mx-4 relative top-[-8px]">
                      <Plane className="absolute -top-2.5 left-1/2 -translate-x-1/2 h-5 w-5 text-muted-foreground rotate-90 bg-white px-1" />
                   </div>

                   <div className="text-right">
                      <p className="text-2xl font-bold text-foreground">{ticket.to.substring(0, 3).toUpperCase()}</p>
                      <p className="text-xs text-muted-foreground truncate max-w-[80px]">{ticket.to}</p>
                   </div>
                </div>

                <div className="grid grid-cols-2 gap-4 pt-4 border-t border-border/50">
                   <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Clock size={14} />
                      <span>{ticket.time}</span>
                   </div>
                   <div className="flex items-center gap-2 text-sm text-muted-foreground justify-end">
                      <Armchair size={14} />
                      <span>Seat {ticket.seat}</span>
                   </div>
                   <div className="col-span-2 flex items-center gap-2 text-sm text-muted-foreground">
                      <Calendar size={14} className="text-primary" />
                      <span className="font-medium text-primary">{new Date(ticket.date).toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' })}</span>
                   </div>
                </div>

                <div className="absolute top-4 right-4 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Button variant="ghost" size="icon" className="h-8 w-8 hover:bg-secondary" onClick={() => handleEdit(ticket)}>
                    <Edit2 size={14} className="text-muted-foreground" />
                  </Button>
                  <Button variant="ghost" size="icon" className="h-8 w-8 hover:bg-red-50" onClick={() => deleteTicket(ticket.id)}>
                    <Trash2 size={14} className="text-destructive" />
                  </Button>
                </div>
             </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
