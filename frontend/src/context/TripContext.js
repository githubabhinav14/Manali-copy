import React, { createContext, useContext, useEffect, useState } from 'react';
import { v4 as uuidv4 } from 'uuid';

const TripContext = createContext();

const MOCK_TRIP = {
  id: 'default-trip',
  name: 'Summer Escape 2025',
  destination: 'Kyoto & Tokyo, Japan',
  startDate: '2025-06-15',
  endDate: '2025-06-30',
  budget: 5000,
  coverImage: 'https://images.unsplash.com/photo-1672841828482-45faa4c70e50?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1Nzh8MHwxfHNlYXJjaHwxfHx0cm9waWNhbCUyMGJlYWNoJTIwc3Vuc2V0fGVufDB8fHx8MTc2NDg0NjMwOHww&ixlib=rb-4.1.0&q=85',
  photoLink: '',
};

export const TripProvider = ({ children }) => {
  // Initialize state from localStorage or default
  const [trip, setTrip] = useState(() => {
    const saved = localStorage.getItem('trip_details');
    return saved ? JSON.parse(saved) : MOCK_TRIP;
  });

  const [tickets, setTickets] = useState(() => {
    const saved = localStorage.getItem('trip_tickets');
    return saved ? JSON.parse(saved) : [];
  });

  const [hotels, setHotels] = useState(() => {
    const saved = localStorage.getItem('trip_hotels');
    return saved ? JSON.parse(saved) : [];
  });

  const [expenses, setExpenses] = useState(() => {
    const saved = localStorage.getItem('trip_expenses');
    return saved ? JSON.parse(saved) : [];
  });

  // Persist effects
  useEffect(() => {
    localStorage.setItem('trip_details', JSON.stringify(trip));
  }, [trip]);

  useEffect(() => {
    localStorage.setItem('trip_tickets', JSON.stringify(tickets));
  }, [tickets]);

  useEffect(() => {
    localStorage.setItem('trip_hotels', JSON.stringify(hotels));
  }, [hotels]);

  useEffect(() => {
    localStorage.setItem('trip_expenses', JSON.stringify(expenses));
  }, [expenses]);

  // Actions
  const updateTrip = (data) => setTrip({ ...trip, ...data });

  const addTicket = (ticket) => setTickets([...tickets, { ...ticket, id: uuidv4() }]);
  const updateTicket = (id, data) => setTickets(tickets.map(t => t.id === id ? { ...t, ...data } : t));
  const deleteTicket = (id) => setTickets(tickets.filter(t => t.id !== id));

  const addHotel = (hotel) => setHotels([...hotels, { ...hotel, id: uuidv4() }]);
  const updateHotel = (id, data) => setHotels(hotels.map(h => h.id === id ? { ...h, ...data } : h));
  const deleteHotel = (id) => setHotels(hotels.filter(h => h.id !== id));

  const addExpense = (expense) => setExpenses([...expenses, { ...expense, id: uuidv4() }]);
  const updateExpense = (id, data) => setExpenses(expenses.map(e => e.id === id ? { ...e, ...data } : e));
  const deleteExpense = (id) => setExpenses(expenses.filter(e => e.id !== id));

  // Derived State
  const totalSpent = expenses.reduce((sum, e) => sum + Number(e.amount), 0);
  const remainingBudget = trip.budget - totalSpent;

  return (
    <TripContext.Provider value={{
      trip, updateTrip,
      tickets, addTicket, updateTicket, deleteTicket,
      hotels, addHotel, updateHotel, deleteHotel,
      expenses, addExpense, updateExpense, deleteExpense,
      totalSpent, remainingBudget
    }}>
      {children}
    </TripContext.Provider>
  );
};

export const useTrip = () => useContext(TripContext);
