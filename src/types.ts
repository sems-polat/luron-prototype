// Luron AI Types for Voice Receptionist Demo

export interface Call {
  id: string;
  timestamp: Date;
  duration: number; // in seconds
  language: string;
  intent: CallIntent;
  status: CallStatus;
  customerName?: string;
  customerPhone: string;
  transcript: string;
  aiResponse: string;
  outcome: CallOutcome;
  handoffReason?: string;
}

export type CallIntent = 
  | 'booking_inquiry'
  | 'cancellation'
  | 'modification'
  | 'general_info'
  | 'complaint'
  | 'amenities'
  | 'directions'
  | 'pricing'
  | 'availability';

export type CallStatus = 'active' | 'completed' | 'transferred' | 'failed';

export type CallOutcome = 
  | 'booking_completed'
  | 'transferred_to_human'
  | 'information_provided'
  | 'callback_scheduled'
  | 'no_action_needed'
  | 'escalated';

export interface Booking {
  id: string;
  customerName: string;
  customerPhone: string;
  customerEmail?: string;
  checkIn: Date;
  checkOut: Date;
  roomType: RoomType;
  guests: number;
  specialRequests?: string;
  totalPrice: number;
  status: BookingStatus;
  createdAt: Date;
  source: 'ai_voice' | 'manual' | 'online';
}

export type BookingStatus = 'confirmed' | 'pending' | 'cancelled' | 'completed';

export interface RoomType {
  id: string;
  name: string;
  capacity: number;
  basePrice: number;
  amenities: string[];
  available: number;
}

export interface HotelStats {
  totalCalls: number;
  callsAnswered: number;
  missedCalls: number;
  averageCallDuration: number;
  bookingsFromAI: number;
  revenue: number;
  topLanguages: Array<{ language: string; count: number }>;
  satisfactionScore: number;
}

export interface AIAgent {
  id: string;
  name: string;
  status: 'active' | 'training' | 'offline';
  languages: string[];
  specialization: string[];
  callsHandled: number;
  successRate: number;
}

export interface User {
  id: string;
  name: string;
  role: 'manager' | 'receptionist' | 'admin';
  email: string;
  permissions: string[];
}
