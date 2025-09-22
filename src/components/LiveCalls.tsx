import React from 'react';
import { Phone, PhoneCall, User, Clock, Globe, ArrowUpRight, CheckCircle, XCircle, AlertTriangle } from 'lucide-react';
import { Card, Badge, Button } from './ui/index.ts';
import { useAppStore } from '../store';
import { Call } from '../types';

const CallCard: React.FC<{ call: Call }> = ({ call }) => {
  const duration = Math.floor((Date.now() - call.timestamp.getTime()) / 1000);
  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const getStatusColor = (status: Call['status']) => {
    switch (status) {
      case 'active': return 'info';
      case 'completed': return 'success';
      case 'transferred': return 'warning';
      case 'failed': return 'error';
      default: return 'default';
    }
  };

  const getStatusIcon = (status: Call['status']) => {
    switch (status) {
      case 'active': return PhoneCall;
      case 'completed': return CheckCircle;
      case 'transferred': return ArrowUpRight;
      case 'failed': return XCircle;
      default: return Phone;
    }
  };

  const StatusIcon = getStatusIcon(call.status);

  return (
    <Card className="hover:shadow-lg transition-shadow">
      <div className="flex items-start justify-between">
        <div className="flex items-start space-x-3">
          <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
            call.status === 'active' ? 'bg-success-100 text-success-600' : 'bg-gray-100 text-gray-600'
          }`}>
            <StatusIcon className="w-5 h-5" />
          </div>
          
          <div className="flex-1">
            <div className="flex items-center space-x-2 mb-1">
              <h3 className="font-medium text-gray-900">
                {call.customerName || call.customerPhone}
              </h3>
              {call.status === 'active' && (
                <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
              )}
            </div>
            
            <div className="flex items-center space-x-2 text-sm text-gray-600 mb-2">
              <span>{call.customerPhone}</span>
              <span>•</span>
              <div className="flex items-center">
                <Clock className="w-3 h-3 mr-1" />
                {call.status === 'active' ? formatDuration(duration) : `${call.duration}s`}
              </div>
            </div>

            <div className="flex items-center space-x-2 mb-3">
              <Badge variant="default" size="sm">
                {call.intent.replace('_', ' ')}
              </Badge>
              <Badge variant="info" size="sm">
                <Globe className="w-3 h-3 mr-1" />
                {call.language}
              </Badge>
              <Badge variant={getStatusColor(call.status)} size="sm">
                {call.status}
              </Badge>
            </div>

            <div className="space-y-2">
              <div className="bg-blue-50 p-2 rounded text-sm">
                <span className="font-medium text-blue-800">Customer: </span>
                <span className="text-blue-700">{call.transcript}</span>
              </div>
              
              <div className="bg-green-50 p-2 rounded text-sm">
                <span className="font-medium text-green-800">AI Response: </span>
                <span className="text-green-700">{call.aiResponse}</span>
              </div>

              {call.handoffReason && (
                <div className="bg-warning-50 p-2 rounded text-sm">
                  <span className="font-medium text-warning-800">Transfer Reason: </span>
                  <span className="text-warning-700">{call.handoffReason}</span>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="flex flex-col space-y-2">
          {call.status === 'active' && (
            <Button size="sm" variant="outline">
              <Phone className="w-4 h-4 mr-1" />
              Take Over
            </Button>
          )}
          {call.status === 'transferred' && (
            <Button size="sm" variant="success">
              <Phone className="w-4 h-4 mr-1" />
              Accept
            </Button>
          )}
        </div>
      </div>
    </Card>
  );
};

const ReceptionistInsights: React.FC = () => {
  const { stats, recentCalls } = useAppStore();
  const transferredCalls = recentCalls.filter(call => call.status === 'transferred').length;
  const aiHandledCalls = recentCalls.filter(call => call.status === 'completed' && call.outcome !== 'transferred_to_human').length;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
      <Card padding="sm">
        <div className="text-center">
          <div className="w-12 h-12 mx-auto mb-2 bg-success-100 rounded-full flex items-center justify-center">
            <CheckCircle className="w-6 h-6 text-success-600" />
          </div>
          <div className="text-2xl font-bold text-gray-900">{aiHandledCalls}</div>
          <div className="text-sm text-gray-600">AI Handled Successfully</div>
        </div>
      </Card>
      
      <Card padding="sm">
        <div className="text-center">
          <div className="w-12 h-12 mx-auto mb-2 bg-warning-100 rounded-full flex items-center justify-center">
            <ArrowUpRight className="w-6 h-6 text-warning-600" />
          </div>
          <div className="text-2xl font-bold text-gray-900">{transferredCalls}</div>
          <div className="text-sm text-gray-600">Transferred to You</div>
        </div>
      </Card>
      
      <Card padding="sm">
        <div className="text-center">
          <div className="w-12 h-12 mx-auto mb-2 bg-primary-100 rounded-full flex items-center justify-center">
            <Clock className="w-6 h-6 text-primary-600" />
          </div>
          <div className="text-2xl font-bold text-gray-900">
            {Math.floor(stats.averageCallDuration / 60)}m
          </div>
          <div className="text-sm text-gray-600">Avg Call Duration</div>
        </div>
      </Card>
    </div>
  );
};

export const LiveCalls: React.FC = () => {
  const { activeCalls, recentCalls } = useAppStore();
  const allCalls = [...activeCalls, ...recentCalls].sort((a, b) => 
    new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
  );

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Live Calls & Activity</h1>
          <p className="text-gray-600">Monitor AI performance and handle transfers</p>
        </div>
        
        <div className="flex items-center space-x-2">
          <div className="flex items-center space-x-2 px-3 py-2 bg-success-50 rounded-lg">
            <div className="w-2 h-2 bg-success-500 rounded-full animate-pulse"></div>
            <span className="text-sm font-medium text-success-700">
              AI Active ({activeCalls.length} calls)
            </span>
          </div>
        </div>
      </div>

      {/* Receptionist Insights */}
      <ReceptionistInsights />

      {/* Active Calls Alert */}
      {activeCalls.length > 0 && (
        <Card className="border-l-4 border-l-success-500 bg-success-50">
          <div className="flex items-center space-x-3">
            <Phone className="w-5 h-5 text-success-600" />
            <div>
              <h3 className="font-medium text-success-800">
                {activeCalls.length} Active Call{activeCalls.length > 1 ? 's' : ''}
              </h3>
              <p className="text-sm text-success-700">
                AI is currently handling customer inquiries
              </p>
            </div>
          </div>
        </Card>
      )}

      {/* Luis's Relief Message */}
      <Card className="bg-blue-50 border-l-4 border-l-blue-500">
        <div className="flex items-start space-x-3">
          <User className="w-5 h-5 text-blue-600 mt-1" />
          <div>
            <h3 className="font-medium text-blue-800">For Luis (Receptionist)</h3>
            <p className="text-sm text-blue-700 mt-1">
              Great news! The AI is handling most calls automatically. You can now focus on 
              in-person guests and only need to step in for complex situations that require human judgment.
              When the AI needs help, you'll see a "Transfer" notification below.
            </p>
          </div>
        </div>
      </Card>

      {/* Calls List */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-gray-900">Recent Activity</h2>
          <Badge variant="default">
            {allCalls.length} total calls
          </Badge>
        </div>

        <div className="space-y-4">
          {allCalls.length === 0 ? (
            <Card>
              <div className="text-center py-8">
                <Phone className="w-12 h-12 mx-auto text-gray-400 mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">No calls yet</h3>
                <p className="text-gray-600 mb-4">
                  Use the "Simulate Call" button to see how Luron AI handles customer interactions
                </p>
                <div className="flex items-center justify-center space-x-2 text-sm text-gray-500">
                  <AlertTriangle className="w-4 h-4" />
                  <span>The AI will automatically answer and handle most customer requests</span>
                </div>
              </div>
            </Card>
          ) : (
            allCalls.map((call) => (
              <CallCard key={call.id} call={call} />
            ))
          )}
        </div>
      </div>
    </div>
  );
};
