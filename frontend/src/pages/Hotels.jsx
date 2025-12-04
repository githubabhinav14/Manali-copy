import React, { useState } from 'react';
import { useTrip } from '../context/TripContext';
import { Card, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from '../components/ui/dialog';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Plus, Trash2, Edit2, MapPin, Calendar, ExternalLink, Star } from 'lucide-react';

export default function Hotels() {
  const { hotels, addHotel, updateHotel, deleteHotel } = useTrip();
  const [isOpen, setIsOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    location: '',
    checkIn: '',
    checkOut: '',
    cost: '',
    bookingUrl: ''
  });

  const handleSubmit = () => {
    if (editingId) {
      updateHotel(editingId, formData);
    } else {
      addHotel(formData);
    }
    setIsOpen(false);
    setEditingId(null);
    resetForm();
  };

  const handleEdit = (hotel) => {
    setFormData(hotel);
    setEditingId(hotel.id);
    setIsOpen(true);
  };

  const resetForm = () => {
    setFormData({
      name: '',
      location: '',
      checkIn: '',
      checkOut: '',
      cost: '',
      bookingUrl: ''
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-foreground">Hotels</h1>
        <Dialog open={isOpen} onOpenChange={(open) => { setIsOpen(open); if(!open) { setEditingId(null); resetForm(); } }}>
          <DialogTrigger asChild>
            <Button className="rounded-full gap-2 shadow-lg bg-gradient-primary hover:brightness-110 border-none">
              <Plus size={18} /> Add Hotel
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{editingId ? 'Edit Hotel' : 'Add New Hotel'}</DialogTitle>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="space-y-2">
                <Label>Hotel Name</Label>
                <Input placeholder="Grand Budapest Hotel" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} />
              </div>
              <div className="space-y-2">
                <Label>Location/Address</Label>
                <Input placeholder="Budapest, Hungary" value={formData.location} onChange={(e) => setFormData({...formData, location: e.target.value})} />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Check-in</Label>
                  <Input type="date" value={formData.checkIn} onChange={(e) => setFormData({...formData, checkIn: e.target.value})} />
                </div>
                <div className="space-y-2">
                  <Label>Check-out</Label>
                  <Input type="date" value={formData.checkOut} onChange={(e) => setFormData({...formData, checkOut: e.target.value})} />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Total Cost ($)</Label>
                  <Input type="number" value={formData.cost} onChange={(e) => setFormData({...formData, cost: e.target.value})} />
                </div>
                <div className="space-y-2">
                   <Label>Booking Link (Optional)</Label>
                   <Input placeholder="https://booking.com/..." value={formData.bookingUrl} onChange={(e) => setFormData({...formData, bookingUrl: e.target.value})} />
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button onClick={handleSubmit}>{editingId ? 'Update' : 'Add Hotel'}</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {hotels.length === 0 && (
          <div className="col-span-full text-center py-20 text-muted-foreground bg-secondary/30 rounded-3xl border-2 border-dashed border-border">
            <div className="mx-auto h-12 w-12 mb-4 opacity-50 flex items-center justify-center">🏨</div>
            <p>No hotels booked yet.</p>
          </div>
        )}
        {hotels.map((hotel) => (
          <Card key={hotel.id} className="group border-none shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden bg-white flex flex-col">
             <div className="h-3 bg-gradient-warm w-full" />
             <CardContent className="p-6 flex-1 flex flex-col">
                <div className="flex justify-between items-start mb-4">
                   <div>
                      <h3 className="text-xl font-bold text-foreground line-clamp-1">{hotel.name}</h3>
                      <div className="flex items-center gap-1 text-sm text-muted-foreground mt-1">
                         <MapPin size={14} />
                         <span className="truncate max-w-[200px]">{hotel.location}</span>
                      </div>
                   </div>
                   <div className="bg-secondary px-3 py-1 rounded-full text-primary font-bold text-sm">
                      ${hotel.cost}
                   </div>
                </div>

                <div className="bg-secondary/30 rounded-xl p-4 mb-4 grid grid-cols-2 gap-4 mt-auto">
                   <div>
                      <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Check-in</p>
                      <p className="font-semibold text-sm">{new Date(hotel.checkIn).toLocaleDateString()}</p>
                   </div>
                   <div>
                      <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Check-out</p>
                      <p className="font-semibold text-sm">{new Date(hotel.checkOut).toLocaleDateString()}</p>
                   </div>
                </div>

                <div className="flex items-center gap-2 mt-2 pt-4 border-t border-border/50">
                   {hotel.bookingUrl && (
                     <a href={hotel.bookingUrl} target="_blank" rel="noopener noreferrer" className="text-sm text-primary flex items-center gap-1 hover:underline">
                        <ExternalLink size={14} /> View Booking
                     </a>
                   )}
                   <div className="ml-auto flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Button variant="ghost" size="icon" className="h-8 w-8 hover:bg-secondary" onClick={() => handleEdit(hotel)}>
                        <Edit2 size={14} className="text-muted-foreground" />
                      </Button>
                      <Button variant="ghost" size="icon" className="h-8 w-8 hover:bg-red-50" onClick={() => deleteHotel(hotel.id)}>
                        <Trash2 size={14} className="text-destructive" />
                      </Button>
                   </div>
                </div>
             </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
