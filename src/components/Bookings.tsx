import React, { useState } from 'react';
import { Calendar, Phone, Mail, Bed, Users, CheckCircle, Clock, X } from 'lucide-react';
import { Card, CardHeader, CardTitle } from './ui/Card.tsx';
import { Badge } from './ui/Badge.tsx';
import { Button } from './ui/Button.tsx';
import { useAppStore } from '../store';
import { Booking, RoomType } from '../types';

// Mock room types for the hotel
const roomTypes: RoomType[] = [
  {
    id: 'standard',
    name: 'Standard Double Room',
    capacity: 2,
    basePrice: 120,
    amenities: ['Free WiFi', 'Air Conditioning', 'Private Bathroom'],
    available: 8
  },
  {
    id: 'deluxe',
    name: 'Deluxe Suite',
    capacity: 4,
    basePrice: 200,
    amenities: ['Free WiFi', 'Air Conditioning', 'Private Bathroom', 'Balcony', 'Minibar'],
    available: 3
  },
  {
    id: 'family',
    name: 'Family Room',
    capacity: 6,
    basePrice: 280,
    amenities: ['Free WiFi', 'Air Conditioning', 'Private Bathroom', 'Separate Living Area'],
    available: 2
  }
];

// Mock bookings created by AI
const mockBookings: Booking[] = [
  {
    id: 'book-1',
    customerName: 'John Smith',
    customerPhone: '+1-555-0123',
    customerEmail: 'john@email.com',
    checkIn: new Date('2025-09-25'),
    checkOut: new Date('2025-09-27'),
    roomType: roomTypes[0],
    guests: 2,
    specialRequests: 'Late check-in requested',
    totalPrice: 240,
    status: 'confirmed',
    createdAt: new Date('2025-09-22T10:30:00'),
    source: 'ai_voice'
  },
  {
    id: 'book-2',
    customerName: 'María García',
    customerPhone: '+34-123-456-789',
    customerEmail: 'maria@email.com',
    checkIn: new Date('2025-09-23'),
    checkOut: new Date('2025-09-25'),
    roomType: roomTypes[1],
    guests: 2,
    specialRequests: 'Quiet room preferred',
    totalPrice: 400,
    status: 'confirmed',
    createdAt: new Date('2025-09-22T14:15:00'),
    source: 'ai_voice'
  },
  {
    id: 'book-3',
    customerName: 'Pierre Dubois',
    customerPhone: '+33-1-23-45-67-89',
    customerEmail: 'pierre@email.com',
    checkIn: new Date('2025-09-28'),
    checkOut: new Date('2025-10-01'),
    roomType: roomTypes[2],
    guests: 4,
    totalPrice: 840,
    status: 'pending',
    createdAt: new Date('2025-09-22T16:45:00'),
    source: 'ai_voice'
  }
];

const BookingCard: React.FC<{ booking: Booking }> = ({ booking }) => {
  const getStatusColor = (status: Booking['status']) => {
    switch (status) {
      case 'confirmed': return 'success';
      case 'pending': return 'warning';
      case 'cancelled': return 'error';
      case 'completed': return 'info';
      default: return 'default';
    }
  };

  const getSourceBadge = (source: Booking['source']) => {
    switch (source) {
      case 'ai_voice':
        return <Badge variant="info" size="sm">🤖 AI Booked</Badge>;
      case 'manual':
        return <Badge variant="default" size="sm">👤 Manual</Badge>;
      case 'online':
        return <Badge variant="success" size="sm">💻 Online</Badge>;
      default:
        return null;
    }
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', { 
      weekday: 'short', 
      month: 'short', 
      day: 'numeric' 
    });
  };

  const nights = Math.ceil((booking.checkOut.getTime() - booking.checkIn.getTime()) / (1000 * 60 * 60 * 24));

  return (
    <Card className="hover:shadow-lg transition-shadow">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center space-x-3">
              <h3 className="font-semibold text-gray-900">{booking.customerName}</h3>
              <Badge variant={getStatusColor(booking.status)} size="sm">
                {booking.status}
              </Badge>
              {getSourceBadge(booking.source)}
            </div>
            <div className="text-right">
              <div className="text-lg font-bold text-gray-900">€{booking.totalPrice}</div>
              <div className="text-sm text-gray-500">{nights} night{nights > 1 ? 's' : ''}</div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div className="space-y-2">
              <div className="flex items-center space-x-2 text-sm">
                <Phone className="w-4 h-4 text-gray-400" />
                <span>{booking.customerPhone}</span>
              </div>
              {booking.customerEmail && (
                <div className="flex items-center space-x-2 text-sm">
                  <Mail className="w-4 h-4 text-gray-400" />
                  <span>{booking.customerEmail}</span>
                </div>
              )}
              <div className="flex items-center space-x-2 text-sm">
                <Users className="w-4 h-4 text-gray-400" />
                <span>{booking.guests} guest{booking.guests > 1 ? 's' : ''}</span>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center space-x-2 text-sm">
                <Calendar className="w-4 h-4 text-gray-400" />
                <span>{formatDate(booking.checkIn)} - {formatDate(booking.checkOut)}</span>
              </div>
              <div className="flex items-center space-x-2 text-sm">
                <Bed className="w-4 h-4 text-gray-400" />
                <span>{booking.roomType.name}</span>
              </div>
              <div className="flex items-center space-x-2 text-sm">
                <Clock className="w-4 h-4 text-gray-400" />
                <span>Booked {booking.createdAt.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span>
              </div>
            </div>
          </div>

          {booking.specialRequests && (
            <div className="bg-blue-50 p-3 rounded-lg mb-4">
              <p className="text-sm text-blue-800">
                <span className="font-medium">Special Requests: </span>
                {booking.specialRequests}
              </p>
            </div>
          )}

          <div className="flex items-center space-x-2">
            <Button size="sm" variant="outline">
              View Details
            </Button>
            <Button size="sm" variant="outline">
              Contact Guest
            </Button>
            {booking.status === 'pending' && (
              <>
                <Button size="sm" variant="success">
                  <CheckCircle className="w-4 h-4 mr-1" />
                  Confirm
                </Button>
                <Button size="sm" variant="error">
                  <X className="w-4 h-4 mr-1" />
                  Cancel
                </Button>
              </>
            )}
          </div>
        </div>
      </div>
    </Card>
  );
};

const RoomAvailability: React.FC = () => {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center">
          <Bed className="w-5 h-5 mr-2" />
          Room Availability
        </CardTitle>
      </CardHeader>
      <div className="space-y-4">
        {roomTypes.map((room) => (
          <div key={room.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <div>
              <h4 className="font-medium text-gray-900">{room.name}</h4>
              <p className="text-sm text-gray-600">
                Up to {room.capacity} guests • €{room.basePrice}/night
              </p>
              <div className="flex flex-wrap gap-1 mt-1">
                {room.amenities.slice(0, 2).map((amenity) => (
                  <Badge key={amenity} variant="default" size="sm">
                    {amenity}
                  </Badge>
                ))}
                {room.amenities.length > 2 && (
                  <Badge variant="default" size="sm">
                    +{room.amenities.length - 2} more
                  </Badge>
                )}
              </div>
            </div>
            <div className="text-right">
              <div className={`text-lg font-bold ${
                room.available > 0 ? 'text-success-600' : 'text-error-600'
              }`}>
                {room.available}
              </div>
              <div className="text-sm text-gray-500">available</div>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
};

export const Bookings: React.FC = () => {
  const { bookings: storeBookings } = useAppStore();
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'confirmed' | 'pending'>('all');
  
  // Combine mock bookings with store bookings for demo
  const allBookings = [...mockBookings, ...storeBookings];
  
  const filteredBookings = allBookings.filter(booking => {
    if (selectedFilter === 'all') return true;
    return booking.status === selectedFilter;
  });

  const stats = {
    total: allBookings.length,
    confirmed: allBookings.filter(b => b.status === 'confirmed').length,
    pending: allBookings.filter(b => b.status === 'pending').length,
    aiGenerated: allBookings.filter(b => b.source === 'ai_voice').length,
    totalRevenue: allBookings.reduce((sum, b) => sum + b.totalPrice, 0)
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Bookings Management</h1>
          <p className="text-gray-600">Manage reservations created by AI and manual entries</p>
        </div>
        
        <Button>
          <Calendar className="w-4 h-4 mr-2" />
          New Booking
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        <Card padding="sm">
          <div className="text-center">
            <div className="text-2xl font-bold text-gray-900">{stats.total}</div>
            <div className="text-sm text-gray-600">Total Bookings</div>
          </div>
        </Card>
        
        <Card padding="sm">
          <div className="text-center">
            <div className="text-2xl font-bold text-success-600">{stats.confirmed}</div>
            <div className="text-sm text-gray-600">Confirmed</div>
          </div>
        </Card>
        
        <Card padding="sm">
          <div className="text-center">
            <div className="text-2xl font-bold text-warning-600">{stats.pending}</div>
            <div className="text-sm text-gray-600">Pending</div>
          </div>
        </Card>
        
        <Card padding="sm">
          <div className="text-center">
            <div className="text-2xl font-bold text-primary-600">{stats.aiGenerated}</div>
            <div className="text-sm text-gray-600">AI Generated</div>
          </div>
        </Card>
        
        <Card padding="sm">
          <div className="text-center">
            <div className="text-2xl font-bold text-gray-900">€{stats.totalRevenue.toLocaleString()}</div>
            <div className="text-sm text-gray-600">Total Revenue</div>
          </div>
        </Card>
      </div>

      {/* AI Success Message */}
      <Card className="bg-success-50 border-l-4 border-l-success-500">
        <div className="flex items-center space-x-3">
          <CheckCircle className="w-5 h-5 text-success-600" />
          <div>
            <h3 className="font-medium text-success-800">AI Booking Success</h3>
            <p className="text-sm text-success-700">
              {stats.aiGenerated} of {stats.total} bookings were automatically created by the AI voice assistant, 
              generating €{allBookings.filter(b => b.source === 'ai_voice').reduce((sum, b) => sum + b.totalPrice, 0).toLocaleString()} in revenue!
            </p>
          </div>
        </div>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Bookings List */}
        <div className="lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900">Recent Bookings</h2>
            <div className="flex space-x-2">
              <Button
                variant={selectedFilter === 'all' ? 'primary' : 'outline'}
                size="sm"
                onClick={() => setSelectedFilter('all')}
              >
                All
              </Button>
              <Button
                variant={selectedFilter === 'confirmed' ? 'primary' : 'outline'}
                size="sm"
                onClick={() => setSelectedFilter('confirmed')}
              >
                Confirmed
              </Button>
              <Button
                variant={selectedFilter === 'pending' ? 'primary' : 'outline'}
                size="sm"
                onClick={() => setSelectedFilter('pending')}
              >
                Pending
              </Button>
            </div>
          </div>

          <div className="space-y-4">
            {filteredBookings.map((booking) => (
              <BookingCard key={booking.id} booking={booking} />
            ))}
            
            {filteredBookings.length === 0 && (
              <Card>
                <div className="text-center py-8">
                  <Calendar className="w-12 h-12 mx-auto text-gray-400 mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">No bookings found</h3>
                  <p className="text-gray-600">
                    {selectedFilter === 'all' 
                      ? 'Try using the call simulator to create AI-generated bookings'
                      : `No ${selectedFilter} bookings available`
                    }
                  </p>
                </div>
              </Card>
            )}
          </div>
        </div>

        {/* Room Availability */}
        <div>
          <RoomAvailability />
        </div>
      </div>
    </div>
  );
};
