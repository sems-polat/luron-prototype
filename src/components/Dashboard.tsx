import React from 'react';
import { Phone, PhoneCall, Calendar, DollarSign, TrendingUp, Globe, Clock, CheckCircle } from 'lucide-react';
import { Card, CardHeader, CardTitle, Badge } from './ui/index.ts';
import { useAppStore } from '../store';

const StatCard: React.FC<{
  title: string;
  value: string | number;
  icon: React.ElementType;
  trend?: string;
  trendDirection?: 'up' | 'down';
  color?: 'blue' | 'green' | 'orange' | 'red';
}> = ({ title, value, icon: Icon, trend, trendDirection, color = 'blue' }) => {
  const colorClasses = {
    blue: 'text-primary-600 bg-primary-50',
    green: 'text-success-600 bg-success-50',
    orange: 'text-warning-600 bg-warning-50',
    red: 'text-error-600 bg-error-50',
  };

  return (
    <Card className="relative overflow-hidden">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-600">{title}</p>
          <p className="text-2xl font-bold text-gray-900">{value}</p>
          {trend && (
            <div className="flex items-center mt-1">
              <TrendingUp className={`w-4 h-4 mr-1 ${
                trendDirection === 'up' ? 'text-success-600' : 'text-error-600'
              }`} />
              <span className={`text-sm font-medium ${
                trendDirection === 'up' ? 'text-success-600' : 'text-error-600'
              }`}>
                {trend}
              </span>
            </div>
          )}
        </div>
        <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${colorClasses[color]}`}>
          <Icon className="w-6 h-6" />
        </div>
      </div>
    </Card>
  );
};

const LanguageChart: React.FC = () => {
  const { stats } = useAppStore();
  
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center">
          <Globe className="w-5 h-5 mr-2" />
          Top Languages (Last 7 Days)
        </CardTitle>
      </CardHeader>
      <div className="space-y-4">
        {stats.topLanguages.map((lang, index) => {
          const percentage = (lang.count / stats.totalCalls) * 100;
          return (
            <div key={lang.language} className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-3 h-3 rounded-full bg-primary-400" 
                     style={{ opacity: 1 - (index * 0.2) }} />
                <span className="text-sm font-medium text-gray-900">{lang.language}</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-16 bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-primary-600 h-2 rounded-full"
                    style={{ width: `${percentage}%` }}
                  />
                </div>
                <span className="text-sm text-gray-600 w-12">{lang.count}</span>
              </div>
            </div>
          );
        })}
      </div>
    </Card>
  );
};

const RecentActivity: React.FC = () => {
  const { recentCalls } = useAppStore();
  const recentCallsDisplay = recentCalls.slice(0, 5);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center">
          <Clock className="w-5 h-5 mr-2" />
          Recent AI Activity
        </CardTitle>
      </CardHeader>
      <div className="space-y-3">
        {recentCallsDisplay.length === 0 ? (
          <p className="text-gray-500 text-sm">No recent calls. Use the call simulator to see activity.</p>
        ) : (
          recentCallsDisplay.map((call) => (
            <div key={call.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center space-x-3">
                <Phone className="w-4 h-4 text-gray-400" />
                <div>
                  <p className="text-sm font-medium text-gray-900">
                    {call.customerName || call.customerPhone}
                  </p>
                  <p className="text-xs text-gray-600">{call.intent.replace('_', ' ')}</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Badge 
                  variant={call.outcome === 'booking_completed' ? 'success' : 'info'}
                  size="sm"
                >
                  {call.language}
                </Badge>
                <Badge 
                  variant={
                    call.status === 'completed' ? 'success' :
                    call.status === 'transferred' ? 'warning' : 'info'
                  }
                  size="sm"
                >
                  {call.status}
                </Badge>
              </div>
            </div>
          ))
        )}
      </div>
    </Card>
  );
};

export const Dashboard: React.FC = () => {
  const { stats } = useAppStore();
  const answerRate = ((stats.callsAnswered / stats.totalCalls) * 100).toFixed(1);
  const avgDurationMin = Math.floor(stats.averageCallDuration / 60);

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600">Monitor your AI voice receptionist performance</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Calls"
          value={stats.totalCalls}
          icon={PhoneCall}
          trend="+12.5% vs last week"
          trendDirection="up"
          color="blue"
        />
        <StatCard
          title="Answer Rate"
          value={`${answerRate}%`}
          icon={CheckCircle}
          trend="+2.3% vs last week"
          trendDirection="up"
          color="green"
        />
        <StatCard
          title="Bookings from AI"
          value={stats.bookingsFromAI}
          icon={Calendar}
          trend="+18.2% vs last week"
          trendDirection="up"
          color="green"
        />
        <StatCard
          title="Revenue Generated"
          value={`€${stats.revenue.toLocaleString()}`}
          icon={DollarSign}
          trend="+24.1% vs last week"
          trendDirection="up"
          color="green"
        />
      </div>

      {/* Secondary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <StatCard
          title="Avg Call Duration"
          value={`${avgDurationMin}m ${stats.averageCallDuration % 60}s`}
          icon={Clock}
          color="orange"
        />
        <StatCard
          title="Customer Satisfaction"
          value={`${stats.satisfactionScore}/5.0`}
          icon={CheckCircle}
          trend="↑ 0.2 vs last week"
          trendDirection="up"
          color="green"
        />
        <StatCard
          title="Missed Calls"
          value={stats.missedCalls}
          icon={Phone}
          trend="-15.3% vs last week"
          trendDirection="up"
          color="red"
        />
      </div>

      {/* Charts and Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <LanguageChart />
        <RecentActivity />
      </div>

      {/* AI Performance Insights */}
      <Card>
        <CardHeader>
          <CardTitle>AI Performance Insights</CardTitle>
        </CardHeader>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="text-center p-4 bg-success-50 rounded-lg">
            <div className="text-2xl font-bold text-success-600">94.2%</div>
            <div className="text-sm text-success-700">Successful Interactions</div>
          </div>
          <div className="text-center p-4 bg-primary-50 rounded-lg">
            <div className="text-2xl font-bold text-primary-600">€512</div>
            <div className="text-sm text-primary-700">Avg Revenue per AI Booking</div>
          </div>
          <div className="text-center p-4 bg-warning-50 rounded-lg">
            <div className="text-2xl font-bold text-warning-600">3.2%</div>
            <div className="text-sm text-warning-700">Escalation Rate</div>
          </div>
        </div>
      </Card>
    </div>
  );
};
