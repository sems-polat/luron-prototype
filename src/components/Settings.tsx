import React from 'react';
import { Settings as SettingsIcon, Mic, Globe, Shield, Bell, Users } from 'lucide-react';
import { Card, CardHeader, CardTitle, Badge, Button } from './ui/index.ts';
import { useAppStore } from '../store';

const SettingCard: React.FC<{
  icon: React.ElementType;
  title: string;
  description: string;
  value: string;
  badge?: { text: string; variant: 'success' | 'warning' | 'info' };
  action: string;
}> = ({ icon: Icon, title, description, value, badge, action }) => {
  return (
    <Card>
      <div className="flex items-start justify-between">
        <div className="flex items-start space-x-3">
          <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center">
            <Icon className="w-5 h-5 text-primary-600" />
          </div>
          <div className="flex-1">
            <div className="flex items-center space-x-2 mb-1">
              <h3 className="font-medium text-gray-900">{title}</h3>
              {badge && (
                <Badge variant={badge.variant} size="sm">
                  {badge.text}
                </Badge>
              )}
            </div>
            <p className="text-sm text-gray-600 mb-2">{description}</p>
            <p className="text-sm font-medium text-gray-900">{value}</p>
          </div>
        </div>
        <Button variant="outline" size="sm">
          {action}
        </Button>
      </div>
    </Card>
  );
};

export const Settings: React.FC = () => {
  const { aiAgents, currentUser } = useAppStore();
  const activeAgents = aiAgents.filter(agent => agent.status === 'active');

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Settings</h1>
        <p className="text-gray-600">Configure your Luron AI voice receptionist</p>
      </div>

      {/* AI Agents */}
      <div>
        <h2 className="text-lg font-semibold text-gray-900 mb-4">AI Voice Agents</h2>
        <div className="space-y-4">
          {aiAgents.map((agent) => (
            <Card key={agent.id}>
              <div className="flex items-start justify-between">
                <div className="flex items-start space-x-3">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                    agent.status === 'active' ? 'bg-success-100 text-success-600' : 'bg-gray-100 text-gray-600'
                  }`}>
                    <Mic className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-1">
                      <h3 className="font-medium text-gray-900">{agent.name}</h3>
                      <Badge 
                        variant={agent.status === 'active' ? 'success' : 'warning'} 
                        size="sm"
                      >
                        {agent.status}
                      </Badge>
                    </div>
                    <div className="flex flex-wrap gap-1 mb-2">
                      {agent.languages.map((lang) => (
                        <Badge key={lang} variant="info" size="sm">
                          {lang}
                        </Badge>
                      ))}
                    </div>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-gray-600">Calls Handled: </span>
                        <span className="font-medium">{agent.callsHandled}</span>
                      </div>
                      <div>
                        <span className="text-gray-600">Success Rate: </span>
                        <span className="font-medium text-success-600">{agent.successRate}%</span>
                      </div>
                    </div>
                  </div>
                </div>
                <Button variant="outline" size="sm">
                  Configure
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Configuration */}
      <div>
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Configuration</h2>
        <div className="space-y-4">
          <SettingCard
            icon={Globe}
            title="Languages"
            description="Configure which languages the AI can handle"
            value={`${activeAgents.reduce((acc, agent) => acc + agent.languages.length, 0)} languages active`}
            badge={{ text: 'Multilingual', variant: 'success' }}
            action="Manage"
          />
          
          <SettingCard
            icon={Bell}
            title="Notifications"
            description="Configure alerts for transfers and important events"
            value="Email & SMS enabled"
            badge={{ text: 'Active', variant: 'success' }}
            action="Configure"
          />
          
          <SettingCard
            icon={Shield}
            title="Security & Privacy"
            description="GDPR compliance and data protection settings"
            value="GDPR compliant, data encrypted"
            badge={{ text: 'Compliant', variant: 'success' }}
            action="Review"
          />
          
          <SettingCard
            icon={Users}
            title="Team Access"
            description="Manage who can access the AI dashboard"
            value={`${currentUser?.role === 'manager' ? 'Manager' : 'Receptionist'} access`}
            action="Manage"
          />
        </div>
      </div>

      {/* Integration Status */}
      <Card>
        <CardHeader>
          <CardTitle>Integration Status</CardTitle>
        </CardHeader>
        <div className="space-y-4">
          <div className="flex items-center justify-between p-3 bg-success-50 rounded-lg">
            <div className="flex items-center space-x-3">
              <div className="w-2 h-2 bg-success-500 rounded-full"></div>
              <div>
                <p className="font-medium text-success-800">Phone System</p>
                <p className="text-sm text-success-600">Connected to hotel's main line</p>
              </div>
            </div>
            <Badge variant="success">Active</Badge>
          </div>
          
          <div className="flex items-center justify-between p-3 bg-success-50 rounded-lg">
            <div className="flex items-center space-x-3">
              <div className="w-2 h-2 bg-success-500 rounded-full"></div>
              <div>
                <p className="font-medium text-success-800">Booking System</p>
                <p className="text-sm text-success-600">Integrated with hotel PMS</p>
              </div>
            </div>
            <Badge variant="success">Active</Badge>
          </div>
          
          <div className="flex items-center justify-between p-3 bg-warning-50 rounded-lg">
            <div className="flex items-center space-x-3">
              <div className="w-2 h-2 bg-warning-500 rounded-full"></div>
              <div>
                <p className="font-medium text-warning-800">CRM Integration</p>
                <p className="text-sm text-warning-600">Optional - enhance customer profiles</p>
              </div>
            </div>
            <Badge variant="warning">Optional</Badge>
          </div>
        </div>
      </Card>

      {/* Demo Notice */}
      <Card className="bg-blue-50 border-l-4 border-l-blue-500">
        <div className="flex items-start space-x-3">
          <SettingsIcon className="w-5 h-5 text-blue-600 mt-1" />
          <div>
            <h3 className="font-medium text-blue-800">Demo Environment</h3>
            <p className="text-sm text-blue-700 mt-1">
              This is a demonstration of Luron AI's voice receptionist capabilities. 
              In a real deployment, these settings would connect to your actual hotel systems 
              and phone infrastructure.
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
};
