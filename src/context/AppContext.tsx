import React, { createContext, useContext, useState, useEffect } from 'react';
import { Benefit, CardState, MemberContext, NotificationSettingsState, RewardOption, TabType, Transaction } from '../types';
import { AVAILABLE_CARDS, INITIAL_BENEFITS, INITIAL_MEMBER_CONTEXT, INITIAL_TRANSACTIONS } from '../data/mockData';
import confetti from 'canvas-confetti';

interface AppContextType {
  currentTab: TabType;
  setCurrentTab: (tab: TabType) => void;
  member: MemberContext;
  availableCards: CardState[];
  activeCardId: string;
  setActiveCardId: (id: string) => void;
  activeCard: CardState;
  transactions: Transaction[];
  benefits: Benefit[];
  selectedTxForPoints: Transaction | null;
  setSelectedTxForPoints: (tx: Transaction | null) => void;
  selectedTxForEmi: Transaction | null;
  setSelectedTxForEmi: (tx: Transaction | null) => void;
  selectedBenefit: Benefit | null;
  setSelectedBenefit: (benefit: Benefit | null) => void;
  selectedRewardForRedeem: RewardOption | null;
  setSelectedRewardForRedeem: (reward: RewardOption | null) => void;
  isCategoryModalOpen: boolean;
  setIsCategoryModalOpen: (open: boolean) => void;
  selectedTopCategories: string[];
  setSelectedTopCategories: (cats: string[]) => void;
  isMonthlyOfferModalOpen: boolean;
  setIsMonthlyOfferModalOpen: (open: boolean) => void;
  selectedMonthlyOffers: string[];
  setSelectedMonthlyOffers: (offers: string[]) => void;
  notificationSettings: NotificationSettingsState;
  setNotificationSettings: React.Dispatch<React.SetStateAction<NotificationSettingsState>>;
  activePushBanner: {
    title: string;
    body: string;
    meta: string;
    timestamp: string;
  } | null;
  dismissPushBanner: () => void;
  triggerSamplePush: () => void;
  // Card states
  isVirtualCardActive: boolean;
  setIsVirtualCardActive: React.Dispatch<React.SetStateAction<boolean>>;
  isVirtualCardFlipped: boolean;
  setIsVirtualCardFlipped: React.Dispatch<React.SetStateAction<boolean>>;
  isVirtualCardFrozen: boolean;
  setIsVirtualCardFrozen: React.Dispatch<React.SetStateAction<boolean>>;
  virtualCardNumber: string;
  generateNewVirtualCardNumber: () => void;
  regenerateVirtualCardNumber: () => void;
  // Pay Over Time state
  isPayOverTimeActive: boolean;
  setIsPayOverTimeActive: React.Dispatch<React.SetStateAction<boolean>>;
  payOverTimeLimit: number;
  payOverTimeAvailable: number;
  payOverTimeUsed: number;
  // Actions
  redeemPointsForTransaction: (txId: string, pointsNeeded: number, rupeeCovered: number) => void;
  convertTransactionToEmi: (txId: string, months: number, monthlyAmount: number) => void;
  executePayment: (details: { merchant: string; amount: number; paymentMethod: 'full' | 'pos_emi' | 'points'; pointsUsed?: number; emiTenure?: number; emiMonthly?: number }) => void;
  toggleBalanceDueMode: () => void;
  toastMessage: string | null;
  showToast: (msg: string) => void;
  // Frame mode
  isIPhoneMode: boolean;
  setIsIPhoneMode: (val: boolean) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentTab, setCurrentTab] = useState<TabType>('welcome');
  const [activeCardId, setActiveCardIdState] = useState<string>('amex-plat-48291');
  const [member, setMember] = useState<MemberContext>(INITIAL_MEMBER_CONTEXT);
  const [transactions, setTransactions] = useState<Transaction[]>(INITIAL_TRANSACTIONS);
  const [benefits, setBenefits] = useState<Benefit[]>(INITIAL_BENEFITS);
  const [selectedTxForPoints, setSelectedTxForPoints] = useState<Transaction | null>(null);
  const [selectedTxForEmi, setSelectedTxForEmi] = useState<Transaction | null>(null);
  const [selectedBenefit, setSelectedBenefit] = useState<Benefit | null>(null);
  const [selectedRewardForRedeem, setSelectedRewardForRedeem] = useState<RewardOption | null>(null);
  const [isCategoryModalOpen, setIsCategoryModalOpen] = useState(false);
  const [selectedTopCategories, setSelectedTopCategories] = useState<string[]>(['Dining', 'Groceries']);
  const [isMonthlyOfferModalOpen, setIsMonthlyOfferModalOpen] = useState(false);
  const [selectedMonthlyOffers, setSelectedMonthlyOffers] = useState<string[]>(['dining', 'shopping']);
  const [isIPhoneMode, setIsIPhoneMode] = useState<boolean>(true);

  const activeCard = AVAILABLE_CARDS.find(c => c.id === activeCardId) || AVAILABLE_CARDS[0];

  const setActiveCardId = (id: string) => {
    setActiveCardIdState(id);
    const card = AVAILABLE_CARDS.find(c => c.id === id);
    if (card) {
      setMember(prev => ({
        ...prev,
        cardNumberMasked: card.cardNumberMasked,
        pointsBalance: card.pointsBalance,
        pointsRupeeValueBest: card.pointsRupeeValue,
        statementBalanceDue: card.balanceDue,
        minimumDue: card.minimumDue,
        dueDate: card.dueDate,
      }));
    }
  };

  // Virtual Card State
  const [isVirtualCardActive, setIsVirtualCardActive] = useState(true);
  const [isVirtualCardFlipped, setIsVirtualCardFlipped] = useState(false);
  const [isVirtualCardFrozen, setIsVirtualCardFrozen] = useState(false);
  const [virtualCardNumber, setVirtualCardNumber] = useState('3712 •••• •••• 9104');

  // Pay Over Time State
  const [isPayOverTimeActive, setIsPayOverTimeActive] = useState(true);
  const [payOverTimeLimit] = useState(250000);
  const [payOverTimeUsed] = useState(75000);
  const payOverTimeAvailable = Math.max(0, payOverTimeLimit - payOverTimeUsed);

  // Push Notification State
  const [activePushBanner, setActivePushBanner] = useState<{
    title: string;
    body: string;
    meta: string;
    timestamp: string;
  } | null>(null);

  // Toast
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Notification Settings
  const [notificationSettings, setNotificationSettings] = useState<NotificationSettingsState>({
    creditApplied: true,
    pointsMilestoneReached: true,
    benefitExpiring: true,
    offerAtPlaceYouShop: true,
    closeToReward: true,
    transactionAlerts: true,
    statementReady: false,
    paymentDue: false,
    frequency: 'few_times_week',
  });

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3500);
  };

  // Trigger initial push notification on load:
  // Personalized & friendly Monthly Dining Credit reminder
  useEffect(() => {
    const timer = setTimeout(() => {
      const firstName = activeCard?.cardholderName?.split(' ')[0] || member?.name?.split(' ')[0] || 'Aditya';
      const capitalizedName = firstName.charAt(0).toUpperCase() + firstName.slice(1).toLowerCase();

      setActivePushBanner({
        title: 'American Express India',
        body: `Hi ${capitalizedName}, your ₹1,500 dining credit is waiting! 🍽️`,
        meta: `You still have ₹1,500 left to enjoy this month. Treat yourself to a wonderful meal before it expires in 4 days.`,
        timestamp: 'now',
      });
    }, 1200);

    return () => clearTimeout(timer);
  }, [activeCard?.cardholderName, member?.name]);

  const dismissPushBanner = () => {
    setActivePushBanner(null);
  };

  const triggerSamplePush = () => {
    const firstName = activeCard?.cardholderName?.split(' ')[0] || member?.name?.split(' ')[0] || 'Nisha';
    const capitalizedName = firstName.charAt(0).toUpperCase() + firstName.slice(1).toLowerCase();

    setActivePushBanner({
      title: 'American Express India',
      body: `Hi ${capitalizedName}, your ₹1,500 dining credit is waiting! 🍽️`,
      meta: `You still have ₹1,500 left to enjoy this month. Treat yourself to a wonderful meal before it expires in 4 days.`,
      timestamp: 'now',
    });
    showToast('Personalized dining reminder sent');
  };

  const generateNewVirtualCardNumber = () => {
    const randomFour = Math.floor(1000 + Math.random() * 9000);
    setVirtualCardNumber(`3712 •••• •••• ${randomFour}`);
    showToast(`New dynamic virtual card generated (ending in ${randomFour})`);
  };

  const regenerateVirtualCardNumber = generateNewVirtualCardNumber;

  const redeemPointsForTransaction = (txId: string, pointsNeeded: number, rupeeCovered: number) => {
    if (member.pointsBalance < pointsNeeded) {
      showToast('Insufficient points balance for this redemption');
      return;
    }

    // Deduct points
    setMember(prev => ({
      ...prev,
      pointsBalance: prev.pointsBalance - pointsNeeded,
      pointsRupeeValueBest: Math.round((prev.pointsBalance - pointsNeeded) * 0.85),
      valueRealisedThisYear: prev.valueRealisedThisYear + rupeeCovered,
    }));

    // Update transaction
    setTransactions(prev =>
      prev.map(t => (t.id === txId ? { ...t, isCoveredWithPoints: true, notes: `Covered with ${pointsNeeded.toLocaleString()} points` } : t))
    );

    setSelectedTxForPoints(null);
    confetti({
      particleCount: 80,
      spread: 60,
      origin: { y: 0.6 },
      colors: ['#006FCF', '#14213D', '#059669', '#FFD700'],
    });
    showToast(`Redeemed ${pointsNeeded.toLocaleString()} points to cover ₹${rupeeCovered.toLocaleString('en-IN')}!`);
  };

  const convertTransactionToEmi = (txId: string, months: number, monthlyAmount: number) => {
    setTransactions(prev =>
      prev.map(t =>
        t.id === txId
          ? {
              ...t,
              notes: `Converted to ${months}-month Smart EMI (₹${monthlyAmount.toLocaleString('en-IN')}/mo)`,
              isEligibleForEmi: false,
            }
          : t
      )
    );
    setSelectedTxForEmi(null);
    confetti({
      particleCount: 50,
      spread: 50,
      origin: { y: 0.7 },
      colors: ['#006FCF', '#059669'],
    });
    showToast(`Successfully converted to ${months}-month EMI at ₹${monthlyAmount.toLocaleString('en-IN')}/mo!`);
  };

  const executePayment = ({
    merchant,
    amount,
    paymentMethod,
    pointsUsed = 0,
    emiTenure = 6,
    emiMonthly = 0,
  }: {
    merchant: string;
    amount: number;
    paymentMethod: 'full' | 'pos_emi' | 'points';
    pointsUsed?: number;
    emiTenure?: number;
    emiMonthly?: number;
  }) => {
    // Add new transaction
    const newTx: Transaction = {
      id: `tx-pos-${Date.now()}`,
      merchant,
      logo: '🎧',
      category: 'Electronics',
      amount,
      date: 'Today',
      time: 'Just now',
      pointsEarned: paymentMethod === 'points' ? 0 : Math.round((amount / 100) * (activeCard.cardType === 'platinum' ? 2.5 : 2)),
      isCoveredWithPoints: paymentMethod === 'points',
      notes:
        paymentMethod === 'pos_emi'
          ? `Point of Sale EMI: ${emiTenure} Months @ 14% p.a. (₹${emiMonthly.toLocaleString('en-IN')}/mo)`
          : paymentMethod === 'points'
          ? `Paid with ${pointsUsed.toLocaleString('en-IN')} Membership Rewards points (Statement Credit ₹${amount.toLocaleString('en-IN')})`
          : 'Paid in Full',
    };

    setTransactions(prev => [newTx, ...prev]);

    if (paymentMethod === 'points' && pointsUsed > 0) {
      setMember(prev => ({
        ...prev,
        pointsBalance: Math.max(0, prev.pointsBalance - pointsUsed),
        pointsRupeeValueBest: Math.round(Math.max(0, prev.pointsBalance - pointsUsed) * 0.85),
        valueRealisedThisYear: prev.valueRealisedThisYear + amount,
      }));
    }

    confetti({
      particleCount: 70,
      spread: 60,
      origin: { y: 0.6 },
      colors: ['#006FCF', '#34C759', '#FFD700'],
    });

    if (paymentMethod === 'pos_emi') {
      showToast(`Payment of ₹${amount.toLocaleString('en-IN')} confirmed on ${emiTenure}-month POS EMI (14% p.a.)`);
    } else if (paymentMethod === 'points') {
      showToast(`Payment of ₹${amount.toLocaleString('en-IN')} completed using ${pointsUsed.toLocaleString('en-IN')} points!`);
    } else {
      showToast(`Payment of ₹${amount.toLocaleString('en-IN')} charged in full to ${activeCard.name}`);
    }
  };

  const toggleBalanceDueMode = () => {
    setMember(prev => {
      const isZero = prev.statementBalanceDue === 0;
      return {
        ...prev,
        statementBalanceDue: isZero ? 24500 : 0,
        minimumDue: isZero ? 1225 : 0,
      };
    });
    showToast(member.statementBalanceDue === 0 ? 'Switched demo state: Statement balance ₹24,500 due' : 'Switched demo state: Balance ₹0 due');
  };

  return (
    <AppContext.Provider
      value={{
        currentTab,
        setCurrentTab,
        member,
        availableCards: AVAILABLE_CARDS,
        activeCardId,
        setActiveCardId,
        activeCard,
        transactions,
        benefits,
        selectedTxForPoints,
        setSelectedTxForPoints,
        selectedTxForEmi,
        setSelectedTxForEmi,
        selectedBenefit,
        setSelectedBenefit,
        selectedRewardForRedeem,
        setSelectedRewardForRedeem,
        isCategoryModalOpen,
        setIsCategoryModalOpen,
        selectedTopCategories,
        setSelectedTopCategories,
        isMonthlyOfferModalOpen,
        setIsMonthlyOfferModalOpen,
        selectedMonthlyOffers,
        setSelectedMonthlyOffers,
        notificationSettings,
        setNotificationSettings,
        activePushBanner,
        dismissPushBanner,
        triggerSamplePush,
        isVirtualCardActive,
        setIsVirtualCardActive,
        isVirtualCardFlipped,
        setIsVirtualCardFlipped,
        isVirtualCardFrozen,
        setIsVirtualCardFrozen,
        virtualCardNumber,
        generateNewVirtualCardNumber,
        regenerateVirtualCardNumber,
        isPayOverTimeActive,
        setIsPayOverTimeActive,
        payOverTimeLimit,
        payOverTimeAvailable,
        payOverTimeUsed,
        executePayment,
        redeemPointsForTransaction,
        convertTransactionToEmi,
        toggleBalanceDueMode,
        toastMessage,
        showToast,
        isIPhoneMode,
        setIsIPhoneMode,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
