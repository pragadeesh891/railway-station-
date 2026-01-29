// Coupon System for Health & Wellness Incentives

export interface Coupon {
  id: string;
  code: string;
  title: string;
  description: string;
  discountPercent: number;
  discountAmount?: number; // Fixed amount discount if applicable
  minimumOrderValue?: number;
  expiryDate: Date;
  validFor: ('crowd_optimization' | 'health_wellness' | 'general')[];
  usageCount: number;
  maxUsageCount: number;
  isActive: boolean;
  terms: string[];
}

export interface UserCoupon {
  coupon: Coupon;
  userId: string;
  issuedDate: Date;
  used: boolean;
  usedDate?: Date;
}

export interface CouponCategory {
  id: string;
  name: string;
  description: string;
  icon: string;
  color: string;
}

// Predefined coupon categories for health and crowd optimization features
export const COUPON_CATEGORIES: CouponCategory[] = [
  {
    id: 'wellness_discount',
    name: 'Wellness Discount',
    description: 'Discounts for health-conscious travelers',
    icon: '❤️',
    color: 'bg-green-100'
  },
  {
    id: 'crowd_saver',
    name: 'Crowd Saver',
    description: 'Savings for choosing less crowded coaches',
    icon: '👥',
    color: 'bg-blue-100'
  },
  {
    id: 'early_bird',
    name: 'Early Bird',
    description: 'Savings for early bookings',
    icon: '⏰',
    color: 'bg-yellow-100'
  },
  {
    id: 'loyalty_reward',
    name: 'Loyalty Reward',
    description: 'Rewards for frequent travelers',
    icon: '🏆',
    color: 'bg-purple-100'
  }
];

// Generate personalized coupons based on user health profile and crowd preferences
export const generatePersonalizedCoupons = (
  userId: string,
  healthProfileActive: boolean,
  crowdOptimizationUsed: boolean
): Coupon[] => {
  const coupons: Coupon[] = [];
  
  // Health & Wellness Coupon
  if (healthProfileActive) {
    coupons.push({
      id: `WELLNESS_${userId.substring(0, 4)}_${Date.now()}`,
      code: `HEALTHY${Math.floor(1000 + Math.random() * 9000)}`,
      title: 'Wellness Warrior Discount',
      description: 'Special discount for maintaining health profile',
      discountPercent: 15,
      minimumOrderValue: 500,
      expiryDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days
      validFor: ['health_wellness', 'general'],
      usageCount: 0,
      maxUsageCount: 1,
      isActive: true,
      terms: ['Valid only with active health profile', 'Cannot be combined with other offers']
    });
  }
  
  // Crowd Optimization Coupon
  if (crowdOptimizationUsed) {
    coupons.push({
      id: `CROWD_${userId.substring(0, 4)}_${Date.now()}`,
      code: `CROWD${Math.floor(1000 + Math.random() * 9000)}`,
      title: 'Crowd Avoider Bonus',
      description: 'Extra savings for choosing less crowded coaches',
      discountPercent: 12,
      minimumOrderValue: 300,
      expiryDate: new Date(Date.now() + 15 * 24 * 60 * 60 * 1000), // 15 days
      validFor: ['crowd_optimization', 'general'],
      usageCount: 0,
      maxUsageCount: 1,
      isActive: true,
      terms: ['Available when selecting recommended coaches', 'Valid for next booking']
    });
  }
  
  // General incentive coupon
  coupons.push({
    id: `INCENTIVE_${userId.substring(0, 4)}_${Date.now()}`,
    code: `SAVEETHA${Math.floor(1000 + Math.random() * 9000)}`,
    title: 'Saveetha Special',
    description: 'Welcome discount for using Saveetha Railway Station app',
    discountPercent: 10,
    minimumOrderValue: 400,
    expiryDate: new Date(Date.now() + 45 * 24 * 60 * 60 * 1000), // 45 days
    validFor: ['crowd_optimization', 'health_wellness', 'general'],
    usageCount: 0,
    maxUsageCount: 2,
    isActive: true,
    terms: ['Can be used twice', 'Valid on all train bookings']
  });
  
  return coupons;
};

// Calculate dynamic discount based on health and crowd optimization usage
export const calculateDynamicDiscount = (
  healthMetricsSafe: boolean,
  crowdOptimizationUsed: boolean,
  journeyComfortScore: number
): number => {
  let discount = 0;
  
  // Health safety bonus
  if (healthMetricsSafe) {
    discount += 5;
  }
  
  // Crowd optimization bonus
  if (crowdOptimizationUsed) {
    discount += 7;
  }
  
  // Comfort score bonus (higher comfort = higher discount)
  if (journeyComfortScore > 80) {
    discount += 3;
  } else if (journeyComfortScore > 70) {
    discount += 2;
  }
  
  return Math.min(discount, 25); // Cap at 25% to prevent excessive discounts
};

// Validate if a coupon is applicable
export const validateCoupon = (
  coupon: Coupon,
  userId: string,
  category: 'crowd_optimization' | 'health_wellness' | 'general',
  orderValue: number
): { isValid: boolean; message: string } => {
  if (!coupon.isActive) {
    return { isValid: false, message: 'Coupon is not active' };
  }
  
  if (new Date() > coupon.expiryDate) {
    return { isValid: false, message: 'Coupon has expired' };
  }
  
  if (coupon.usageCount >= coupon.maxUsageCount) {
    return { isValid: false, message: 'Coupon usage limit reached' };
  }
  
  if (!coupon.validFor.includes(category)) {
    return { isValid: false, message: 'Coupon not valid for this category' };
  }
  
  if (orderValue < (coupon.minimumOrderValue || 0)) {
    return { 
      isValid: false, 
      message: `Minimum order value ₹${coupon.minimumOrderValue} required` 
    };
  }
  
  return { isValid: true, message: 'Coupon is valid' };
};

// Apply coupon to calculate final price
export const applyCoupon = (
  originalPrice: number,
  coupon: Coupon,
  category: 'crowd_optimization' | 'health_wellness' | 'general'
): { finalPrice: number; discountAmount: number } => {
  const validation = validateCoupon(coupon, 'temp-user-id', category, originalPrice);
  
  if (!validation.isValid) {
    throw new Error(validation.message);
  }
  
  let discountAmount = 0;
  
  if (coupon.discountAmount) {
    discountAmount = coupon.discountAmount;
  } else {
    discountAmount = (originalPrice * coupon.discountPercent) / 100;
  }
  
  const finalPrice = originalPrice - discountAmount;
  
  return {
    finalPrice: Math.max(finalPrice, 0), // Ensure price doesn't go negative
    discountAmount
  };
};