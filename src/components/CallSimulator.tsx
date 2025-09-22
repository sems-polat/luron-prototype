import React, { useState, useEffect } from 'react';
import { X, Phone, Mic, MicOff, Volume2, VolumeX, User, Clock, Globe } from 'lucide-react';
import { Button } from './ui/Button.tsx';
import { Card, CardHeader, CardTitle } from './ui/Card.tsx';
import { Badge } from './ui/Badge.tsx';
import { useAppStore } from '../store';
import { Call, CallIntent } from '../types';

interface CallSimulatorProps {
  isOpen: boolean;
  onClose: () => void;
}

const callScenarios = [
  {
    intent: 'booking_inquiry' as CallIntent,
    language: 'English',
    customerName: 'John Smith',
    customerPhone: '+1-555-0123',
    transcript: 'Hi, I\'d like to book a room for next weekend...',
    aiResponse: 'Hello! I\'d be happy to help you with a reservation. For next weekend, we have availability. How many guests will be staying?'
  },
  {
    intent: 'booking_inquiry' as CallIntent,
    language: 'Spanish',
    customerName: 'María García',
    customerPhone: '+34-123-456-789',
    transcript: 'Hola, necesito reservar una habitación para mañana...',
    aiResponse: 'Hola María! Sería un placer ayudarle con su reserva. Para mañana tenemos disponibilidad. ¿Para cuántas personas sería la habitación?'
  },
  {
    intent: 'general_info' as CallIntent,
    language: 'French',
    customerName: 'Pierre Dubois',
    customerPhone: '+33-1-23-45-67-89',
    transcript: 'Bonjour, je voudrais savoir les horaires du petit-déjeuner...',
    aiResponse: 'Bonjour Pierre! Le petit-déjeuner est servi de 7h à 10h30 tous les jours. Nous proposons un buffet continental avec des options chaudes et froides.'
  },
  {
    intent: 'availability' as CallIntent,
    language: 'German',
    customerName: 'Hans Mueller',
    customerPhone: '+49-30-12345678',
    transcript: 'Guten Tag, haben Sie Zimmer für nächste Woche frei?',
    aiResponse: 'Guten Tag Herr Mueller! Ja, für nächste Woche haben wir noch Verfügbarkeiten. Welche Art von Zimmer suchen Sie denn?'
  }
];

export const CallSimulator: React.FC<CallSimulatorProps> = ({ isOpen, onClose }) => {
  const { addCall, updateCall } = useAppStore();
  const [currentCall, setCurrentCall] = useState<Call | null>(null);
  const [isCallActive, setIsCallActive] = useState(false);
  const [callDuration, setCallDuration] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [volumeOn, setVolumeOn] = useState(true);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isCallActive && currentCall) {
      interval = setInterval(() => {
        setCallDuration(prev => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isCallActive, currentCall]);

  const startRandomCall = () => {
    const scenario = callScenarios[Math.floor(Math.random() * callScenarios.length)];
    const call: Call = {
      id: `call-${Date.now()}`,
      timestamp: new Date(),
      duration: 0,
      language: scenario.language,
      intent: scenario.intent,
      status: 'active',
      customerName: scenario.customerName,
      customerPhone: scenario.customerPhone,
      transcript: scenario.transcript,
      aiResponse: scenario.aiResponse,
      outcome: 'no_action_needed'
    };

    setCurrentCall(call);
    setIsCallActive(true);
    setCallDuration(0);
    addCall(call);
  };

  const endCall = () => {
    if (currentCall) {
      const finalCall = {
        ...currentCall,
        duration: callDuration,
        status: 'completed' as const,
        outcome: currentCall.intent === 'booking_inquiry' ? 'booking_completed' as const : 'information_provided' as const
      };
      
      updateCall(currentCall.id, finalCall);
      setCurrentCall(null);
      setIsCallActive(false);
      setCallDuration(0);
    }
  };

  const transferCall = () => {
    if (currentCall) {
      const transferredCall = {
        ...currentCall,
        duration: callDuration,
        status: 'transferred' as const,
        outcome: 'transferred_to_human' as const,
        handoffReason: 'Complex request requiring human assistance'
      };
      
      updateCall(currentCall.id, transferredCall);
      setCurrentCall(null);
      setIsCallActive(false);
      setCallDuration(0);
    }
  };

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <Card className="w-full max-w-2xl mx-4">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center">
              <Phone className="w-5 h-5 mr-2" />
              Call Simulator
            </CardTitle>
            <Button variant="ghost" size="sm" onClick={onClose}>
              <X className="w-4 h-4" />
            </Button>
          </div>
        </CardHeader>

        <div className="p-6 space-y-6">
          {!isCallActive ? (
            <div className="text-center space-y-4">
              <p className="text-gray-600">Simulate incoming calls to see Luron AI in action</p>
              <Button onClick={startRandomCall} className="w-full">
                <Phone className="w-4 h-4 mr-2" />
                Start Random Call
              </Button>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Call Info */}
              <div className="flex items-center justify-between p-4 bg-success-50 rounded-lg border border-success-200">
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 bg-success-500 rounded-full animate-pulse"></div>
                  <div>
                    <p className="font-medium text-success-800">Call Active</p>
                    <p className="text-sm text-success-600">AI is handling the conversation</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Clock className="w-4 h-4 text-success-600" />
                  <span className="font-mono text-success-800">{formatDuration(callDuration)}</span>
                </div>
              </div>

              {/* Customer Info */}
              {currentCall && (
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <User className="w-5 h-5 text-gray-400" />
                    <div>
                      <p className="font-medium text-gray-900">{currentCall.customerName}</p>
                      <p className="text-sm text-gray-600">{currentCall.customerPhone}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Badge variant="info" size="sm">
                      <Globe className="w-3 h-3 mr-1" />
                      {currentCall.language}
                    </Badge>
                    <Badge variant="default" size="sm">
                      {currentCall.intent.replace('_', ' ')}
                    </Badge>
                  </div>
                </div>
              )}

              {/* Conversation */}
              {currentCall && (
                <div className="space-y-4">
                  <div className="bg-blue-50 p-4 rounded-lg border-l-4 border-blue-500">
                    <div className="flex items-start space-x-2">
                      <User className="w-4 h-4 mt-1 text-blue-600" />
                      <div>
                        <p className="text-sm font-medium text-blue-800">Customer</p>
                        <p className="text-blue-700">{currentCall.transcript}</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="bg-green-50 p-4 rounded-lg border-l-4 border-green-500">
                    <div className="flex items-start space-x-2">
                      <Mic className="w-4 h-4 mt-1 text-green-600" />
                      <div>
                        <p className="text-sm font-medium text-green-800">Luron AI</p>
                        <p className="text-green-700">{currentCall.aiResponse}</p>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Call Controls */}
              <div className="flex items-center justify-center space-x-4">
                <Button
                  variant={isMuted ? "error" : "outline"}
                  size="lg"
                  onClick={() => setIsMuted(!isMuted)}
                  className="w-12 h-12 rounded-full p-0"
                >
                  {isMuted ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
                </Button>

                <Button
                  variant="error"
                  size="lg"
                  onClick={endCall}
                  className="w-16 h-16 rounded-full p-0"
                >
                  <Phone className="w-6 h-6" />
                </Button>

                <Button
                  variant={volumeOn ? "outline" : "secondary"}
                  size="lg"
                  onClick={() => setVolumeOn(!volumeOn)}
                  className="w-12 h-12 rounded-full p-0"
                >
                  {volumeOn ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5" />}
                </Button>
              </div>

              {/* Transfer Option */}
              <div className="text-center">
                <Button variant="warning" onClick={transferCall}>
                  Transfer to Human Receptionist
                </Button>
              </div>
            </div>
          )}
        </div>
      </Card>
    </div>
  );
};
