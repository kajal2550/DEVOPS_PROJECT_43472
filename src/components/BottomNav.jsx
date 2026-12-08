import React from 'react';
import { CreditCard, Banknote, ReceiptText, ShoppingBag, ArrowLeftRight } from 'lucide-react';

const TABS = [
  { id: 'upi', label: 'UPI', icon: ArrowLeftRight },
  { id: 'store', label: 'Store', icon: ShoppingBag },
  { id: 'card', label: 'Card', icon: CreditCard },
  { id: 'loans', label: 'Loans', icon: Banknote },
  { id: 'history', label: 'History', icon: ReceiptText },
];

export default function BottomNav({ activeTab, onChange }) {
  return (
    <nav className="sticky bottom-0 z-30 bg-white border-t border-gray-100 px-2 pt-1.5 pb-2.5 flex items-center justify-around shadow-[0_-4px_16px_rgba(17,24,39,0.04)]">
      {TABS.map((tab) => {
        const Icon = tab.icon;
        const active = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            type="button"
            onClick={() => onChange(tab.id)}
            className="relative flex flex-col items-center justify-center w-16 py-1 group cursor-pointer"
          >
            {tab.id === 'upi' ? (
              <div
                className={`w-7 h-7 rounded-lg flex items-center justify-center transition ${
                  active ? 'bg-[#3B38F5] text-white shadow-xs' : 'bg-gray-100 text-gray-400'
                }`}
              >
                <Icon className="w-4 h-4 -rotate-12" strokeWidth={2.5} />
              </div>
            ) : tab.id === 'store' ? (
              <div className="h-7 flex items-center justify-center">
                <span
                  className={`text-[13px] font-black tracking-tighter leading-none ${
                    active ? 'text-[#3B38F5]' : 'text-gray-400'
                  }`}
                >
                  split
                </span>
              </div>
            ) : (
              <div
                className={`h-7 flex items-center justify-center transition ${
                  active ? 'text-[#3B38F5]' : 'text-gray-400 group-hover:text-gray-600'
                }`}
              >
                <Icon className="w-5 h-5" strokeWidth={active ? 2.4 : 2} />
              </div>
            )}
            <span
              className={`text-[10.5px] mt-0.5 font-bold tracking-tight ${
                active ? 'text-gray-900' : 'text-gray-400'
              }`}
            >
              {tab.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
}
