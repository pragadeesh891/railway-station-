// Health & Wellness Monitoring Utilities

export interface HealthProfile {
  userId: string;
  medicalConditions: string[];
  allergies: string[];
  medications: string[];
  emergencyContact: string;
  bloodType: string;
  fitnessLevel: 'sedentary' | 'moderate' | 'active';
}

export interface HealthMetrics {
  heartRate: number;
  bloodPressure: { systolic: number; diastolic: number };
  oxygenLevel: number;
  temperature: number;
  stressLevel: number; // 1-10 scale
  timestamp: Date;
}

export interface WellnessRecommendation {
  type: 'hydration' | 'movement' | 'rest' | 'medication' | 'medical';
  message: string;
  urgency: 'low' | 'medium' | 'high';
  suggestedAction: string;
}

export interface JourneyWellnessPlan {
  hydrationSchedule: { time: string; reminder: string }[];
  movementExercises: string[];
  medicationTimings: { time: string; medication: string }[];
  comfortTips: string[];
}

// Mock function to analyze health metrics and provide recommendations
export const analyzeHealthMetrics = (metrics: HealthMetrics, profile: HealthProfile): WellnessRecommendation[] => {
  const recommendations: WellnessRecommendation[] = [];

  // Heart rate analysis
  if (metrics.heartRate > 100) {
    recommendations.push({
      type: 'rest',
      message: 'Elevated heart rate detected',
      urgency: 'medium',
      suggestedAction: 'Take deep breaths and rest for 5 minutes'
    });
  }

  // Oxygen level analysis
  if (metrics.oxygenLevel < 95) {
    recommendations.push({
      type: 'medical',
      message: 'Low oxygen saturation detected',
      urgency: 'high',
      suggestedAction: 'Seek immediate medical attention'
    });
  }

  // Stress level analysis
  if (metrics.stressLevel > 7) {
    recommendations.push({
      type: 'rest',
      message: 'High stress levels detected',
      urgency: 'medium',
      suggestedAction: 'Try relaxation techniques'
    });
  }

  // Temperature analysis
  if (metrics.temperature > 37.5) {
    recommendations.push({
      type: 'medical',
      message: 'Elevated body temperature',
      urgency: 'medium',
      suggestedAction: 'Stay hydrated and monitor symptoms'
    });
  }

  // Check against medical conditions
  if (profile.medicalConditions.includes('diabetes')) {
    recommendations.push({
      type: 'medication',
      message: 'Diabetic care reminder',
      urgency: 'low',
      suggestedAction: 'Monitor blood sugar levels regularly'
    });
  }

  if (profile.allergies.length > 0) {
    recommendations.push({
      type: 'medical',
      message: 'Allergy awareness',
      urgency: 'medium',
      suggestedAction: `Avoid known allergens: ${profile.allergies.join(', ')}`
    });
  }

  return recommendations;
};

// Generate wellness plan for a journey
export const generateJourneyWellnessPlan = (profile: HealthProfile, journeyDuration: number): JourneyWellnessPlan => {
  const hours = Math.ceil(journeyDuration);
  const hydrationSchedule = [];
  const movementExercises = [];
  const medicationTimings = [...profile.medications.map((med, i) => ({
    time: `${Math.floor(i * journeyDuration / profile.medications.length)}h`,
    medication: med
  }))];

  // Hydration schedule
  for (let i = 1; i < hours; i += 2) { // Every 2 hours
    hydrationSchedule.push({
      time: `${i}h`,
      reminder: 'Drink 250ml of water'
    });
  }

  // Movement exercises
  movementExercises.push(
    'Ankle rotations and calf raises (every hour)',
    'Shoulder rolls and neck stretches (seated)',
    'Walking in the aisle for 2-3 minutes (if possible)'
  );

  // Comfort tips based on profile
  const comfortTips = ['Ensure proper seating posture', 'Keep medications accessible'];
  
  if (profile.fitnessLevel === 'sedentary') {
    comfortTips.push('Take extra care to move regularly');
  }

  if (profile.medicalConditions.includes('back pain')) {
    comfortTips.push('Use lumbar support pillow if available');
  }

  return {
    hydrationSchedule,
    movementExercises,
    medicationTimings,
    comfortTips
  };
};

// Function to check if health metrics are in safe range
export const isHealthMetricsSafe = (metrics: HealthMetrics, profile: HealthProfile): boolean => {
  // Check vital signs
  const vitalSignsSafe = 
    metrics.heartRate >= 60 && metrics.heartRate <= 100 &&
    metrics.oxygenLevel >= 95 &&
    metrics.temperature <= 37.5 &&
    metrics.stressLevel <= 7;

  // For users with medical conditions, stricter checks may apply
  if (profile.medicalConditions.includes('hypertension')) {
    if (metrics.bloodPressure.systolic > 140 || metrics.bloodPressure.diastolic > 90) {
      return false;
    }
  }

  return vitalSignsSafe;
};

// Function to detect health emergencies
export const detectHealthEmergency = (metrics: HealthMetrics, profile: HealthProfile): boolean => {
  // Critical thresholds that require immediate attention
  return (
    metrics.heartRate > 120 || 
    metrics.heartRate < 50 ||
    metrics.oxygenLevel < 90 ||
    metrics.temperature > 39 ||
    metrics.stressLevel > 9
  );
};