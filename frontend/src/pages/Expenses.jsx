import React, { useState } from 'react';
import { useTrip } from '../context/TripContext';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from '../components/ui/dialog';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Plus, Trash2, Edit2, DollarSign, PieChart } from 'lucide-react';
import { cn } from '../lib/utils';

const CATEGORIES = ['Food', 'Transport', 'Accommodation', 'Activities', 'Shopping', 'Misc'];
const CATEGORY_COLORS = {
  Food: 'bg-orange-500',
  Transport: 'bg-blue-500',
  Accommodation: 'bg-indigo-500',
  Activities: 'bg-green-500',
  Shopping: 'bg-pink-500',
  Misc: 'bg-gray-500'
};

export default function Expenses() {
  const { expenses, addExpense, updateExpense, deleteExpense, totalSpent, remainingBudget, trip } = useTrip();
  const [isOpen, setIsOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    amount: '',
    category: 'Food',
    date: new Date().toISOString().split('T')[0]
  });

  const handleSubmit = () => {
    if (editingId) {
      updateExpense(editingId, formData);
    } else {
      addExpense(formData);
    }
    setIsOpen(false);
    setEditingId(null);
    resetForm();
  };

  const handleEdit = (expense) => {
    setFormData(expense);
    setEditingId(expense.id);
    setIsOpen(true);
  };

  const resetForm = () => {
    setFormData({
      title: '',
      amount: '',
      category: 'Food',
      date: new Date().toISOString().split('T')[0]
    });
  };

  // Calculate category stats
  const categoryStats = expenses.reduce((acc, curr) => {
    acc[curr.category] = (acc[curr.category] || 0) + Number(curr.amount);
    return acc;
  }, {});

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-foreground">Expenses</h1>
        <Dialog open={isOpen} onOpenChange={(open) => { setIsOpen(open); if(!open) { setEditingId(null); resetForm(); } }}>
          <DialogTrigger asChild>
            <Button className="rounded-full gap-2 shadow-lg bg-gradient-primary hover:brightness-110 border-none">
              <Plus size={18} /> Add Expense
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{editingId ? 'Edit Expense' : 'Add New Expense'}</DialogTitle>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="space-y-2">
                <Label>Title</Label>
                <Input placeholder="Dinner at..." value={formData.title} onChange={(e) => setFormData({...formData, title: e.target.value})} />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Amount ($)</Label>
                  <Input type="number" value={formData.amount} onChange={(e) => setFormData({...formData, amount: e.target.value})} />
                </div>
                <div className="space-y-2">
                  <Label>Category</Label>
                  <Select value={formData.category} onValueChange={(val) => setFormData({...formData, category: val})}>
                    <SelectTrigger>
                      <SelectValue placeholder="Category" />
                    </SelectTrigger>
                    <SelectContent>
                       {CATEGORIES.map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="space-y-2">
                 <Label>Date</Label>
                 <Input type="date" value={formData.date} onChange={(e) => setFormData({...formData, date: e.target.value})} />
              </div>
            </div>
            <DialogFooter>
              <Button onClick={handleSubmit}>{editingId ? 'Update' : 'Add Expense'}</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Chart & Summary */}
        <div className="space-y-6 lg:col-span-1">
           <Card className="border-none shadow-md bg-white">
             <CardHeader>
               <CardTitle>Budget Overview</CardTitle>
             </CardHeader>
             <CardContent className="space-y-4">
               <div className="flex justify-between items-center">
                 <span className="text-muted-foreground">Total Budget</span>
                 <span className="font-bold">${trip.budget}</span>
               </div>
               <div className="flex justify-between items-center">
                 <span className="text-muted-foreground">Spent</span>
                 <span className="font-bold text-destructive">-${totalSpent}</span>
               </div>
               <div className="pt-2 border-t border-border flex justify-between items-center">
                 <span className="font-medium">Remaining</span>
                 <span className={cn("font-bold text-xl", remainingBudget < 0 ? "text-destructive" : "text-emerald-600")}>
                   ${remainingBudget}
                 </span>
               </div>
             </CardContent>
           </Card>

           <Card className="border-none shadow-md bg-white">
             <CardHeader>
               <CardTitle>Category Breakdown</CardTitle>
             </CardHeader>
             <CardContent>
               <div className="space-y-3">
                  {Object.entries(categoryStats).length === 0 && (
                    <p className="text-sm text-muted-foreground text-center py-4">No expenses yet.</p>
                  )}
                  {Object.entries(categoryStats).map(([cat, amount]) => {
                    const percentage = ((amount / totalSpent) * 100).toFixed(0);
                    return (
                      <div key={cat} className="space-y-1">
                        <div className="flex justify-between text-sm">
                          <span className="flex items-center gap-2">
                            <span className={cn("w-2 h-2 rounded-full", CATEGORY_COLORS[cat] || 'bg-gray-500')} />
                            {cat}
                          </span>
                          <span className="font-medium">${amount} ({percentage}%)</span>
                        </div>
                        <div className="h-1.5 w-full bg-secondary rounded-full overflow-hidden">
                          <div 
                            className={cn("h-full", CATEGORY_COLORS[cat] || 'bg-gray-500')} 
                            style={{ width: `${percentage}%` }} 
                          />
                        </div>
                      </div>
                    );
                  })}
               </div>
             </CardContent>
           </Card>
        </div>

        {/* Right Column: Expense List */}
        <div className="lg:col-span-2 space-y-4">
          {expenses.length === 0 ? (
             <div className="text-center py-20 text-muted-foreground bg-secondary/30 rounded-3xl border-2 border-dashed border-border">
                <DollarSign className="mx-auto h-12 w-12 mb-4 opacity-50" />
                <p>No expenses recorded.</p>
             </div>
          ) : (
            expenses.slice().reverse().map((exp) => (
              <div key={exp.id} className="group flex items-center justify-between p-4 bg-white rounded-xl shadow-sm border border-border hover:border-primary/30 transition-colors">
                <div className="flex items-center gap-4">
                  <div className={cn(
                    "h-12 w-12 rounded-2xl flex items-center justify-center text-white font-bold text-lg shadow-sm", 
                    CATEGORY_COLORS[exp.category] || 'bg-gray-500'
                  )}>
                    {exp.category[0]}
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">{exp.title}</h3>
                    <p className="text-xs text-muted-foreground">{new Date(exp.date).toLocaleDateString()} • {exp.category}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-lg font-bold text-foreground">
                    ${exp.amount}
                  </span>
                  <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => handleEdit(exp)}>
                      <Edit2 size={14} />
                    </Button>
                    <Button variant="ghost" size="icon" className="h-8 w-8 hover:text-destructive" onClick={() => deleteExpense(exp.id)}>
                      <Trash2 size={14} />
                    </Button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
