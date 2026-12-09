import React from 'react';

const TABS = [
  { id: 'upi', label: 'UPI' },
  { id: 'store', label: 'Store' },
  { id: 'card', label: 'Card' },
  { id: 'loans', label: 'Loans' },
  { id: 'history', label: 'History' },
];

export default function BottomNav({ activeTab, onChange }) {
  return (
    <nav className="sticky bottom-0 z-30 bg-white border-t border-gray-100 px-2 pt-2 pb-2.5 flex items-center justify-around shadow-[0_-4px_16px_rgba(17,24,39,0.04)]">
      {TABS.map((tab) => {
        const active = activeTab === tab.id;
        const color = active ? '#3B38F5' : '#C1C6D4';

        return (
          <button
            key={tab.id}
            type="button"
            onClick={() => onChange(tab.id)}
            className="relative flex flex-col items-center justify-center w-16 py-0.5 group cursor-pointer"
          >
            {tab.id === 'upi' && (
              <svg viewBox="0 0 28 28" className="w-6 h-6">
                <path
                  d="M11 4 H22 C23 4 24 5 24 6 V11 C24 12 23 13 22 13 H11 C7.5 13 5 11 5 8.5 C5 6 7.5 4 11 4 Z"
                  fill={color}
                />
                <path
                  d="M6 15 H17 C20.5 15 23 17 23 19.5 C23 22 20.5 24 17 24 H6 C5 24 4 23 4 22 V17 C4 16 5 15 6 15 Z"
                  fill={color}
                />
                <rect
                  x="10.5"
                  y="9.5"
                  width="7"
                  height="9"
                  rx="1.5"
                  transform="rotate(42 14 14)"
                  fill="#FFFFFF"
                />
              </svg>
            )}

            {tab.id === 'store' && (
              <div className="h-6 flex items-center justify-center relative">
                <span
                  className="text-[15px] font-black tracking-tighter leading-none"
                  style={{ color }}
                >
                  split
                </span>
                <span className="absolute inset-x-0 top-1/2 h-[1.5px] bg-white -rotate-12 pointer-events-none" />
              </div>
            )}

            {tab.id === 'card' && (
              <svg viewBox="0 0 28 24" className="w-6 h-6">
                <rect x="2" y="4" width="24" height="16" rx="3.5" fill={color} />
                <rect x="2" y="8" width="24" height="3" fill="#FFFFFF" opacity="0.85" />
                <rect x="5.5" y="14" width="5" height="2.2" rx="1" fill="#FFFFFF" />
              </svg>
            )}

            {tab.id === 'loans' && (
              <svg viewBox="0 0 28 24" className="w-6 h-6">
                <path
                  d="M3 6 C7 4.5 11 7.5 14 6 C17 4.5 21 7.5 25 6 V18 C21 19.5 17 16.5 14 18 C11 19.5 7 16.5 3 18 Z"
                  fill={color}
                />
                <text
                  x="14"
                  y="14.5"
                  textAnchor="middle"
                  fill="#FFFFFF"
                  fontSize="8.5"
                  fontWeight="900"
                >
                  101
                </text>
              </svg>
            )}

            {tab.id === 'history' && (
              <svg viewBox="0 0 24 24" className="w-6 h-6">
                <rect x="5" y="3" width="14" height="18" rx="3" fill={color} />
                <rect x="8" y="7.5" width="8" height="2" rx="1" fill="#FFFFFF" />
                <rect x="8" y="11.5" width="6" height="2" rx="1" fill="#FFFFFF" />
                <rect x="8" y="15.5" width="4.5" height="2" rx="1" fill="#FFFFFF" />
              </svg>
            )}

            <span
              className={`text-[10.5px] mt-0.5 font-bold tracking-tight ${
                active ? 'text-gray-900' : 'text-[#9CA3AF]'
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
