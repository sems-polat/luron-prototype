import { useState } from 'react';

function App() {
  const [activeView, setActiveView] = useState('dashboard');
  const [callCount, setCallCount] = useState(247);
  const [isCallActive, setIsCallActive] = useState(false);

  const startCall = () => {
    setIsCallActive(true);
    setTimeout(() => {
      setIsCallActive(false);
      setCallCount(prev => prev + 1);
    }, 5000);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold">L</span>
              </div>
              <h1 className="text-xl font-bold text-gray-900">Luron AI</h1>
              <span className="text-gray-500">Voice Receptionist Demo</span>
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

              {/* Active Call Status */}
              {isCallActive && (
                <div className="bg-green-50 border border-green-200 p-4 rounded-lg mb-6">
                  <div className="flex items-center">
                    <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse mr-3"></div>
                    <div>
                      <h3 className="font-medium text-green-800">AI Call Active</h3>
                      <p className="text-sm text-green-600">
                        Handling customer inquiry in Spanish - Booking request for deluxe room
                      </p>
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
              <div className="bg-blue-50 border border-blue-200 p-4 rounded-lg mb-6">
                <h3 className="font-medium text-blue-800">For Luis (Receptionist)</h3>
                <p className="text-sm text-blue-700 mt-1">
                  Great news! The AI is handling most calls automatically. You can now focus on 
                  in-person guests and only need to step in for complex situations.
                </p>
              </div>
              
              <div className="bg-white p-6 rounded-lg shadow border">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h3>
                <p className="text-gray-600">Use the "Simulate Call" button to see AI in action</p>
              </div>
            </div>
          )}

          {activeView === 'bookings' && (
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Bookings Management</h2>
              <div className="bg-green-50 border border-green-200 p-4 rounded-lg mb-6">
                <h3 className="font-medium text-green-800">AI Booking Success</h3>
                <p className="text-sm text-green-700 mt-1">
                  89 of 247 bookings were automatically created by the AI voice assistant, 
                  generating €45,670 in revenue!
                </p>
              </div>
              
              <div className="bg-white p-6 rounded-lg shadow border">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Sample AI Bookings</h3>
                <div className="space-y-4">
                  <div className="border rounded-lg p-4">
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="font-medium">John Smith</h4>
                        <p className="text-sm text-gray-600">+1-555-0123 • English</p>
                        <p className="text-sm text-gray-600">Sept 25-27 • Standard Room • 2 guests</p>
                      </div>
                      <div className="text-right">
                        <div className="text-lg font-bold">€240</div>
                        <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded">🤖 AI Booked</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="border rounded-lg p-4">
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="font-medium">María García</h4>
                        <p className="text-sm text-gray-600">+34-123-456-789 • Spanish</p>
                        <p className="text-sm text-gray-600">Sept 23-25 • Deluxe Suite • 2 guests</p>
                      </div>
                      <div className="text-right">
                        <div className="text-lg font-bold">€400</div>
                        <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded">🤖 AI Booked</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeView === 'settings' && (
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Settings</h2>
              <div className="bg-white p-6 rounded-lg shadow border">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">AI Configuration</h3>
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
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

export default App;
