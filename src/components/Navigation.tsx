import React from 'react';
import { Phone, BarChart3, Calendar, Settings, Mic, Users } from 'lucide-react';
import { clsx } from 'clsx';
import { useAppStore } from '../store';
import { Button } from './ui/index.ts';

const navigationItems = [
  { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
  { id: 'calls', label: 'Live Calls', icon: Phone },
  { id: 'bookings', label: 'Bookings', icon: Calendar },
  { id: 'settings', label: 'Settings', icon: Settings },
] as const;

export const Navigation: React.FC = () => {
  const { selectedView, setSelectedView, toggleCallSimulator, currentUser } = useAppStore();

  return (
    <nav className="bg-white border-r border-gray-200 w-64 min-h-screen flex flex-col">
      {/* Header */}
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center">
            <Mic className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-gray-900">Luron AI</h1>
            <p className="text-sm text-gray-500">Voice Receptionist</p>
          </div>
        </div>
      </div>

      {/* User Info */}
      <div className="p-4 border-b border-gray-200">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center">
            <Users className="w-5 h-5 text-primary-600" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-900">{currentUser?.name}</p>
            <p className="text-xs text-gray-500 capitalize">{currentUser?.role}</p>
          </div>
        </div>
      </div>

      {/* Navigation Items */}
      <div className="flex-1 p-4">
        <div className="space-y-2">
          {navigationItems.map((item) => {
            const Icon = item.icon;
            const isActive = selectedView === item.id;
            
            return (
              <button
                key={item.id}
                onClick={() => setSelectedView(item.id as any)}
                className={clsx(
                  'w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-left transition-colors',
                  isActive
                    ? 'bg-primary-50 text-primary-700 border border-primary-200'
                    : 'text-gray-700 hover:bg-gray-50'
                )}
              >
                <Icon className="w-5 h-5" />
                <span className="font-medium">{item.label}</span>
              </button>
            );
          })}
        </div>

        {/* Call Simulator */}
        <div className="mt-8 pt-4 border-t border-gray-200">
          <Button
            onClick={toggleCallSimulator}
            variant="outline"
            className="w-full"
            size="sm"
          >
            <Phone className="w-4 h-4 mr-2" />
            Simulate Call
          </Button>
        </div>
      </div>

      {/* Footer */}
      <div className="p-4 border-t border-gray-200">
        <p className="text-xs text-gray-500 text-center">
          Hotel Barcelona Demo
        </p>
      </div>
    </nav>
  );
};
