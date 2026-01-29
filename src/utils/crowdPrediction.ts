// AI-Powered Crowd Prediction Algorithms

interface CoachCrowdData {
  coachNumber: string;
  occupancyPercentage: number;
  predictedComfortLevel: 'high' | 'medium' | 'low';
  timestamp: Date;
}

export interface JourneyCrowdAnalysis {
  trainId: string;
  date: string;
  coachWiseData: CoachCrowdData[];
  overallOccupancy: number;
  recommendedCoaches: string[];
}

// Mock AI algorithm for crowd prediction
export const predictCrowdLevels = (
  trainId: string, 
  journeyDate: string, 
  fromCity: string, 
  toCity: string
): JourneyCrowdAnalysis => {
  // In a real application, this would use machine learning models
  // based on historical data, day of week, holidays, events, etc.
  
  const coaches = Array.from({ length: 12 }, (_, i) => ({
    coachNumber: `S${i + 1}`,
    occupancyPercentage: Math.floor(Math.random() * 100),
    predictedComfortLevel: getComfortLevel(Math.floor(Math.random() * 100)) as 'high' | 'medium' | 'low',
    timestamp: new Date()
  }));

  const overallOccupancy = coaches.reduce((sum, coach) => sum + coach.occupancyPercentage, 0) / coaches.length;
  
  const recommendedCoaches = coaches
    .filter(coach => coach.occupancyPercentage < 60)
    .sort((a, b) => a.occupancyPercentage - b.occupancyPercentage)
    .slice(0, 4)
    .map(coach => coach.coachNumber);

  return {
    trainId,
    date: journeyDate,
    coachWiseData: coaches,
    overallOccupancy,
    recommendedCoaches
  };
};

const getComfortLevel = (occupancy: number): string => {
  if (occupancy < 40) return 'high';
  if (occupancy < 70) return 'medium';
  return 'low';
};

// Function to calculate comfort score based on multiple factors
export const calculateComfortScore = (
  occupancy: number,
  trainAge: number,
  season: string,
  weather: string
): number => {
  let score = 100;
  
  // Occupancy factor (lower occupancy = higher comfort)
  score -= occupancy * 0.5;
  
  // Train age factor (newer trains = higher comfort)
  score -= trainAge * 2;
  
  // Season factor (some seasons affect comfort)
  if (season === 'summer') score -= 10;
  if (season === 'monsoon') score -= 5;
  
  // Weather factor
  if (weather === 'hot') score -= 15;
  if (weather === 'humid') score -= 10;
  
  return Math.max(0, Math.min(100, Math.round(score)));
};

// Function to suggest optimal coaches for booking
export const suggestOptimalCoaches = (crowdData: JourneyCrowdAnalysis): string[] => {
  return crowdData.recommendedCoaches;
};