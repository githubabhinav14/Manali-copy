import React, { useState } from 'react';
import { useTrip } from '../context/TripContext';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Progress } from '../components/ui/progress';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from '../components/ui/dialog';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Train, Hotel, Wallet, Image as ImageIcon, Edit2, MapPin, Calendar } from 'lucide-react';
import { Link } from 'react-router-dom';
import { cn } from '../lib/utils';

export default function Dashboard() {
  const { trip, totalSpent, remainingBudget, updateTrip, expenses } = useTrip();
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState(trip);

  const handleSave = () => {
    updateTrip(editForm);
    setIsEditing(false);
  };

  const budgetProgress = Math.min((totalSpent / trip.budget) * 100, 100);
  
  // Get formatting helper
  const formatCurrency = (amount) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(amount);

  return (
    <div className="space-y-6 pb-8">
      {/* Hero Section */}
      <div className="relative h-64 md:h-80 rounded-3xl overflow-hidden shadow-xl group">
        <img 
          src={trip.coverImage} 
          alt="Trip Cover" 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-6 md:p-10">
          <div className="flex justify-between items-end">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-white/80 text-sm md:text-base font-medium">
                <MapPin size={16} className="text-accent" />
                {trip.destination}
              </div>
              <h1 className="text-3xl md:text-5xl font-bold text-white tracking-tight">
                {trip.name}
              </h1>
              <div className="flex items-center gap-2 text-white/80 text-sm md:text-base">
                <Calendar size={16} />
                {new Date(trip.startDate).toLocaleDateString()} - {new Date(trip.endDate).toLocaleDateString()}
              </div>
            </div>
            
            <Dialog open={isEditing} onOpenChange={setIsEditing}>
              <DialogTrigger asChild>
                <Button variant="secondary" size="icon" className="rounded-full h-10 w-10 bg-white/20 hover:bg-white/40 backdrop-blur-md border-none text-white">
                  <Edit2 size={18} />
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Edit Trip Details</DialogTitle>
                </DialogHeader>
                <div className="space-y-4 py-4">
                  <div className="space-y-2">
                    <Label>Trip Name</Label>
                    <Input value={editForm.name} onChange={(e) => setEditForm({...editForm, name: e.target.value})} />
                  </div>
                  <div className="space-y-2">
                    <Label>Destination</Label>
                    <Input value={editForm.destination} onChange={(e) => setEditForm({...editForm, destination: e.target.value})} />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Start Date</Label>
                      <Input type="date" value={editForm.startDate} onChange={(e) => setEditForm({...editForm, startDate: e.target.value})} />
                    </div>
                    <div className="space-y-2">
                      <Label>End Date</Label>
                      <Input type="date" value={editForm.endDate} onChange={(e) => setEditForm({...editForm, endDate: e.target.value})} />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label>Total Budget ($)</Label>
                    <Input type="number" value={editForm.budget} onChange={(e) => setEditForm({...editForm, budget: Number(e.target.value)})} />
                  </div>
                  <div className="space-y-2">
                    <Label>Cover Image URL</Label>
                    <Input value={editForm.coverImage} onChange={(e) => setEditForm({...editForm, coverImage: e.target.value})} />
                  </div>
                </div>
                <DialogFooter>
                  <Button onClick={handleSave}>Save Changes</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>
        </div>
      </div>

      {/* Budget Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="bg-card shadow-sm border-none ring-1 ring-border/50">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Budget</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">{formatCurrency(trip.budget)}</div>
          </CardContent>
        </Card>
        <Card className="bg-card shadow-sm border-none ring-1 ring-border/50">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Spent</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-primary">{formatCurrency(totalSpent)}</div>
            <Progress value={budgetProgress} className="h-2 mt-2" indicatorClassName={budgetProgress > 90 ? "bg-destructive" : "bg-primary"} />
          </CardContent>
        </Card>
        <Card className="bg-card shadow-sm border-none ring-1 ring-border/50">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Remaining</CardTitle>
          </CardHeader>
          <CardContent>
            <div className={cn("text-2xl font-bold", remainingBudget < 0 ? "text-destructive" : "text-emerald-600")}>
              {formatCurrency(remainingBudget)}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Access Grid */}
      <h2 className="text-xl font-semibold text-foreground mt-8">Quick Access</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Link to="/tickets" className="group">
          <Card className="h-full hover:shadow-lg transition-all duration-300 border-none bg-white shadow-sm group-hover:-translate-y-1">
            <CardContent className="p-6 flex flex-col items-center text-center gap-4">
              <div className="p-4 rounded-full bg-blue-50 text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                <Train size={24} />
              </div>
              <span className="font-medium">Tickets</span>
            </CardContent>
          </Card>
        </Link>

        <Link to="/hotels" className="group">
          <Card className="h-full hover:shadow-lg transition-all duration-300 border-none bg-white shadow-sm group-hover:-translate-y-1">
            <CardContent className="p-6 flex flex-col items-center text-center gap-4">
              <div className="p-4 rounded-full bg-orange-50 text-orange-600 group-hover:bg-orange-600 group-hover:text-white transition-colors">
                <Hotel size={24} />
              </div>
              <span className="font-medium">Hotels</span>
            </CardContent>
          </Card>
        </Link>

        <Link to="/expenses" className="group">
          <Card className="h-full hover:shadow-lg transition-all duration-300 border-none bg-white shadow-sm group-hover:-translate-y-1">
            <CardContent className="p-6 flex flex-col items-center text-center gap-4">
              <div className="p-4 rounded-full bg-green-50 text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                <Wallet size={24} />
              </div>
              <span className="font-medium">Expenses</span>
            </CardContent>
          </Card>
        </Link>

        <Link to="/photos" className="group">
          <Card className="h-full hover:shadow-lg transition-all duration-300 border-none bg-white shadow-sm group-hover:-translate-y-1">
            <CardContent className="p-6 flex flex-col items-center text-center gap-4">
              <div className="p-4 rounded-full bg-purple-50 text-purple-600 group-hover:bg-purple-600 group-hover:text-white transition-colors">
                <ImageIcon size={24} />
              </div>
              <span className="font-medium">Photos</span>
            </CardContent>
          </Card>
        </Link>
      </div>

      {/* Recent Activity / Expenses */}
      {expenses.length > 0 && (
        <div className="mt-8">
          <h2 className="text-xl font-semibold text-foreground mb-4">Recent Expenses</h2>
          <div className="space-y-3">
            {expenses.slice(-3).reverse().map(exp => (
              <div key={exp.id} className="flex items-center justify-between p-4 bg-white rounded-xl shadow-sm border border-border/50">
                <div className="flex items-center gap-3">
                   <div className="h-10 w-10 rounded-full bg-secondary flex items-center justify-center text-secondary-foreground font-bold text-xs">
                      {exp.category[0].toUpperCase()}
                   </div>
                   <div>
                      <div className="font-medium text-foreground">{exp.title}</div>
                      <div className="text-xs text-muted-foreground">{new Date(exp.date).toLocaleDateString()}</div>
                   </div>
                </div>
                <div className="font-semibold text-foreground">
                  {formatCurrency(exp.amount)}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
