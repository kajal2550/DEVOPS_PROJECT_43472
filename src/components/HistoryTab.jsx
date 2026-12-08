import React, { useState } from 'react';
import {
  User,
  Download,
  Search,
  SlidersHorizontal,
  Gift,
  ChevronRight,
  ArrowUpRight,
  ArrowLeftRight,
  UtensilsCrossed,
  Apple,
  Banknote,
  X,
} from 'lucide-react';
import { formatINR, formatDateTime } from '../api';

const EXACT_DEC_HISTORY = [
  {
    id: 'dec-1',
    letter: 'J',
    avatarBg: 'bg-[#DCEBFB] text-[#1E40AF]',
    title: 'Jagtar Singh',
    dateLabel: '8th Dec • 1:44 PM',
    category: 'Transfers',
    amount: 15,
    rewardLabel: '0.4%',
    upi_id: 'jagtar.singh@oksbi',
    utr: '634219804411',
  },
  {
    id: 'dec-2',
    letter: 'A',
    avatarBg: 'bg-[#D6F5E3] text-[#166534]',
    title: 'Amrik Singh',
    dateLabel: '7th Dec • 4:35 PM',
    category: 'Transfers',
    amount: 15,
    rewardLabel: '0.14%',
    upi_id: 'amrik.singh@oksbi',
    utr: '634188201934',
  },
  {
    id: 'dec-3',
    letter: 'S',
    avatarBg: 'bg-[#FBE4D2] text-[#9A3412]',
    title: 'Sudesh Refreshment',
    dateLabel: '7th Dec • 12:56 PM',
    category: 'Food & Dining',
    amount: 40,
    rewardLabel: '1.2%',
    upi_id: 'sudesh.refreshment@okaxis',
    utr: '634172004812',
  },
  {
    id: 'dec-4',
    letter: 'S',
    avatarBg: 'bg-[#FBE4D2] text-[#9A3412]',
    title: 'Satnam Rai So Mohinder Pal',
    dateLabel: '7th Dec • 8:42 AM',
    category: 'Transfers',
    amount: 15,
    rewardLabel: '1%',
    upi_id: 'satnam.rai@oksbi',
    utr: '634150112904',
  },
  {
    id: 'dec-5',
    letter: 'D',
    avatarBg: 'bg-[#E6E4FA] text-[#3730A3]',
    title: 'Dinesh Kumar Pasman',
    dateLabel: '4th Dec • 2:43 PM',
    category: 'Transfers',
    amount: 20,
    rewardLabel: '0.25%',
    upi_id: 'dinesh.pasman@oksbi',
    utr: '633890124410',
  },
  {
    id: 'dec-6',
    letter: 'G',
    avatarBg: 'bg-[#FADDDD] text-[#991B1B]',
    title: 'Gajendra',
    dateLabel: '4th Dec • 2:32 PM',
    category: 'Food & Dining',
    amount: 20,
    rewardLabel: '0.95%',
    upi_id: 'gajendra.foods@ybl',
    utr: '633889001122',
  },
  {
    id: 'dec-7',
    letter: 'G',
    avatarBg: 'bg-[#FADDDD] text-[#991B1B]',
    title: 'Gajendra',
    dateLabel: '4th Dec • 2:28 PM',
    category: 'Food & Dining',
    amount: 20,
    rewardLabel: '1.5%',
    upi_id: 'gajendra.foods@ybl',
    utr: '633887440019',
  },
  {
    id: 'dec-8',
    letter: 'S',
    avatarBg: 'bg-[#FBE4D2] text-[#9A3412]',
    title: 'S Sudhir Sweets',
    dateLabel: '3rd Dec • 4:54 PM',
    category: 'Grocery & Essential',
    amount: 160,
    rewardLabel: '₹3',
    upi_id: 'sudhirsweets@icici',
    utr: '633745118820',
  },
  {
    id: 'dec-9',
    letter: 'A',
    avatarBg: 'bg-[#D6F5E3] text-[#166534]',
    title: 'Adarsh Gupta',
    dateLabel: '3rd Dec • 4:35 PM',
    category: 'Transfers',
    amount: 20,
    rewardLabel: '0.15%',
    upi_id: 'adarsh.gupta@oksbi',
    utr: '633741220091',
  },
  {
    id: 'dec-10',
    letter: 'M',
    avatarBg: 'bg-[#F8ECCB] text-[#92400E]',
    title: 'Monika Rani',
    dateLabel: '1st Dec • 4:32 PM',
    category: 'Transfers',
    amount: 15,
    rewardLabel: '0.5%',
    upi_id: 'monika.rani@oksbi',
    utr: '633521009944',
  },
];

function CategoryIcon({ category }) {
  if (category === 'Food & Dining') return <UtensilsCrossed className="w-3 h-3 text-gray-500" />;
  if (category === 'Grocery & Essential') return <Apple className="w-3 h-3 text-gray-500" />;
  return <ArrowLeftRight className="w-3 h-3 text-gray-500" />;
}

export default function HistoryTab({ transactions = [], onOpenProfile, onOpenRewards }) {
  const [query, setQuery] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [selectedTx, setSelectedTx] = useState(null);

  // Merge any newly created live SQLite transactions (excluding initial seed if needed, or show above)
  const liveEntries = transactions
    .filter((t) => t.type !== 'cashback' && t.id > 5)
    .map((t) => ({
      id: `live-${t.id}`,
      letter: (t.title || 'U')[0].toUpperCase(),
      avatarBg: 'bg-[#E6E4FA] text-[#3730A3]',
      title: t.title,
      dateLabel: formatDateTime(t.created_at),
      category: t.type === 'bill' ? 'Bills & Recharge' : 'Transfers',
      amount: t.amount,
      rewardLabel: t.cashback_earned > 0 ? `₹${t.cashback_earned}` : '0.5%',
      upi_id: t.upi_id,
      utr: t.utr,
    }));

  const allItems = [...liveEntries, ...EXACT_DEC_HISTORY];

  const visible = allItems.filter((item) => {
    const matchCat = categoryFilter === 'All' || item.category === categoryFilter;
    const q = query.trim().toLowerCase();
    const matchQ =
      !q ||
      item.title.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q) ||
      (item.upi_id || '').toLowerCase().includes(q);
    return matchCat && matchQ;
  });

  const totalSpent = 355 + liveEntries.reduce((sum, i) => sum + Number(i.amount || 0), 0);

  return (
    <div className="min-h-full bg-[#F5F6FB] pb-8">
      {/* Top Sticky White Header */}
      <div className="bg-white px-4 pt-3 pb-3 border-b border-gray-100 space-y-3">
        <header className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onOpenProfile}
              aria-label="Open Profile"
              className="w-9 h-9 rounded-xl border border-gray-200 bg-gray-50 flex items-center justify-center text-gray-800 cursor-pointer"
            >
              <User className="w-4 h-4 fill-gray-800" />
            </button>
            <h1 className="text-[19px] font-extrabold tracking-tight text-gray-950">
              Payment history
            </h1>
          </div>

          <button
            type="button"
            aria-label="Download Statement"
            onClick={() => window.print?.()}
            className="w-9 h-9 rounded-xl border border-gray-200 bg-white flex items-center justify-center text-gray-700 hover:bg-gray-50 cursor-pointer"
          >
            <Download className="w-4 h-4" />
          </button>
        </header>

        {/* Search + Filter */}
        <div className="flex items-center gap-2">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search your payments"
              className="w-full h-11 pl-10 pr-3 rounded-xl border border-gray-200 bg-white text-[13px] font-medium text-gray-800 placeholder:text-gray-400 focus:border-[#4338CA] focus:outline-none"
            />
          </div>
          <button
            type="button"
            onClick={() => setShowFilters((s) => !s)}
            aria-label="Filter payments"
            className={`w-11 h-11 rounded-xl border flex items-center justify-center cursor-pointer ${
              showFilters ? 'bg-[#4338CA] text-white border-[#4338CA]' : 'bg-white text-gray-700 border-gray-200'
            }`}
          >
            <SlidersHorizontal className="w-4 h-4" />
          </button>
        </div>

        {showFilters && (
          <div className="flex gap-1.5 overflow-x-auto no-scrollbar pt-0.5">
            {['All', 'Transfers', 'Food & Dining', 'Grocery & Essential'].map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategoryFilter(cat)}
                className={`px-3 py-1 rounded-full text-xs font-bold whitespace-nowrap cursor-pointer ${
                  categoryFilter === cat
                    ? 'bg-[#4338CA] text-white'
                    : 'bg-gray-100 text-gray-600'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        )}

        {/* Rewards History Link */}
        <button
          type="button"
          onClick={onOpenRewards}
          className="w-full pt-1 flex items-center justify-between text-left cursor-pointer group"
        >
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#4B3DE3] text-white flex items-center justify-center shadow-xs">
              <Gift className="w-4 h-4" />
            </div>
            <span className="text-[14px] font-bold text-gray-900">Rewards history</span>
          </div>
          <ChevronRight className="w-4 h-4 text-gray-400 group-hover:translate-x-0.5 transition-transform" />
        </button>
      </div>

      {/* Month Summary Header */}
      <div className="px-4 pt-4 pb-2 flex items-center justify-between">
        <div>
          <h2 className="text-[16px] font-extrabold text-gray-900">December &apos;26</h2>
          <p className="text-[12px] text-gray-500 mt-0.5">
            You have spent <span className="font-extrabold text-[#4B3DE3]">{formatINR(totalSpent)}</span> in this month
          </p>
        </div>
        <div className="w-7 h-7 rounded-md bg-gray-900 text-white flex items-center justify-center">
          <ArrowUpRight className="w-4 h-4" />
        </div>
      </div>

      {/* Transaction Rows */}
      <div className="px-4 divide-y divide-gray-200/60">
        {visible.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setSelectedTx(item)}
            className="w-full py-3.5 flex items-start justify-between gap-2 text-left hover:bg-white/60 rounded-xl px-1 transition cursor-pointer"
          >
            <div className="flex items-start gap-3 min-w-0">
              <div
                className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold text-sm shrink-0 ${item.avatarBg}`}
              >
                {item.letter}
              </div>

              <div className="min-w-0">
                <div className="text-[14px] font-bold text-gray-900 leading-snug">
                  {item.title}
                </div>
                <div className="text-[11px] text-gray-500 mt-0.5">{item.dateLabel}</div>
                <div className="mt-1.5 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white border border-gray-200/80 text-[11px] font-semibold text-gray-700 shadow-2xs">
                  <CategoryIcon category={item.category} />
                  <span>{item.category}</span>
                </div>
              </div>
            </div>

            <div className="text-right shrink-0">
              <div className="text-[14.5px] font-extrabold text-gray-950">
                {formatINR(item.amount)}
              </div>
              <div className="mt-0.5 flex items-center justify-end gap-1 text-[11px] text-gray-500">
                <span>From</span>
                {/* SBI-style blue circle icon */}
                <span className="w-3.5 h-3.5 rounded-full bg-[#00A8E8] inline-flex items-center justify-center">
                  <span className="w-1.5 h-1.5 rounded-full bg-white" />
                </span>
              </div>
              <div className="mt-1 flex items-center justify-end gap-1 text-[11px] font-extrabold text-emerald-600">
                <Banknote className="w-3.5 h-3.5" />
                <span>{item.rewardLabel}</span>
              </div>
            </div>
          </button>
        ))}
      </div>

      {/* Receipt Modal */}
      {selectedTx && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-end sm:items-center justify-center animate-fade-in">
          <div className="w-full max-w-[430px] bg-white rounded-t-[28px] sm:rounded-[28px] p-5 space-y-4 animate-slide-up">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-extrabold text-gray-900">Payment Receipt</h3>
              <button
                type="button"
                onClick={() => setSelectedTx(null)}
                className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="text-center py-1">
              <div className="text-3xl font-extrabold text-gray-900">{formatINR(selectedTx.amount)}</div>
              <div className="text-xs font-bold text-emerald-600 mt-1">Paid • Cashback {selectedTx.rewardLabel}</div>
            </div>
            <div className="rounded-2xl bg-[#F5F6FB] p-4 space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-gray-500">Paid to</span>
                <span className="font-bold text-gray-900">{selectedTx.title}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">UPI ID</span>
                <span className="font-mono font-semibold text-gray-800">{selectedTx.upi_id}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">UTR / Reference</span>
                <span className="font-mono font-bold text-gray-900">{selectedTx.utr}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Date &amp; Time</span>
                <span className="font-semibold text-gray-800">{selectedTx.dateLabel}</span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setSelectedTx(null)}
              className="w-full h-11 rounded-2xl bg-[#4338CA] text-white text-sm font-bold cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
