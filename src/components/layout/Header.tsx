import React from 'react';
import { Bell, Menu, ShoppingCart } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { useQuery } from '@tanstack/react-query';
import { api } from '@/services/api';

interface HeaderProps {
  onMenuClick: () => void;
}

export const Header = React.memo(({ onMenuClick }: HeaderProps) => {
  const { data: reminders } = useQuery({
    queryKey: ['reminders'],
    queryFn: api.getReminders
  });

  const unreadCount = reminders?.filter(r => !r.isRead).length || 0;

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b bg-white px-6 shadow-sm">
      <Button variant="ghost" size="sm" className="lg:hidden" onClick={onMenuClick}>
        <Menu className="h-5 w-5" />
      </Button>
      
      <div className="flex items-center gap-2 font-bold text-xl text-primary-600">
        <ShoppingCart className="h-6 w-6" />
        <span className="hidden sm:inline-block">Smart Grocery</span>
      </div>

      <div className="ml-auto flex items-center gap-4">
        <Button variant="ghost" size="sm" className="relative">
          <Bell className="h-5 w-5 text-gray-600" />
          {unreadCount > 0 && (
            <span className="absolute top-1 right-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white">
              {unreadCount}
            </span>
          )}
        </Button>
        <div className="h-8 w-8 rounded-full bg-primary-100 flex items-center justify-center text-primary-700 font-medium">
          JD
        </div>
      </div>
    </header>
  );
});

Header.displayName = 'Header';