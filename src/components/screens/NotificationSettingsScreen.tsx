import React from 'react';
import { useApp } from '../../context/AppContext';
import { 
  Sparkles, 
  ShieldCheck, 
  Clock, 
  Send, 
  Check,
  Zap
} from 'lucide-react';

export const NotificationSettingsScreen: React.FC = () => {
  const { 
    notificationSettings, 
    setNotificationSettings, 
    triggerSamplePush, 
    showToast 
  } = useApp();

  const toggleSetting = (key: keyof typeof notificationSettings) => {
    setNotificationSettings(prev => {
      const updated = { ...prev, [key]: !prev[key] };
      return updated;
    });
    showToast('Notification preference saved');
  };

  const handleFrequencyChange = (freq: 'few_times_week' | 'weekly' | 'only_expiring') => {
    setNotificationSettings(prev => ({ ...prev, frequency: freq }));
    showToast('Summary frequency updated');
  };

  return (
    <div className="w-full pb-24 select-none bg-[#000000] text-white">
      {/* Top Header */}
      <div className="px-5 pt-3 pb-2">
        <span className="text-[11px] font-bold text-[#8E8E93] uppercase tracking-wider block">
          Alert Preferences
        </span>
        <h1 className="text-xl font-bold text-white tracking-tight">
          Notification Settings
        </h1>
      </div>

      <div className="px-5 space-y-5">
        {/* Test Push Banner Interactive Trigger */}
        <div className="p-4 bg-[#1C1C1E] border border-[#2C2C2E] rounded-3xl flex items-center justify-between shadow-sm">
          <div>
            <h4 className="text-xs font-bold text-white flex items-center gap-1.5">
              <Zap className="w-3.5 h-3.5 text-[#007AFF]" /> Live Spend Push Preview
            </h4>
            <p className="text-[11px] text-[#8E8E93] mt-0.5">
              Experience the real-time value notification overlay
            </p>
          </div>
          <button
            id="test-push-notification-btn"
            onClick={triggerSamplePush}
            className="py-2 px-3 rounded-xl bg-[#007AFF] hover:bg-[#0062CC] text-white font-bold text-xs shadow-sm flex items-center gap-1.5 transition-all active:scale-95 cursor-pointer"
          >
            <Send className="w-3 h-3" />
            <span>Test Banner</span>
          </button>
        </div>

        {/* GROUP 1: VALUE NOTIFICATIONS */}
        <div className="bg-[#1C1C1E] border border-[#2C2C2E] rounded-3xl p-5 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#007AFF]" />
              <h3 className="text-xs font-bold text-white uppercase tracking-wider">
                Value & Reward Notifications
              </h3>
            </div>
            <span className="text-[10px] font-bold bg-[#002D62] text-[#007AFF] px-2 py-0.5 rounded-full border border-[#007AFF]/40">
              Recommended ON
            </span>
          </div>
          <p className="text-xs text-[#8E8E93] mb-3">
            Real-time alerts when savings, cashbacks, credits, and point accelerators trigger.
          </p>

          <div className="divide-y divide-[#2C2C2E]">
            {/* Credit applied */}
            <div className="py-3 flex items-center justify-between">
              <div>
                <span className="text-xs font-bold text-white block">Credit applied</span>
                <span className="text-[11px] text-[#8E8E93]">
                  Instant alert when monthly dining or grocery credit triggers
                </span>
              </div>
              <button
                onClick={() => toggleSetting('creditApplied')}
                className={`w-11 h-6 rounded-full transition-colors relative p-0.5 ${
                  notificationSettings.creditApplied ? 'bg-[#007AFF]' : 'bg-[#3A3A3C]'
                }`}
              >
                <div
                  className={`w-5 h-5 rounded-full bg-white shadow-sm transition-transform ${
                    notificationSettings.creditApplied ? 'translate-x-5' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>

            {/* Points milestone reached */}
            <div className="py-3 flex items-center justify-between">
              <div>
                <span className="text-xs font-bold text-white block">
                  Points milestone reached
                </span>
                <span className="text-[11px] text-[#8E8E93]">
                  Notification when reaching spend thresholds (₹1.5L, ₹4L, etc.)
                </span>
              </div>
              <button
                onClick={() => toggleSetting('pointsMilestoneReached')}
                className={`w-11 h-6 rounded-full transition-colors relative p-0.5 ${
                  notificationSettings.pointsMilestoneReached ? 'bg-[#007AFF]' : 'bg-[#3A3A3C]'
                }`}
              >
                <div
                  className={`w-5 h-5 rounded-full bg-white shadow-sm transition-transform ${
                    notificationSettings.pointsMilestoneReached ? 'translate-x-5' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>

            {/* Benefit expiring */}
            <div className="py-3 flex items-center justify-between">
              <div>
                <span className="text-xs font-bold text-white block">Benefit expiring</span>
                <span className="text-[11px] text-[#8E8E93]">
                  Gentle reminder 30 and 14 days before lounge visits or vouchers expire
                </span>
              </div>
              <button
                onClick={() => toggleSetting('benefitExpiring')}
                className={`w-11 h-6 rounded-full transition-colors relative p-0.5 ${
                  notificationSettings.benefitExpiring ? 'bg-[#007AFF]' : 'bg-[#3A3A3C]'
                }`}
              >
                <div
                  className={`w-5 h-5 rounded-full bg-white shadow-sm transition-transform ${
                    notificationSettings.benefitExpiring ? 'translate-x-5' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>

            {/* Offer at a place you shop */}
            <div className="py-3 flex items-center justify-between">
              <div>
                <span className="text-xs font-bold text-white block">
                  Offer at a place you shop
                </span>
                <span className="text-[11px] text-[#8E8E93]">
                  Curated partner privileges at merchants matching your spending history
                </span>
              </div>
              <button
                onClick={() => toggleSetting('offerAtPlaceYouShop')}
                className={`w-11 h-6 rounded-full transition-colors relative p-0.5 ${
                  notificationSettings.offerAtPlaceYouShop ? 'bg-[#007AFF]' : 'bg-[#3A3A3C]'
                }`}
              >
                <div
                  className={`w-5 h-5 rounded-full bg-white shadow-sm transition-transform ${
                    notificationSettings.offerAtPlaceYouShop ? 'translate-x-5' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>

            {/* You're close to a reward */}
            <div className="py-3 flex items-center justify-between">
              <div>
                <span className="text-xs font-bold text-white block">
                  You're close to a reward
                </span>
                <span className="text-[11px] text-[#8E8E93]">
                  Nudge when you are within ₹15,000 of unlocking flight or hotel vouchers
                </span>
              </div>
              <button
                onClick={() => toggleSetting('closeToReward')}
                className={`w-11 h-6 rounded-full transition-colors relative p-0.5 ${
                  notificationSettings.closeToReward ? 'bg-[#007AFF]' : 'bg-[#3A3A3C]'
                }`}
              >
                <div
                  className={`w-5 h-5 rounded-full bg-white shadow-sm transition-transform ${
                    notificationSettings.closeToReward ? 'translate-x-5' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>
          </div>
        </div>

        {/* GROUP 2: SERVICING NOTIFICATIONS */}
        <div className="bg-[#1C1C1E] border border-[#2C2C2E] rounded-3xl p-5 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#8E8E93]" />
              <h3 className="text-xs font-bold text-white uppercase tracking-wider">
                Account & Servicing Alerts
              </h3>
            </div>
            <span className="text-[10px] text-[#8E8E93] font-medium">
              Optional
            </span>
          </div>

          <div className="divide-y divide-[#2C2C2E]">
            {/* Transaction alerts */}
            <div className="py-3 flex items-center justify-between">
              <div>
                <span className="text-xs font-bold text-white block">Transaction alerts</span>
                <span className="text-[11px] text-[#8E8E93]">
                  SMS and Push for all card authorizations
                </span>
              </div>
              <button
                onClick={() => toggleSetting('transactionAlerts')}
                className={`w-11 h-6 rounded-full transition-colors relative p-0.5 ${
                  notificationSettings.transactionAlerts ? 'bg-[#007AFF]' : 'bg-[#3A3A3C]'
                }`}
              >
                <div
                  className={`w-5 h-5 rounded-full bg-white shadow-sm transition-transform ${
                    notificationSettings.transactionAlerts ? 'translate-x-5' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>

            {/* Statement ready */}
            <div className="py-3 flex items-center justify-between">
              <div>
                <span className="text-xs font-bold text-white block">Statement ready</span>
                <span className="text-[11px] text-[#8E8E93]">
                  Monthly PDF e-statement generation alert
                </span>
              </div>
              <button
                onClick={() => toggleSetting('statementReady')}
                className={`w-11 h-6 rounded-full transition-colors relative p-0.5 ${
                  notificationSettings.statementReady ? 'bg-[#007AFF]' : 'bg-[#3A3A3C]'
                }`}
              >
                <div
                  className={`w-5 h-5 rounded-full bg-white shadow-sm transition-transform ${
                    notificationSettings.statementReady ? 'translate-x-5' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>

            {/* Payment due */}
            <div className="py-3 flex items-center justify-between">
              <div>
                <span className="text-xs font-bold text-white block">Payment due</span>
                <span className="text-[11px] text-[#8E8E93]">
                  Reminder 3 days before payment due date (if balance is owed)
                </span>
              </div>
              <button
                onClick={() => toggleSetting('paymentDue')}
                className={`w-11 h-6 rounded-full transition-colors relative p-0.5 ${
                  notificationSettings.paymentDue ? 'bg-[#007AFF]' : 'bg-[#3A3A3C]'
                }`}
              >
                <div
                  className={`w-5 h-5 rounded-full bg-white shadow-sm transition-transform ${
                    notificationSettings.paymentDue ? 'translate-x-5' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>
          </div>
        </div>

        {/* FREQUENCY SELECTOR */}
        <div className="bg-[#1C1C1E] border border-[#2C2C2E] rounded-3xl p-5 shadow-sm">
          <div className="flex items-center gap-2 mb-3">
            <Clock className="w-4 h-4 text-[#007AFF]" />
            <h3 className="text-xs font-bold text-white uppercase tracking-wider">
              Summary Notification Frequency
            </h3>
          </div>

          <div className="space-y-2">
            {[
              { id: 'few_times_week', label: 'A few times a week', desc: 'Real-time value alerts & weekly highlights' },
              { id: 'weekly', label: 'Weekly digest', desc: 'Single digest summarizing your points & savings' },
              { id: 'only_expiring', label: 'Only when something expires', desc: 'Minimal alerts strictly for expiring benefits' },
            ].map(item => {
              const isSelected = notificationSettings.frequency === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleFrequencyChange(item.id as any)}
                  className={`w-full p-3.5 rounded-2xl border text-left flex items-center justify-between transition-all cursor-pointer ${
                    isSelected
                      ? 'border-[#007AFF] bg-[#002D62]/40 ring-1 ring-[#007AFF]/50'
                      : 'border-[#2C2C2E] bg-[#2C2C2E]/40 hover:border-[#3A3A3C]'
                  }`}
                >
                  <div>
                    <span className="text-xs font-bold text-white block">{item.label}</span>
                    <span className="text-[11px] text-[#8E8E93]">{item.desc}</span>
                  </div>
                  <div
                    className={`w-5 h-5 rounded-full flex items-center justify-center border transition-all ${
                      isSelected
                        ? 'bg-[#007AFF] border-[#007AFF] text-white'
                        : 'border-[#3A3A3C]'
                    }`}
                  >
                    {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
