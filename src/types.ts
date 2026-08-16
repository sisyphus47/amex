export type TabType = 'welcome' | 'home' | 'membership' | 'offers' | 'account' | 'rewards' | 'benefits' | 'spend' | 'card' | 'notifications' | 'payment' | 'payovertime';

export interface Transaction {
  id: string;
  merchant: string;
  logo: string;
  category: 'Dining' | 'Groceries' | 'Utilities' | 'Travel' | 'Electronics' | 'Shopping' | 'Entertainment' | 'Fuel';
  amount: number;
  date: string; // e.g. "14 Aug", "12 Aug"
  time?: string;
  pointsEarned: number;
  pointsExcludedReason?: string;
  creditApplied?: number;
  isCoveredWithPoints?: boolean;
  canCoverWithPoints?: boolean;
  pointsRequiredToCover?: number;
  isEligibleForEmi?: boolean;
  notes?: string;
}

export interface RewardOption {
  id: string;
  title: string;
  category: 'Hotels' | 'Airlines' | 'Vouchers' | 'Statement' | 'Experiences';
  pointsRequired: number;
  partnerCurrencyValue: string; // e.g. "50,000 Marriott Bonvoy Points", "25,000 KrisFlyer Miles"
  partnerName?: string;
  rupeeValue?: number;
  badge?: string;
  isBestValue?: boolean;
  isLowestValue?: boolean;
  description: string;
  partnerLogo?: string;
  ratePerPoint?: number;
}

export type BenefitDomain = 
  | 'TRAVEL'
  | 'HOTELS'
  | 'DINING'
  | 'HEALTHCARE & WELLNESS'
  | 'SHOPPING'
  | 'ENTERTAINMENT & LIFESTYLE'
  | 'REWARDS'
  | 'PAYMENT FLEXIBILITY'
  | 'PROTECTION'
  | 'DIGITAL'
  | 'STRUCTURAL ADVANTAGES';

export interface Benefit {
  id: string;
  title: string;
  category: 'USED' | 'AVAILABLE' | 'EXPIRING';
  domain?: BenefitDomain;
  isNewAddition?: boolean;
  valueRealised?: number;
  totalValue?: number;
  usageText: string;
  expiryDate?: string;
  iconName: string;
  actionText?: string;
  description: string;
  howToUse: string;
  terms: string[];
}

export interface MilestoneTier {
  tierNumber: number;
  threshold: number; // e.g. 450000 (₹4.5L)
  thresholdFormatted: string; // "₹4.5L"
  rewardAmount: number;
  rewardFormatted: string; // "3,000 pts"
  rewardPoints?: number;
  cumulativePoints: number; // 3000, 9000, 20000, 36000
  cumulativeFormatted: string; // "3,000 pts", "9,000 pts", "20,000 pts", "36,000 pts"
  status: 'ACHIEVED' | 'IN_PROGRESS' | 'LOCKED';
  description: string;
  isNewAddition?: boolean;
}

export interface SpendCategoryData {
  category: string;
  percentage: number;
  amount: number;
  color: string;
  icon: string;
  multiplier: string;
  isActiveCredit: boolean;
}

export interface SpendSubcategory {
  name: string;
  amount: number;
  percentage: number;
  transactionsCount: number;
  highlightMerchant: string;
}

export interface SpendCategoryGroup {
  id: string;
  name: string; // "Travel" | "Lifestyle" | "Utilities and Bills" | "Others"
  icon: string;
  color: string;
  amount: number;
  percentage: number;
  subcategories: SpendSubcategory[];
}

export interface MonthlySpendData {
  month: string;
  spend: number;
  points: number;
  isCurrent?: boolean;
}

export interface WeeklySpendData {
  weekLabel: string;
  rangeLabel: string;
  amount: number;
  formattedAmount: string;
  heightPercent: number;
}

export interface UpcomingItem {
  id: string;
  title: string;
  dateRange: string;
  type: 'trip' | 'dining' | 'hotel';
  badge?: string;
  badgeBg?: string;
  guestsText?: string;
  image: string;
  icons: ('flight' | 'bed' | 'utensils' | 'calendar')[];
  actionLink?: string;
  location?: string;
  details?: string;
}

export interface NotificationSettingsState {
  creditApplied: boolean;
  pointsMilestoneReached: boolean;
  benefitExpiring: boolean;
  offerAtPlaceYouShop: boolean;
  closeToReward: boolean;
  transactionAlerts: boolean;
  statementReady: boolean;
  paymentDue: boolean;
  frequency: 'realtime' | 'few_times_week' | 'weekly_digest';
}

export interface EmiPlan {
  months: number;
  monthlyAmount: number;
  interestRateAnnual: number;
  processingFee: number;
  totalCost: number;
  totalInterest: number;
}

export interface CardState {
  id: string;
  name: string;
  shortName: string;
  cardType: 'platinum' | 'platinum_travel' | 'mr_gold';
  cardNumberMasked: string;
  cardholderName: string;
  memberSinceYear: string;
  totalBalance: number;
  balanceDue: number;
  minimumDue: number;
  paymentStatusText?: string;
  availableCredit: number;
  dueDate: string;
  pointsBalance: number;
  pointsRupeeValue: number;
  contextualAlert: {
    icon: string;
    text: string;
    actionLabel?: string;
  };
  cardBgGradient: string;
  accentColor: string;
}

export interface MemberContext {
  name: string;
  cardNumberMasked: string;
  memberSince: string;
  annualFee: number;
  annualFeePaid: boolean;
  annualSpend: number;
  pointsBalance: number;
  pointsRupeeValueBest: number;
  valueRealisedThisYear: number;
  topSpendCategories: string[];
  currentMonthCreditTotal: number;
  currentMonthCreditUsed: number;
  nextMilestoneSpendNeeded: number;
  nextMilestoneRewardValue: number;
  statementBalanceDue: number;
  minimumDue: number;
  dueDate: string;
}

export interface PushNotificationData {
  id: string;
  title: string;
  body: string;
  meta: string;
  timestamp: string;
}

export interface OfferItem {
  id: string;
  merchant: string;
  category: string;
  discount: string;
  description: string;
  logo: string;
  expiry: string;
  isEnrolled?: boolean;
}
