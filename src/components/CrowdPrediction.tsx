// AI-Powered Crowd Prediction Component

import { useState, useEffect } from 'react';
import { predictCrowdLevels, suggestOptimalCoaches, calculateComfortScore, JourneyCrowdAnalysis } from '@/utils/crowdPrediction';
import { generatePersonalizedCoupons, applyCoupon, validateCoupon, COUPON_CATEGORIES, Coupon } from '@/utils/coupons';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { Train, Users, Star, Tag, Award } from 'lucide-react';

interface CrowdPredictionProps {
  trainId: string;
  journeyDate: string;
  fromCity: string;
  toCity: string;
  onSelectCoach: (coachNumber: string) => void;
}

const CrowdPrediction = ({ trainId, journeyDate, fromCity, toCity, onSelectCoach }: CrowdPredictionProps) => {
  const [prediction, setPrediction] = useState<JourneyCrowdAnalysis | null>(null);
  const [recommendedCoaches, setRecommendedCoaches] = useState<string[]>([]);
  const [comfortScore, setComfortScore] = useState<number>(0);
  const [isLoading, setIsLoading] = useState(true);
  const [availableCoupons, setAvailableCoupons] = useState<Coupon[]>([]);
  const [selectedCoupon, setSelectedCoupon] = useState<Coupon | null>(null);

  useEffect(() => {
    // Simulate loading
    setTimeout(() => {
      const pred = predictCrowdLevels(trainId, journeyDate, fromCity, toCity);
      setPrediction(pred);
      
      const recCoaches = suggestOptimalCoaches(pred);
      setRecommendedCoaches(recCoaches);
      
      // Calculate comfort score (in a real app, this would use more data)
      const score = calculateComfortScore(
        pred.overallOccupancy, 
        5, // train age in years
        'winter', // current season
        'moderate' // current weather
      );
      setComfortScore(score);
      
      // Generate personalized coupons
      const coupons = generatePersonalizedCoupons('user-123', true, true);
      setAvailableCoupons(coupons);
      
      setIsLoading(false);
    }, 1500);
  }, [trainId, journeyDate, fromCity, toCity]);

  const handleApplyCoupon = (coupon: Coupon) => {
    setSelectedCoupon(coupon);
  };

  if (isLoading) {
    return (
      <div className="animate-pulse space-y-4">
        <div className="h-8 bg-gray-200 rounded w-3/4"></div>
        <div className="h-4 bg-gray-200 rounded"></div>
        <div className="h-4 bg-gray-200 rounded w-5/6"></div>
        <div className="h-32 bg-gray-200 rounded"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <Card className="border-2 border-blue-200 bg-blue-50">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Train className="w-5 h-5 text-blue-600" />
            AI-Powered Crowd Prediction
          </CardTitle>
          <CardDescription>
            Predicted crowd levels for your journey on {journeyDate}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="mb-4">
            <div className="flex justify-between items-center mb-1">
              <span className="text-sm font-medium">Overall Occupancy: {prediction?.overallOccupancy.toFixed(1)}%</span>
              <span className="text-sm font-medium">
                <Star className="w-4 h-4 inline mr-1 text-yellow-500" />
                Comfort Score: {comfortScore}/100
              </span>
            </div>
            <Progress value={prediction?.overallOccupancy} className="h-2" />
          </div>
          
          <div className="mb-4">
            <h3 className="font-semibold mb-2 flex items-center">
              <Award className="w-4 h-4 mr-1 text-green-600" />
              Recommended Coaches
            </h3>
            <div className="flex flex-wrap gap-2">
              {recommendedCoaches.map((coach, idx) => (
                <Badge 
                  key={idx} 
                  variant="secondary" 
                  className="cursor-pointer hover:bg-green-100 transition-colors"
                  onClick={() => onSelectCoach(coach)}
                >
                  Coach {coach} - Optimal
                </Badge>
              ))}
            </div>
          </div>
          
          <div className="mb-4">
            <h3 className="font-semibold mb-2">Coach-wise Occupancy</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
              {prediction?.coachWiseData.slice(0, 8).map((coach, idx: number) => (
                <div key={idx} className="border rounded-lg p-3">
                  <div className="flex justify-between text-sm mb-1">
                    <span>Coach {coach.coachNumber}</span>
                    <span>{coach.occupancyPercentage}%</span>
                  </div>
                  <Progress 
                    value={coach.occupancyPercentage} 
                    className={`h-2 ${coach.occupancyPercentage > 70 ? 'bg-red-200' : coach.occupancyPercentage > 40 ? 'bg-yellow-200' : 'bg-green-200'}`}
                  />
                  <div className="mt-1 text-xs">
                    <span className={`px-2 py-1 rounded ${
                      coach.predictedComfortLevel === 'high' ? 'bg-green-100 text-green-800' :
                      coach.predictedComfortLevel === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-red-100 text-red-800'
                    }`}>
                      {coach.predictedComfortLevel}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Health & Wellness Monitoring */}
      <Card className="border-2 border-green-200 bg-green-50">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="w-5 h-5 text-green-600" />
            Health & Wellness Monitoring
          </CardTitle>
          <CardDescription>
            Maintain your wellness during the journey
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-white rounded-lg border">
              <div className="flex items-center">
                <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center mr-3">
                  <Star className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <h4 className="font-medium">Health Metrics Safe</h4>
                  <p className="text-sm text-muted-foreground">Continue healthy journey</p>
                </div>
              </div>
              <Badge variant="outline" className="bg-green-100">Active</Badge>
            </div>
            
            <div className="p-3 bg-white rounded-lg border">
              <h4 className="font-medium mb-2">Wellness Tip</h4>
              <p className="text-sm">Stay hydrated! Drink water every 2 hours during your journey.</p>
            </div>
            
            <Button 
              className="w-full mt-2"
              onClick={() => onSelectCoach(recommendedCoaches[0])}
            >
              Select Recommended Coach for Better Health
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Coupon Offers */}
      <Card className="border-2 border-purple-200 bg-purple-50">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Tag className="w-5 h-5 text-purple-600" />
            Exclusive Coupons
          </CardTitle>
          <CardDescription>
            Special discounts for using our AI features
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {availableCoupons.map((coupon, idx) => (
              <div key={idx} className="flex items-center justify-between p-3 bg-white rounded-lg border">
                <div>
                  <h4 className="font-medium">{coupon.title}</h4>
                  <p className="text-sm text-muted-foreground">{coupon.description}</p>
                  <div className="flex items-center mt-1">
                    <Badge variant="secondary" className="text-xs">
                      {coupon.code}
                    </Badge>
                    <span className="ml-2 text-sm font-semibold text-green-600">
                      {coupon.discountPercent}% OFF
                    </span>
                  </div>
                </div>
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => handleApplyCoupon(coupon)}
                  disabled={!!selectedCoupon}
                >
                  Apply
                </Button>
              </div>
            ))}
            
            {selectedCoupon && (
              <div className="mt-4 p-3 bg-green-100 rounded-lg border border-green-300">
                <h4 className="font-medium text-green-800 flex items-center">
                  <Award className="w-4 h-4 mr-1" />
                  Coupon Applied Successfully!
                </h4>
                <p className="text-sm text-green-700 mt-1">
                  You've saved ₹{(500 * selectedCoupon.discountPercent / 100).toFixed(2)} with {selectedCoupon.code}
                </p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default CrowdPrediction;