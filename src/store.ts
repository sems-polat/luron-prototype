import { create } from 'zustand';
import { Call, Booking, HotelStats, AIAgent, User } from './types';

interface AppState {
  // Current user and auth
  currentUser: User | null;
  
  // Real-time data
  activeCalls: Call[];
  recentCalls: Call[];
  bookings: Booking[];
  stats: HotelStats;
  aiAgents: AIAgent[];
  
  // UI state
  selectedView: 'dashboard' | 'calls' | 'bookings' | 'settings';
  isCallSimulatorOpen: boolean;
  
  // Actions
  setCurrentUser: (user: User) => void;
  addCall: (call: Call) => void;
  updateCall: (callId: string, updates: Partial<Call>) => void;
  addBooking: (booking: Booking) => void;
  setSelectedView: (view: AppState['selectedView']) => void;
  toggleCallSimulator: () => void;
  updateStats: (stats: Partial<HotelStats>) => void;
}

// Mock data for demo
const mockStats: HotelStats = {
  totalCalls: 247,
  callsAnswered: 234,
  missedCalls: 13,
  averageCallDuration: 180,
  bookingsFromAI: 89,
  revenue: 45670,
  topLanguages: [
    { language: 'Spanish', count: 120 },
    { language: 'English', count: 89 },
    { language: 'French', count: 25 },
    { language: 'German', count: 13 }
  ],
  satisfactionScore: 4.7
};

const mockAIAgents: AIAgent[] = [
  {
    id: '1',
    name: 'Sofia - Multilingual Assistant',
    status: 'active',
    languages: ['Spanish', 'English', 'French', 'Catalan'],
    specialization: ['bookings', 'general_info'],
    callsHandled: 156,
    successRate: 94.2
  },
  {
    id: '2',
    name: 'Marcus - Business Assistant',
    status: 'active',
    languages: ['English', 'German', 'Italian'],
    specialization: ['corporate_bookings', 'events'],
    callsHandled: 78,
    successRate: 96.8
  }
];

const mockUser: User = {
  id: '1',
  name: 'Sarah Martinez',
  role: 'manager',
  email: 'sarah@hotelbarcelona.com',
  permissions: ['view_analytics', 'manage_bookings', 'configure_ai']
};

export const useAppStore = create<AppState>((set, get) => ({
  currentUser: mockUser,
  activeCalls: [],
  recentCalls: [],
  bookings: [],
  stats: mockStats,
  aiAgents: mockAIAgents,
  selectedView: 'dashboard',
  isCallSimulatorOpen: false,
  
  setCurrentUser: (user) => set({ currentUser: user }),
  
  addCall: (call) => set((state) => ({
    activeCalls: call.status === 'active' ? [...state.activeCalls, call] : state.activeCalls,
    recentCalls: [call, ...state.recentCalls].slice(0, 50) // Keep last 50 calls
  })),
  
  updateCall: (callId, updates) => set((state) => ({
    activeCalls: state.activeCalls.map(call => 
      call.id === callId ? { ...call, ...updates } : call
    ),
    recentCalls: state.recentCalls.map(call => 
      call.id === callId ? { ...call, ...updates } : call
    )
  })),
  
  addBooking: (booking) => set((state) => ({
    bookings: [booking, ...state.bookings]
  })),
  
  setSelectedView: (view) => set({ selectedView: view }),
  
  toggleCallSimulator: () => set((state) => ({
    isCallSimulatorOpen: !state.isCallSimulatorOpen
  })),
  
  updateStats: (newStats) => set((state) => ({
    stats: { ...state.stats, ...newStats }
  }))
}));
