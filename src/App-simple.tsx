import { useState, useEffect } from 'react';

function App() {
  const [activeView, setActiveView] = useState('dashboard');
  const [currentUser, setCurrentUser] = useState('sarah'); // 'sarah' or 'luis'
  const [callCount, setCallCount] = useState(247);
  const [isCallActive, setIsCallActive] = useState(false);
  const [currentCall, setCurrentCall] = useState(null);
  const [bookings, setBookings] = useState([
    { id: 1, customer: 'John Smith', phone: '+1-555-0123', room: 'Standard', amount: 240, status: 'confirmed', source: 'AI', language: 'English' },
    { id: 2, customer: 'María García', phone: '+34-123-456-789', room: 'Deluxe', amount: 400, status: 'confirmed', source: 'AI', language: 'Spanish' },
  ]);
  const [notifications, setNotifications] = useState([]);
  const [callTranscript, setCallTranscript] = useState('');
  const [aiResponse, setAiResponse] = useState('');

  const callScenarios = [
    {
      customer: 'Pierre Dubois',
      phone: '+33-1-23-45-67-89',
      language: 'French',
      transcript: 'Bonjour, je voudrais réserver une chambre pour le week-end prochain...',
      aiResponse: 'Bonjour Pierre! Je serais ravi de vous aider avec votre réservation. Pour le week-end prochain, nous avons de la disponibilité. Combien de personnes seront-elles?',
      intent: 'booking',
      outcome: 'booking'
    },
    {
      customer: 'Hans Mueller', 
      phone: '+49-30-12345678',
      language: 'German',
      transcript: 'Guten Tag, ich brauche Hilfe bei meiner Reservierung...',
      aiResponse: 'Guten Tag Herr Mueller! Gerne helfe ich Ihnen mit Ihrer Reservierung. Können Sie mir bitte Ihre Buchungsnummer geben?',
      intent: 'modification',
      outcome: 'transfer'
    },
    {
      customer: 'Emma Wilson',
      phone: '+44-20-7946-0958', 
      language: 'English',
      transcript: 'Hi, I need to book 3 rooms for a corporate event next month...',
      aiResponse: 'Hello Emma! I\'d be happy to help with your corporate booking. For 3 rooms next month, let me check our availability and corporate rates.',
      intent: 'corporate_booking',
      outcome: 'booking'
    }
  ];

  const startCall = () => {
    const scenario = callScenarios[Math.floor(Math.random() * callScenarios.length)];
    setCurrentCall(scenario);
    setCallTranscript(scenario.transcript);
    setAiResponse(scenario.aiResponse);
    setIsCallActive(true);
    
    // Add notification
    setNotifications(prev => [...prev, {
      id: Date.now(),
      type: 'call_started',
      message: `New call from ${scenario.customer} (${scenario.language})`,
      timestamp: new Date()
    }]);

    // Simulate call completion
    setTimeout(() => {
      setIsCallActive(false);
      setCallCount(prev => prev + 1);
      
      if (scenario.outcome === 'booking') {
        // Add new booking
        const newBooking = {
          id: bookings.length + 1,
          customer: scenario.customer,
          phone: scenario.phone,
          room: scenario.intent === 'corporate_booking' ? 'Multiple Rooms' : 'Deluxe',
          amount: scenario.intent === 'corporate_booking' ? 1200 : 280,
          status: 'confirmed',
          source: 'AI',
          language: scenario.language
        };
        setBookings(prev => [...prev, newBooking]);
        
        setNotifications(prev => [...prev, {
          id: Date.now() + 1,
          type: 'booking_created',
          message: `✅ Booking confirmed for ${scenario.customer}`,
          timestamp: new Date()
        }]);
      } else if (scenario.outcome === 'transfer') {
        setNotifications(prev => [...prev, {
          id: Date.now() + 1,
          type: 'transfer_needed',
          message: `🔄 Call transferred to Luis - Complex request needs human help`,
          timestamp: new Date()
        }]);
      }
      
      setCurrentCall(null);
      setCallTranscript('');
      setAiResponse('');
    }, 8000);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold">L</span>
                </div>
                <h1 className="text-xl font-bold text-gray-900">Luron AI</h1>
                <span className="text-gray-500">Voice Receptionist Demo</span>
              </div>
              
              {/* User Role Switcher */}
              <div className="flex items-center space-x-2 bg-gray-100 rounded-lg p-1">
                <button
                  onClick={() => setCurrentUser('sarah')}
                  className={`px-3 py-1 rounded text-sm font-medium transition-colors ${
                    currentUser === 'sarah' 
                      ? 'bg-white text-gray-900 shadow-sm' 
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  👩‍💼 Sarah (Manager)
                </button>
                <button
                  onClick={() => setCurrentUser('luis')}
                  className={`px-3 py-1 rounded text-sm font-medium transition-colors ${
                    currentUser === 'luis' 
                      ? 'bg-white text-gray-900 shadow-sm' 
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  👨‍💼 Luis (Receptionist)
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <nav className="w-64 bg-white border-r min-h-screen">
          <div className="p-4">
            <div className="space-y-2">
              {['dashboard', 'calls', 'bookings', 'settings'].map((view) => (
                <button
                  key={view}
                  onClick={() => setActiveView(view)}
                  className={`w-full text-left px-3 py-2 rounded-lg capitalize ${
                    activeView === view 
                      ? 'bg-blue-50 text-blue-700 border border-blue-200' 
                      : 'text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  {view}
                </button>
              ))}
            </div>

            <div className="mt-8 pt-4 border-t">
              <button
                onClick={startCall}
                disabled={isCallActive}
                className="w-full bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50"
              >
                {isCallActive ? 'Call Active...' : 'Simulate Call'}
              </button>
            </div>
          </div>
        </nav>

        {/* Main Content */}
        <main className="flex-1 p-6">
          {activeView === 'dashboard' && (
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Dashboard</h2>
              
              {/* Stats Grid */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                <div className="bg-white p-6 rounded-lg shadow border">
                  <div className="text-sm font-medium text-gray-600">Total Calls</div>
                  <div className="text-2xl font-bold text-gray-900">{callCount}</div>
                  <div className="text-sm text-green-600">+12.5% vs last week</div>
                </div>
                
                <div className="bg-white p-6 rounded-lg shadow border">
                  <div className="text-sm font-medium text-gray-600">Answer Rate</div>
                  <div className="text-2xl font-bold text-gray-900">94.8%</div>
                  <div className="text-sm text-green-600">+2.3% vs last week</div>
                </div>
                
                <div className="bg-white p-6 rounded-lg shadow border">
                  <div className="text-sm font-medium text-gray-600">AI Bookings</div>
                  <div className="text-2xl font-bold text-gray-900">89</div>
                  <div className="text-sm text-green-600">+18.2% vs last week</div>
                </div>
                
                <div className="bg-white p-6 rounded-lg shadow border">
                  <div className="text-sm font-medium text-gray-600">Revenue</div>
                  <div className="text-2xl font-bold text-gray-900">€45,670</div>
                  <div className="text-sm text-green-600">+24.1% vs last week</div>
                </div>
              </div>

              {/* Real-time Notifications */}
              {notifications.length > 0 && (
                <div className="mb-6 space-y-2">
                  {notifications.slice(-3).map((notification) => (
                    <div key={notification.id} className={`p-3 rounded-lg border ${
                      notification.type === 'booking_created' ? 'bg-green-50 border-green-200' :
                      notification.type === 'transfer_needed' ? 'bg-yellow-50 border-yellow-200' :
                      'bg-blue-50 border-blue-200'
                    }`}>
                      <p className="text-sm font-medium">{notification.message}</p>
                      <p className="text-xs text-gray-500">{notification.timestamp.toLocaleTimeString()}</p>
                    </div>
                  ))}
                </div>
              )}

              {/* Active Call Status */}
              {isCallActive && currentCall && (
                <div className="bg-green-50 border border-green-200 p-6 rounded-lg mb-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse mr-3"></div>
                      <div>
                        <h3 className="font-medium text-green-800">AI Call Active</h3>
                        <p className="text-sm text-green-600">
                          {currentCall.customer} • {currentCall.phone} • {currentCall.language}
                        </p>
                      </div>
                    </div>
                    <span className="bg-green-100 text-green-800 px-2 py-1 rounded text-xs">Live</span>
                  </div>
                  
                  {/* Real-time Conversation */}
                  <div className="space-y-3">
                    <div className="bg-blue-100 p-3 rounded border-l-4 border-blue-500">
                      <p className="text-sm font-medium text-blue-800">Customer:</p>
                      <p className="text-blue-700">{callTranscript}</p>
                    </div>
                    
                    <div className="bg-green-100 p-3 rounded border-l-4 border-green-500">
                      <p className="text-sm font-medium text-green-800">Luron AI:</p>
                      <p className="text-green-700">{aiResponse}</p>
                    </div>
                  </div>
                </div>
              )}

              {/* Features */}
              <div className="bg-white p-6 rounded-lg shadow border">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Luron AI Features</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex items-start space-x-3">
                    <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                      <span className="text-blue-600 text-sm">🌍</span>
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-900">Multilingual Support</h4>
                      <p className="text-sm text-gray-600">Handle calls in 95+ languages including Spanish, English, French, German</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-3">
                    <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                      <span className="text-green-600 text-sm">📞</span>
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-900">24/7 Availability</h4>
                      <p className="text-sm text-gray-600">Never miss a booking - AI handles calls round the clock</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-3">
                    <div className="w-8 h-8 bg-orange-100 rounded-lg flex items-center justify-center">
                      <span className="text-orange-600 text-sm">🏨</span>
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-900">Hotel Integration</h4>
                      <p className="text-sm text-gray-600">Direct booking to your PMS system with real-time availability</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-3">
                    <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center">
                      <span className="text-purple-600 text-sm">🤖</span>
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-900">Smart Transfers</h4>
                      <p className="text-sm text-gray-600">Seamlessly transfer complex requests to human staff</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeView === 'calls' && (
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Live Calls & Activity</h2>
              
              {/* Luis's Relief Message */}
              <div className="bg-blue-50 border border-blue-200 p-4 rounded-lg mb-6">
                <h3 className="font-medium text-blue-800">For Luis (Receptionist)</h3>
                <p className="text-sm text-blue-700 mt-1">
                  Great news! The AI is handling most calls automatically. You can now focus on 
                  in-person guests and only need to step in for complex situations.
                </p>
              </div>

              {/* Active Call Monitor */}
              {isCallActive && currentCall && (
                <div className="bg-green-50 border border-green-200 p-4 rounded-lg mb-6">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-medium text-green-800">🤖 AI Currently Handling Call</h3>
                    <span className="bg-green-100 text-green-800 px-2 py-1 rounded text-xs">No action needed</span>
                  </div>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <p><span className="font-medium">Customer:</span> {currentCall.customer}</p>
                      <p><span className="font-medium">Language:</span> {currentCall.language}</p>
                    </div>
                    <div>
                      <p><span className="font-medium">Intent:</span> {currentCall.intent.replace('_', ' ')}</p>
                      <p><span className="font-medium">Expected outcome:</span> {currentCall.outcome === 'transfer' ? 'May need transfer' : 'AI will handle'}</p>
                    </div>
                  </div>
                  {currentCall.outcome === 'transfer' && (
                    <div className="mt-3 p-2 bg-yellow-100 rounded border">
                      <p className="text-yellow-800 text-sm">⚠️ This call may require human assistance - be ready to take over</p>
                    </div>
                  )}
                </div>
              )}

              {/* Transfer Notifications */}
              {notifications.filter(n => n.type === 'transfer_needed').length > 0 && (
                <div className="bg-yellow-50 border border-yellow-200 p-4 rounded-lg mb-6">
                  <h3 className="font-medium text-yellow-800">📞 Calls Requiring Your Attention</h3>
                  <div className="mt-2 space-y-2">
                    {notifications.filter(n => n.type === 'transfer_needed').slice(-2).map((notification) => (
                      <div key={notification.id} className="flex items-center justify-between p-2 bg-yellow-100 rounded">
                        <span className="text-sm text-yellow-700">{notification.message}</span>
                        <button className="bg-yellow-600 text-white px-3 py-1 rounded text-xs hover:bg-yellow-700">
                          Take Call
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Performance Stats for Luis */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <div className="bg-white p-4 rounded-lg shadow border text-center">
                  <div className="text-2xl font-bold text-green-600">94.2%</div>
                  <div className="text-sm text-gray-600">AI Success Rate</div>
                  <div className="text-xs text-green-600">You handle only 5.8% of calls</div>
                </div>
                <div className="bg-white p-4 rounded-lg shadow border text-center">
                  <div className="text-2xl font-bold text-blue-600">{Math.max(0, 8 - notifications.filter(n => n.type === 'transfer_needed').length)}</div>
                  <div className="text-sm text-gray-600">Transfers Today</div>
                  <div className="text-xs text-blue-600">Down 60% from before AI</div>
                </div>
                <div className="bg-white p-4 rounded-lg shadow border text-center">
                  <div className="text-2xl font-bold text-purple-600">85%</div>
                  <div className="text-sm text-gray-600">Time Saved</div>
                  <div className="text-xs text-purple-600">Focus on in-person guests</div>
                </div>
              </div>
              
              {/* Recent Activity Feed */}
              <div className="bg-white p-6 rounded-lg shadow border">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent AI Activity</h3>
                {notifications.length === 0 ? (
                  <p className="text-gray-600">Use the "Simulate Call" button to see AI in action</p>
                ) : (
                  <div className="space-y-3">
                    {notifications.slice(-5).reverse().map((notification) => (
                      <div key={notification.id} className="flex items-center justify-between p-3 bg-gray-50 rounded">
                        <div>
                          <p className="text-sm font-medium">{notification.message}</p>
                          <p className="text-xs text-gray-500">{notification.timestamp.toLocaleTimeString()}</p>
                        </div>
                        <span className={`px-2 py-1 rounded text-xs ${
                          notification.type === 'booking_created' ? 'bg-green-100 text-green-800' :
                          notification.type === 'transfer_needed' ? 'bg-yellow-100 text-yellow-800' :
                          'bg-blue-100 text-blue-800'
                        }`}>
                          {notification.type.replace('_', ' ')}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {activeView === 'bookings' && (
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Bookings Management</h2>
              
              {/* AI Success Stats */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                <div className="bg-white p-4 rounded-lg shadow border text-center">
                  <div className="text-2xl font-bold text-gray-900">{bookings.length}</div>
                  <div className="text-sm text-gray-600">Total Bookings</div>
                </div>
                <div className="bg-white p-4 rounded-lg shadow border text-center">
                  <div className="text-2xl font-bold text-blue-600">{bookings.filter(b => b.source === 'AI').length}</div>
                  <div className="text-sm text-gray-600">AI Generated</div>
                </div>
                <div className="bg-white p-4 rounded-lg shadow border text-center">
                  <div className="text-2xl font-bold text-green-600">€{bookings.reduce((sum, b) => sum + b.amount, 0).toLocaleString()}</div>
                  <div className="text-sm text-gray-600">Total Revenue</div>
                </div>
                <div className="bg-white p-4 rounded-lg shadow border text-center">
                  <div className="text-2xl font-bold text-purple-600">{Math.round(bookings.filter(b => b.source === 'AI').length / bookings.length * 100)}%</div>
                  <div className="text-sm text-gray-600">AI Success Rate</div>
                </div>
              </div>

              <div className="bg-green-50 border border-green-200 p-4 rounded-lg mb-6">
                <h3 className="font-medium text-green-800">AI Booking Success</h3>
                <p className="text-sm text-green-700 mt-1">
                  {bookings.filter(b => b.source === 'AI').length} of {bookings.length} bookings were automatically created by the AI voice assistant, 
                  generating €{bookings.filter(b => b.source === 'AI').reduce((sum, b) => sum + b.amount, 0).toLocaleString()} in revenue!
                </p>
              </div>
              
              {/* Real-time Booking Notifications */}
              {notifications.filter(n => n.type === 'booking_created').length > 0 && (
                <div className="bg-blue-50 border border-blue-200 p-4 rounded-lg mb-6">
                  <h3 className="font-medium text-blue-800">🎉 Recent AI Bookings</h3>
                  <div className="mt-2 space-y-1">
                    {notifications.filter(n => n.type === 'booking_created').slice(-3).map((notification) => (
                      <div key={notification.id} className="text-sm text-blue-700">
                        {notification.message} • {notification.timestamp.toLocaleTimeString()}
                      </div>
                    ))}
                  </div>
                </div>
              )}
              
              <div className="bg-white p-6 rounded-lg shadow border">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">All Bookings</h3>
                <div className="space-y-4">
                  {bookings.map((booking) => (
                    <div key={booking.id} className="border rounded-lg p-4 hover:bg-gray-50">
                      <div className="flex justify-between items-start">
                        <div>
                          <h4 className="font-medium">{booking.customer}</h4>
                          <p className="text-sm text-gray-600">{booking.phone} • {booking.language}</p>
                          <p className="text-sm text-gray-600">
                            {booking.room} • Status: {booking.status}
                          </p>
                        </div>
                        <div className="text-right">
                          <div className="text-lg font-bold">€{booking.amount}</div>
                          <span className={`text-xs px-2 py-1 rounded ${
                            booking.source === 'AI' 
                              ? 'bg-blue-100 text-blue-800' 
                              : 'bg-gray-100 text-gray-800'
                          }`}>
                            {booking.source === 'AI' ? '🤖 AI Booked' : '👤 Manual'}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                  
                  {bookings.length === 0 && (
                    <p className="text-gray-600 text-center py-8">
                      No bookings yet. Use the "Simulate Call" button to see AI create bookings automatically!
                    </p>
                  )}
                </div>
              </div>
            </div>
          )}

          {activeView === 'settings' && (
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Settings</h2>
              
              {/* Assignment Completion Notice */}
              <div className="bg-blue-50 border border-blue-200 p-6 rounded-lg mb-6">
                <h3 className="font-medium text-blue-800 mb-2">📚 CS1060 Assignment Demo</h3>
                <p className="text-sm text-blue-700 mb-3">
                  This prototype demonstrates a complete user journey based on the Luron AI PRD, implementing both personas:
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="font-medium text-blue-800">👩‍💼 Sarah Martinez (Manager)</p>
                    <p className="text-blue-600">• Dashboard with real-time metrics</p>
                    <p className="text-blue-600">• Revenue tracking from AI bookings</p>
                    <p className="text-blue-600">• Performance analytics</p>
                  </div>
                  <div>
                    <p className="font-medium text-blue-800">👨‍💼 Luis Fernández (Receptionist)</p>
                    <p className="text-blue-600">• Live call monitoring interface</p>
                    <p className="text-blue-600">• Transfer notifications</p>
                    <p className="text-blue-600">• Reduced workload demonstration</p>
                  </div>
                </div>
                <p className="text-xs text-blue-600 mt-3 border-t border-blue-200 pt-2">
                  Switch between user roles using the toggle in the header to experience both perspectives.
                </p>
              </div>

              {/* Current User Context */}
              <div className="bg-white p-6 rounded-lg shadow border mb-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                  Current User: {currentUser === 'sarah' ? 'Sarah Martinez (Hotel Manager)' : 'Luis Fernández (Receptionist)'}
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <h4 className="font-medium text-gray-900 mb-2">Role Permissions</h4>
                    {currentUser === 'sarah' ? (
                      <ul className="text-sm text-gray-600 space-y-1">
                        <li>• Full analytics access</li>
                        <li>• AI configuration management</li>
                        <li>• Revenue reporting</li>
                        <li>• System administration</li>
                      </ul>
                    ) : (
                      <ul className="text-sm text-gray-600 space-y-1">
                        <li>• Live call monitoring</li>
                        <li>• Transfer management</li>
                        <li>• Basic booking access</li>
                        <li>• Guest services focus</li>
                      </ul>
                    )}
                  </div>
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <h4 className="font-medium text-gray-900 mb-2">Focus Areas</h4>
                    {currentUser === 'sarah' ? (
                      <ul className="text-sm text-gray-600 space-y-1">
                        <li>• Cost reduction through AI</li>
                        <li>• Revenue growth tracking</li>
                        <li>• Staff efficiency metrics</li>
                        <li>• Customer satisfaction</li>
                      </ul>
                    ) : (
                      <ul className="text-sm text-gray-600 space-y-1">
                        <li>• In-person guest service</li>
                        <li>• Complex call handling</li>
                        <li>• Stress reduction</li>
                        <li>• Service quality</li>
                      </ul>
                    )}
                  </div>
                </div>
              </div>

              {/* AI Configuration */}
              <div className="bg-white p-6 rounded-lg shadow border mb-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">AI Agent Configuration</h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
                    <div>
                      <h4 className="font-medium">Sofia - Multilingual Assistant</h4>
                      <p className="text-sm text-gray-600">Spanish, English, French, Catalan • 156 calls handled • 94.2% success</p>
                    </div>
                    <span className="bg-green-100 text-green-800 text-sm px-3 py-1 rounded">Active</span>
                  </div>
                  
                  <div className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
                    <div>
                      <h4 className="font-medium">Marcus - Business Assistant</h4>
                      <p className="text-sm text-gray-600">English, German, Italian • 78 calls handled • 96.8% success</p>
                    </div>
                    <span className="bg-green-100 text-green-800 text-sm px-3 py-1 rounded">Active</span>
                  </div>
                </div>
              </div>

              {/* Integration Status */}
              <div className="bg-white p-6 rounded-lg shadow border">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">System Integrations</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                    <div>
                      <p className="font-medium text-green-800">Phone System</p>
                      <p className="text-sm text-green-600">Connected to hotel main line</p>
                    </div>
                    <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                  </div>
                  
                  <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                    <div>
                      <p className="font-medium text-green-800">Booking System</p>
                      <p className="text-sm text-green-600">PMS integration active</p>
                    </div>
                    <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                  </div>
                  
                  <div className="flex items-center justify-between p-3 bg-yellow-50 rounded-lg">
                    <div>
                      <p className="font-medium text-yellow-800">Payment Gateway</p>
                      <p className="text-sm text-yellow-600">Optional integration</p>
                    </div>
                    <span className="w-2 h-2 bg-yellow-500 rounded-full"></span>
                  </div>
                  
                  <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                    <div>
                      <p className="font-medium text-green-800">Analytics</p>
                      <p className="text-sm text-green-600">Real-time metrics enabled</p>
                    </div>
                    <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

export default App;
