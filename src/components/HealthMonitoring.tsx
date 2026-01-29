// Health & Wellness Monitoring Component

import { useState, useEffect } from 'react';
import { 
  analyzeHealthMetrics, 
  generateJourneyWellnessPlan, 
  isHealthMetricsSafe, 
  detectHealthEmergency,
  HealthProfile,
  HealthMetrics,
  WellnessRecommendation,
  JourneyWellnessPlan
} from '@/utils/healthMonitoring';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { Heart, Droplets, Activity, Thermometer, AlertTriangle, CheckCircle, Clock } from 'lucide-react';

interface HealthMonitoringProps {
  userId: string;
  journeyDuration: number; // in hours
  onHealthAlert: (alert: string) => void;
}

const HealthMonitoring = ({ userId, journeyDuration, onHealthAlert }: HealthMonitoringProps) => {
  const [healthProfile, setHealthProfile] = useState<HealthProfile>({
    userId,
    medicalConditions: [],
    allergies: [],
    medications: [],
    emergencyContact: '',
    bloodType: 'O+',
    fitnessLevel: 'moderate'
  });
  
  const [healthMetrics, setHealthMetrics] = useState<HealthMetrics>({
    heartRate: 72,
    bloodPressure: { systolic: 120, diastolic: 80 },
    oxygenLevel: 98,
    temperature: 36.5,
    stressLevel: 4,
    timestamp: new Date()
  });
  
  const [recommendations, setRecommendations] = useState<WellnessRecommendation[]>([]);
  const [wellnessPlan, setWellnessPlan] = useState<JourneyWellnessPlan | null>(null);
  const [healthStatus, setHealthStatus] = useState<'safe' | 'caution' | 'emergency'>('safe');
  const [nextReminder, setNextReminder] = useState<string>('');

  useEffect(() => {
    // Simulate initial health analysis
    const recs = analyzeHealthMetrics(healthMetrics, healthProfile);
    setRecommendations(recs);
    
    const plan = generateJourneyWellnessPlan(healthProfile, journeyDuration);
    setWellnessPlan(plan);
    
    const isSafe = isHealthMetricsSafe(healthMetrics, healthProfile);
    const isEmergency = detectHealthEmergency(healthMetrics, healthProfile);
    
    if (isEmergency) {
      setHealthStatus('emergency');
      onHealthAlert('Health emergency detected!');
    } else if (!isSafe) {
      setHealthStatus('caution');
      onHealthAlert('Health metrics require attention');
    } else {
      setHealthStatus('safe');
    }
    
    // Set next reminder based on wellness plan
    if (plan.hydrationSchedule.length > 0) {
      setNextReminder(plan.hydrationSchedule[0].time);
    }
  }, [healthMetrics, healthProfile, journeyDuration, onHealthAlert]);

  const updateHeartRate = (rate: number) => {
    setHealthMetrics(prev => ({
      ...prev,
      heartRate: rate,
      timestamp: new Date()
    }));
  };

  const updateStressLevel = (level: number) => {
    setHealthMetrics(prev => ({
      ...prev,
      stressLevel: level,
      timestamp: new Date()
    }));
  };

  const updateOxygenLevel = (level: number) => {
    setHealthMetrics(prev => ({
      ...prev,
      oxygenLevel: level,
      timestamp: new Date()
    }));
  };

  return (
    <div className="space-y-6">
      <Card className="border-2 bg-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            {healthStatus === 'emergency' ? (
              <AlertTriangle className="w-5 h-5 text-red-600" />
            ) : healthStatus === 'caution' ? (
              <AlertTriangle className="w-5 h-5 text-yellow-600" />
            ) : (
              <CheckCircle className="w-5 h-5 text-green-600" />
            )}
            Health Status: 
            <span className={
              healthStatus === 'safe' ? 'text-green-600' : 
              healthStatus === 'caution' ? 'text-yellow-600' : 'text-red-600'
            }>
              {healthStatus.charAt(0).toUpperCase() + healthStatus.slice(1)}
            </span>
          </CardTitle>
          <CardDescription>
            Real-time health monitoring for your journey
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-4">
            <div className="text-center p-3 bg-blue-50 rounded-lg">
              <Heart className="w-6 h-6 mx-auto text-blue-600" />
              <div className="text-lg font-bold mt-1">{healthMetrics.heartRate}</div>
              <div className="text-xs text-muted-foreground">BPM</div>
            </div>
            
            <div className="text-center p-3 bg-green-50 rounded-lg">
              <Droplets className="w-6 h-6 mx-auto text-green-600" />
              <div className="text-lg font-bold mt-1">{healthMetrics.oxygenLevel}%</div>
              <div className="text-xs text-muted-foreground">SpO2</div>
            </div>
            
            <div className="text-center p-3 bg-purple-50 rounded-lg">
              <Activity className="w-6 h-6 mx-auto text-purple-600" />
              <div className="text-lg font-bold mt-1">{healthMetrics.stressLevel}/10</div>
              <div className="text-xs text-muted-foreground">Stress</div>
            </div>
            
            <div className="text-center p-3 bg-orange-50 rounded-lg">
              <Thermometer className="w-6 h-6 mx-auto text-orange-600" />
              <div className="text-lg font-bold mt-1">{healthMetrics.temperature}°C</div>
              <div className="text-xs text-muted-foreground">Temp</div>
            </div>
            
            <div className="text-center p-3 bg-red-50 rounded-lg">
              <div className="text-lg font-bold mt-2">120/80</div>
              <div className="text-xs text-muted-foreground">BP mmHg</div>
            </div>
          </div>
          
          <div className="space-y-3">
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span>Heart Rate</span>
                <span>{healthMetrics.heartRate} BPM</span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-secondary">
                <div 
                  className={`h-full rounded-full ${healthMetrics.heartRate > 100 ? 'bg-red-500' : 'bg-blue-500'}`}
                  style={{ width: `${Math.min(100, (healthMetrics.heartRate / 150) * 100)}%` }}
                ></div>
              </div>
            </div>
            
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span>Oxygen Level</span>
                <span>{healthMetrics.oxygenLevel}%</span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-secondary">
                <div 
                  className={`h-full rounded-full ${healthMetrics.oxygenLevel < 95 ? 'bg-red-500' : 'bg-green-500'}`}
                  style={{ width: `${healthMetrics.oxygenLevel}%` }}
                ></div>
              </div>
            </div>
            
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span>Stress Level</span>
                <span>{healthMetrics.stressLevel}/10</span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-secondary">
                <div 
                  className={`h-full rounded-full ${healthMetrics.stressLevel > 7 ? 'bg-red-500' : 'bg-yellow-500'}`}
                  style={{ width: `${healthMetrics.stressLevel * 10}%` }}
                ></div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Wellness Recommendations */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-amber-600" />
            Wellness Recommendations
          </CardTitle>
          <CardDescription>
            Personalized health tips for your journey
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {recommendations.length > 0 ? (
              recommendations.map((rec, idx) => (
                <div 
                  key={idx} 
                  className={`p-3 rounded-lg border-l-4 ${
                    rec.urgency === 'high' ? 'bg-red-50 border-red-500' :
                    rec.urgency === 'medium' ? 'bg-yellow-50 border-yellow-500' :
                    'bg-blue-50 border-blue-500'
                  }`}
                >
                  <div className="flex justify-between">
                    <h4 className="font-medium">{rec.message}</h4>
                    <Badge variant={rec.urgency === 'high' ? 'destructive' : 
                                   rec.urgency === 'medium' ? 'default' : 'secondary'}>
                      {rec.urgency}
                    </Badge>
                  </div>
                  <p className="text-sm mt-1">{rec.suggestedAction}</p>
                </div>
              ))
            ) : (
              <div className="text-center py-4 text-muted-foreground">
                All good! Continue maintaining your health.
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Journey Wellness Plan */}
      {wellnessPlan && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="w-5 h-5 text-indigo-600" />
              Journey Wellness Plan
            </CardTitle>
            <CardDescription>
              Your personalized health routine for the journey
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <h4 className="font-semibold mb-2 flex items-center">
                  <Droplets className="w-4 h-4 mr-1 text-blue-600" />
                  Hydration Schedule
                </h4>
                <div className="flex flex-wrap gap-2">
                  {wellnessPlan.hydrationSchedule.map((item, idx) => (
                    <Badge key={idx} variant="outline">
                      {item.time}: {item.reminder}
                    </Badge>
                  ))}
                </div>
              </div>
              
              <div>
                <h4 className="font-semibold mb-2 flex items-center">
                  <Activity className="w-4 h-4 mr-1 text-green-600" />
                  Movement Exercises
                </h4>
                <ul className="list-disc pl-5 space-y-1">
                  {wellnessPlan.movementExercises.map((exercise, idx) => (
                    <li key={idx} className="text-sm">{exercise}</li>
                  ))}
                </ul>
              </div>
              
              <div>
                <h4 className="font-semibold mb-2">Comfort Tips</h4>
                <ul className="list-disc pl-5 space-y-1">
                  {wellnessPlan.comfortTips.map((tip, idx) => (
                    <li key={idx} className="text-sm">{tip}</li>
                  ))}
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Quick Health Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Health Actions</CardTitle>
          <CardDescription>
            Adjust your health metrics in real-time
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-3 gap-3">
            <Button 
              variant="outline" 
              onClick={() => updateHeartRate(Math.min(150, healthMetrics.heartRate + 5))}
            >
              +5 BPM
            </Button>
            <Button 
              variant="outline" 
              onClick={() => updateHeartRate(Math.max(50, healthMetrics.heartRate - 5))}
            >
              -5 BPM
            </Button>
            <Button 
              variant="outline" 
              onClick={() => updateHeartRate(72)}
            >
              Reset HR
            </Button>
            
            <Button 
              variant="outline" 
              onClick={() => updateOxygenLevel(Math.min(100, healthMetrics.oxygenLevel + 2))}
            >
              +2% SpO2
            </Button>
            <Button 
              variant="outline" 
              onClick={() => updateOxygenLevel(Math.max(85, healthMetrics.oxygenLevel - 2))}
            >
              -2% SpO2
            </Button>
            <Button 
              variant="outline" 
              onClick={() => updateOxygenLevel(98)}
            >
              Reset SpO2
            </Button>
            
            <Button 
              variant="outline" 
              onClick={() => updateStressLevel(Math.min(10, healthMetrics.stressLevel + 1))}
            >
              +1 Stress
            </Button>
            <Button 
              variant="outline" 
              onClick={() => updateStressLevel(Math.max(1, healthMetrics.stressLevel - 1))}
            >
              -1 Stress
            </Button>
            <Button 
              variant="outline" 
              onClick={() => updateStressLevel(4)}
            >
              Relax
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default HealthMonitoring;