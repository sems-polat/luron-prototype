import { Navigation } from './components/Navigation';
import { Dashboard } from './components/Dashboard';
import { LiveCalls } from './components/LiveCalls';
import { Bookings } from './components/Bookings';
import { Settings } from './components/Settings';
import { CallSimulator } from './components/CallSimulator';
import { useAppStore } from './store';

function App() {
  const { selectedView, isCallSimulatorOpen, toggleCallSimulator } = useAppStore();

  const renderMainContent = () => {
    switch (selectedView) {
      case 'dashboard':
        return <Dashboard />;
      case 'calls':
        return <LiveCalls />;
      case 'bookings':
        return <Bookings />;
      case 'settings':
        return <Settings />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Navigation Sidebar */}
      <Navigation />
      
      {/* Main Content */}
      <main className="flex-1 overflow-auto">
        {renderMainContent()}
      </main>

      {/* Call Simulator Modal */}
      <CallSimulator 
        isOpen={isCallSimulatorOpen} 
        onClose={toggleCallSimulator} 
      />
    </div>
  );
}

export default App;
