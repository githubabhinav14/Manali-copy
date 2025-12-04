import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from './components/ui/sonner';
import { TripProvider } from './context/TripContext';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import Tickets from './pages/Tickets';
import Hotels from './pages/Hotels';
import Expenses from './pages/Expenses';
import Photos from './pages/Photos';

function App() {
  return (
    <TripProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Dashboard />} />
            <Route path="tickets" element={<Tickets />} />
            <Route path="hotels" element={<Hotels />} />
            <Route path="expenses" element={<Expenses />} />
            <Route path="photos" element={<Photos />} />
          </Route>
        </Routes>
        <Toaster />
      </Router>
    </TripProvider>
  );
}

export default App;
