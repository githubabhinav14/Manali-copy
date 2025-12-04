import React from 'react';
import { Outlet, useLocation, Link } from 'react-router-dom';
import { Home, Train, Hotel, DollarSign, Image as ImageIcon, PlusCircle } from 'lucide-react';
import { cn } from '../lib/utils';

const NavItem = ({ to, icon: Icon, label, active }) => (
  <Link
    to={to}
    className={cn(
      "flex flex-col items-center justify-center w-full py-2 md:py-3 md:flex-row md:justify-start md:px-6 md:gap-3 transition-all duration-200",
      active 
        ? "text-primary bg-primary/10 font-semibold" 
        : "text-muted-foreground hover:text-foreground hover:bg-secondary/50"
    )}
  >
    <Icon size={22} strokeWidth={active ? 2.5 : 2} />
    <span className="text-[10px] md:text-sm mt-1 md:mt-0">{label}</span>
  </Link>
);

const Layout = () => {
  const location = useLocation();

  const navItems = [
    { to: '/', icon: Home, label: 'Home' },
    { to: '/tickets', icon: Train, label: 'Tickets' },
    { to: '/hotels', icon: Hotel, label: 'Hotels' },
    { to: '/expenses', icon: DollarSign, label: 'Expenses' },
    { to: '/photos', icon: ImageIcon, label: 'Photos' },
  ];

  return (
    <div className="min-h-screen bg-background font-sans flex flex-col md:flex-row pb-20 md:pb-0">
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex flex-col w-64 border-r border-border bg-card h-screen sticky top-0 z-50 shadow-sm">
        <div className="p-6 border-b border-border">
          <h1 className="text-2xl font-bold text-primary tracking-tight flex items-center gap-2">
            <span className="bg-gradient-primary bg-clip-text text-transparent">Nomad</span>
            <span className="text-foreground">Trip</span>
          </h1>
        </div>
        <nav className="flex-1 py-6 space-y-1">
          {navItems.map((item) => (
            <NavItem 
              key={item.to} 
              {...item} 
              active={location.pathname === item.to} 
            />
          ))}
        </nav>
        <div className="p-6 border-t border-border">
          <div className="text-xs text-muted-foreground text-center">
            Built for Travelers
          </div>
        </div>
      </aside>

      {/* Mobile Top Bar */}
      <header className="md:hidden fixed top-0 left-0 right-0 h-16 bg-card/90 backdrop-blur-md border-b border-border z-50 flex items-center justify-center px-4">
         <h1 className="text-xl font-bold text-primary tracking-tight flex items-center gap-2">
            <span className="bg-gradient-primary bg-clip-text text-transparent">Nomad</span>
            <span className="text-foreground">Trip</span>
          </h1>
      </header>

      {/* Main Content */}
      <main className="flex-1 p-4 md:p-8 pt-20 md:pt-8 max-w-7xl mx-auto w-full animate-in fade-in duration-500">
        <Outlet />
      </main>

      {/* Mobile Bottom Nav */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-card/95 backdrop-blur-lg border-t border-border z-50 flex justify-between pb-safe-area">
        {navItems.map((item) => (
          <NavItem 
            key={item.to} 
            {...item} 
            active={location.pathname === item.to} 
          />
        ))}
      </nav>
    </div>
  );
};

export default Layout;
