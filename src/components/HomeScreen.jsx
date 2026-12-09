import React, { useState } from 'react';
import {
  Bell,
  User,
  Gift,
  Zap,
  Info,
  Landmark,
  UserCheck,
  Search,
  Smartphone,
  CalendarCheck,
  BookOpen,
  Plane,
  ArrowRight,
  Laptop,
  Shirt,
  Headphones,
  MessageCircle,
  CreditCard,
  PieChart,
  Star,
  PiggyBank,
} from 'lucide-react';
import { HOTTEST_DEALS } from '../data/storeProducts';
import ProductVisual from './ProductVisual';
import { formatINR } from '../api';

export default function HomeScreen({
  unreadCount,
  showStickySearch = false,
  onOpenProfile,
  onOpenWinIphone,
  onOpenRewards,
  onOpenNotifications,
  onOpenFreeGift,
  onTapToScan,
  onPayAnyone,
  onCheckBalance,
  onPayMobile,
  onOpenBills,
  onOpenRentTuition,
  onOpenFlights,
  onOpenFd,
  onOpenStoreCategory,
  onSearchStore,
  onSelectProduct,
}) {
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    onSearchStore(searchQuery);
  };

  return (
    <div className="min-h-full bg-[#F5F6FB] pb-6 relative">
      {/* Sticky Search Header when scrolled (Matches Screenshots 3-6) */}
      {showStickySearch && (
        <div className="sticky top-0 z-20 bg-gradient-to-b from-[#F4D9FF]/95 to-white/95 backdrop-blur-md px-3.5 py-2.5 border-b border-purple-100 animate-fade-in">
          <form onSubmit={handleSearchSubmit} className="relative">
            <Search className="w-4 h-4 text-gray-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search anything, pay in parts"
              className="w-full h-10 pl-10 pr-3 rounded-2xl bg-white/90 border border-purple-100 text-[12.5px] font-medium text-gray-800 placeholder:text-gray-400 focus:outline-none shadow-xs"
            />
          </form>
        </div>
      )}

      {/* Top Lavender-to-Pink Sky Gradient Section */}
      <div className="bg-gradient-to-b from-[#8A98FF] via-[#B4B9FF] to-[#F3D7F9] px-3.5 pt-2.5 pb-14">
        {/* Top Bar */}
        <header className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onOpenProfile}
              aria-label="Open Profile and My QR"
              className="relative w-10 h-10 rounded-xl bg-white/30 backdrop-blur-md border border-white/40 flex items-center justify-center text-white hover:bg-white/40 active:scale-95 transition cursor-pointer"
            >
              <User className="w-5 h-5 fill-white/80" />
              <span className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-[#FF3B30] ring-2 ring-[#9AA5FF]" />
            </button>

            <button
              type="button"
              onClick={onOpenWinIphone}
              className="h-10 px-3.5 rounded-xl bg-gradient-to-b from-[#C7FF70] to-[#98F13C] border border-[#72C91E] shadow-[0_3px_0_#59A811] active:translate-y-[1px] active:shadow-[0_1px_0_#59A811] transition text-[13px] font-extrabold text-gray-950 tracking-tight cursor-pointer"
            >
              Win iPhone 17
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onOpenRewards}
              className="relative w-10 h-10 rounded-xl bg-white/30 backdrop-blur-md border border-white/40 flex items-center justify-center text-white hover:bg-white/40 active:scale-95 transition cursor-pointer"
            >
              <Gift className="w-5 h-5" />
              <span className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 px-1.5 py-[1px] rounded-full bg-gradient-to-r from-fuchsia-500 to-indigo-500 text-[8.5px] font-extrabold text-white shadow-xs whitespace-nowrap">
                Rewards
              </span>
            </button>

            <button
              type="button"
              onClick={onOpenNotifications}
              aria-label="Notifications"
              className="relative w-10 h-10 rounded-xl bg-white/30 backdrop-blur-md border border-white/40 flex items-center justify-center text-white hover:bg-white/40 active:scale-95 transition cursor-pointer"
            >
              <Bell className="w-5 h-5 fill-white" />
              <span className="absolute -top-1.5 -right-1.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[#FF3B30] text-[10px] font-extrabold text-white flex items-center justify-center shadow-xs">
                {unreadCount > 0 ? unreadCount : 4}
              </span>
            </button>
          </div>
        </header>

        {/* FREE GIFT TO FRIENDS Banner */}
        <div className="mt-4 flex items-center justify-between gap-2 px-0.5">
          <button type="button" onClick={onOpenFreeGift} className="text-left group cursor-pointer">
            <div className="text-[17.5px] font-black uppercase tracking-tight drop-shadow-[0_1px_1px_rgba(30,27,75,0.22)] leading-tight">
              <span className="text-[#B4FA5C]">FREE GIFT</span>{' '}
              <span className="text-white">TO FRIENDS</span>
            </div>
            <div className="flex items-center gap-1.5 mt-0.5">
              <span className="text-[14px] font-black uppercase tracking-tight text-[#1E1450]">
                SEND THEM NOW
              </span>
              <span className="inline-flex items-center justify-center px-2.5 py-0.5 rounded-full bg-[#A8FA4E] text-[#1E1450] group-hover:translate-x-0.5 transition-transform shadow-xs">
                <ArrowRight className="w-3.5 h-3.5 stroke-[2.8]" />
              </span>
            </div>
          </button>

          <button
            type="button"
            onClick={onOpenFreeGift}
            className="shrink-0 -rotate-3 hover:rotate-0 transition-transform cursor-pointer"
          >
            <div className="relative bg-gradient-to-br from-[#3FE378] to-[#1BB954] border-2 border-[#7FFFA9] rounded-xl px-3 py-1.5 text-white shadow-md flex items-center gap-1.5">
              <div className="text-[8px] font-black tracking-widest uppercase [writing-mode:vertical-rl] rotate-180 opacity-85 border-l border-white/40 pl-1">
                super
              </div>
              <div className="text-left">
                <div className="text-[8px] font-extrabold uppercase tracking-wider text-emerald-950/80 bg-[#BFFF73] px-1 rounded">
                  FREE CASH
                </div>
                <div className="text-[20px] font-black leading-none mt-0.5 drop-shadow-xs">
                  ₹21
                </div>
              </div>
            </div>
          </button>
        </div>
      </div>

      {/* Overlapping Hero Scan & Pay Card */}
      <div className="px-3.5 -mt-11 space-y-4">
        <section className="relative overflow-hidden rounded-[24px] bg-[#1300CE] px-4 pt-5 pb-4 text-white shadow-[0_14px_30px_-8px_rgba(19,0,206,0.45)]">
          <button
            type="button"
            onClick={onTapToScan}
            className="w-full flex flex-col items-center justify-center group cursor-pointer"
          >
            <div className="relative w-[132px] h-[132px] flex items-center justify-center">
              {/* 4 Neon Lime-Green Corner Brackets */}
              <span className="absolute top-0 left-0 w-7 h-7 border-t-[4px] border-l-[4px] border-[#AEFA5A] rounded-tl-[16px] group-hover:scale-105 transition-transform" />
              <span className="absolute top-0 right-0 w-7 h-7 border-t-[4px] border-r-[4px] border-[#AEFA5A] rounded-tr-[16px] group-hover:scale-105 transition-transform" />
              <span className="absolute bottom-0 left-0 w-7 h-7 border-b-[4px] border-l-[4px] border-[#AEFA5A] rounded-bl-[16px] group-hover:scale-105 transition-transform" />
              <span className="absolute bottom-0 right-0 w-7 h-7 border-b-[4px] border-r-[4px] border-[#AEFA5A] rounded-br-[16px] group-hover:scale-105 transition-transform" />

              {/* Softer Blue Inner QR Box */}
              <div className="w-[116px] h-[116px] rounded-[16px] bg-[#16239E] p-3 grid grid-cols-2 gap-2.5 shadow-inner">
                <div className="rounded-[9px] border-[5px] border-[#1300CE] p-2 flex items-center justify-center">
                  <div className="w-full h-full rounded-[5px] bg-[#1300CE]" />
                </div>
                <div className="rounded-[9px] border-[5px] border-[#1300CE] p-2 flex items-center justify-center">
                  <div className="w-full h-full rounded-[5px] bg-[#1300CE]" />
                </div>
                <div className="rounded-[9px] border-[5px] border-[#1300CE] p-2 flex items-center justify-center">
                  <div className="w-full h-full rounded-[5px] bg-[#1300CE]" />
                </div>
                <div className="grid grid-cols-3 gap-1 p-0.5">
                  <div className="rounded-[2px] bg-[#1300CE]" />
                  <div className="rounded-[2px] bg-[#1300CE] col-span-2" />
                  <div className="rounded-[2px] bg-[#1300CE] col-span-2" />
                  <div className="rounded-[2px] bg-transparent" />
                  <div className="rounded-[2px] bg-[#1300CE]" />
                  <div className="rounded-[2px] bg-transparent" />
                  <div className="rounded-[2px] bg-[#1300CE]" />
                </div>
              </div>

              <span className="absolute inset-0 flex items-center justify-center">
                <span className="text-[11px] font-bold tracking-wider [word-spacing:3px] text-white drop-shadow-[0_1px_3px_rgba(0,0,0,0.4)]">
                  Tap to scan
                </span>
              </span>
            </div>
          </button>

          <div className="mt-3.5 flex items-center justify-center gap-1.5 text-[12.5px] font-bold text-white">
            <Zap className="w-3.5 h-3.5 text-[#58F250] fill-[#58F250]" />
            <span>Get up to 5% cashback!</span>
            <Info className="w-3.5 h-3.5 text-white/80" />
          </div>

          <div className="mt-3.5 grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={onPayAnyone}
              className="h-11 rounded-xl bg-[#6D67FA]/90 hover:bg-[#6D67FA] active:scale-[0.98] border border-white/25 flex items-center justify-center gap-2 text-[13px] font-bold text-white transition cursor-pointer"
            >
              <UserCheck className="w-4 h-4 text-white" />
              <span>Pay anyone</span>
            </button>
            <button
              type="button"
              onClick={onCheckBalance}
              className="h-11 rounded-xl bg-[#6D67FA]/90 hover:bg-[#6D67FA] active:scale-[0.98] border border-white/25 flex items-center justify-center gap-2 text-[13px] font-bold text-white transition cursor-pointer"
            >
              <Landmark className="w-4 h-4 text-white" />
              <span>Check balance</span>
            </button>
          </div>
        </section>

        {/* Horizontal Quick Action Cards */}
        <section className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
          <button
            type="button"
            onClick={onPayMobile}
            className="min-w-[106px] flex-1 rounded-2xl bg-white p-2.5 text-left border border-gray-100 shadow-[0_3px_12px_rgba(17,24,39,0.04)] hover:shadow-md transition flex flex-col justify-between min-h-[92px] cursor-pointer"
          >
            <div className="flex items-start justify-between gap-1">
              <div className="w-7 h-7 rounded-lg bg-fuchsia-100 text-fuchsia-600 flex items-center justify-center shrink-0">
                <Smartphone className="w-4 h-4" />
              </div>
              <span className="px-1.5 py-0.5 rounded-md bg-fuchsia-50 text-fuchsia-600 text-[9px] font-extrabold whitespace-nowrap">
                Cashback
              </span>
            </div>
            <div className="text-[11.5px] font-extrabold text-gray-900 leading-tight mt-2.5">
              Pay to Mobile Number
            </div>
          </button>

          <button
            type="button"
            onClick={onOpenBills}
            className="min-w-[116px] flex-1 rounded-2xl bg-white p-2.5 text-left border border-gray-100 shadow-[0_3px_12px_rgba(17,24,39,0.04)] hover:shadow-md transition flex flex-col justify-between min-h-[96px] cursor-pointer"
          >
            <div className="flex items-start justify-between gap-1">
              <div className="w-7 h-7 rounded-lg bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0">
                <CalendarCheck className="w-4 h-4" />
              </div>
              <span className="px-1.5 py-0.5 rounded-md bg-sky-50 text-sky-600 text-[9px] font-extrabold whitespace-nowrap">
                Zero fee
              </span>
            </div>
            <div className="text-[11.5px] font-extrabold text-gray-900 leading-tight mt-2.5">
              Recharges &amp; Bills
            </div>
          </button>

          <button
            type="button"
            onClick={onOpenRentTuition}
            className="min-w-[122px] flex-1 rounded-2xl bg-white p-2.5 text-left border border-gray-100 shadow-[0_3px_12px_rgba(17,24,39,0.04)] hover:shadow-md transition flex flex-col justify-between min-h-[96px] cursor-pointer"
          >
            <div className="flex items-start justify-between gap-1">
              <div className="w-7 h-7 rounded-lg bg-orange-100 text-orange-500 flex items-center justify-center shrink-0">
                <BookOpen className="w-4 h-4" />
              </div>
              <span className="px-1.5 py-0.5 rounded-md bg-indigo-50 text-indigo-600 text-[9px] font-extrabold whitespace-nowrap">
                Fee 0.99%*
              </span>
            </div>
            <div className="text-[11.5px] font-extrabold text-gray-900 leading-tight mt-2.5">
              Rent/Tuition via Credit Card
            </div>
          </button>

          <button
            type="button"
            onClick={onOpenFlights}
            className="min-w-[116px] rounded-2xl bg-white p-2.5 text-left border border-gray-100 shadow-[0_3px_12px_rgba(17,24,39,0.04)] hover:shadow-md transition flex flex-col justify-between min-h-[96px] cursor-pointer"
          >
            <div className="flex items-start justify-between gap-1">
              <div className="w-7 h-7 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center shrink-0">
                <Plane className="w-4 h-4" />
              </div>
              <span className="px-1.5 py-0.5 rounded-md bg-pink-50 text-pink-600 text-[9px] font-extrabold whitespace-nowrap">
                Flat 5% Off
              </span>
            </div>
            <div className="text-[11.5px] font-extrabold text-gray-900 leading-tight mt-2.5">
              Book Flights superUPI
            </div>
          </button>
        </section>

        {/* SECTION 2: SALE IS LIVE NOW — Splitstore (Image 1) */}
        <section className="relative rounded-[24px] bg-gradient-to-b from-[#EAE7FF] via-[#F2F0FF] to-[#F7F3FF] px-3.5 pt-4 pb-5 border border-indigo-100/80">
          <h2 className="text-[24px] font-black tracking-tighter uppercase text-[#4B3DE3] leading-none">
            SALE IS LIVE NOW
          </h2>

          <form onSubmit={handleSearchSubmit} className="mt-3 relative">
            <Search className="w-4 h-4 text-gray-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search products & brands on Splitstore"
              className="w-full h-11 pl-10 pr-3 rounded-2xl bg-white border-[1.5px] border-[#5CE08B] text-[12.5px] font-medium text-gray-800 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#5CE08B]/40"
            />
          </form>

          <div className="mt-3.5 grid grid-cols-3 gap-2.5">
            {/* Hanging Tag Card */}
            <button
              type="button"
              onClick={() => onOpenStoreCategory('All')}
              className="row-span-2 relative flex flex-col items-center justify-center pt-3 cursor-pointer group"
            >
              <div className="w-5 h-5 rounded-full border-[3px] border-gray-300 bg-white -mb-2.5 z-10 shadow-xs" />
              <div className="w-full flex-1 rounded-2xl bg-gradient-to-b from-[#FFAA8A] via-[#FF7C5C] to-[#FF5D47] p-2.5 pt-5 text-white shadow-md group-hover:-rotate-1 transition-transform flex flex-col items-center justify-between text-center">
                <div className="w-2.5 h-2.5 rounded-full bg-white/80 mb-1" />
                <div>
                  <div className="text-[10px] font-extrabold opacity-95">splitStore</div>
                  <div className="text-[13px] font-black uppercase leading-[1.05] mt-1 tracking-tight drop-shadow-xs">
                    SUPER SHOPPING DAYS
                  </div>
                </div>
                <span className="mt-2 px-3 py-1 rounded-full bg-[#7C3AED] text-white text-[9.5px] font-extrabold shadow-xs">
                  Shop now
                </span>
              </div>
            </button>

            <button
              type="button"
              onClick={() => onOpenStoreCategory('Appliances')}
              className="rounded-2xl bg-white p-2 text-center border border-gray-100 shadow-xs hover:shadow-md transition flex flex-col justify-between cursor-pointer"
            >
              <div>
                <div className="text-[9px] font-extrabold text-[#4B3DE3]">5% cashback</div>
                <div className="text-[11.5px] font-extrabold text-gray-900 mt-0.5">Appliances</div>
              </div>
              <div className="mt-2 h-11 rounded-xl bg-slate-100 flex items-center justify-center">
                <div className="w-8 h-9 rounded-md bg-white border border-slate-200 flex items-center justify-center shadow-2xs">
                  <div className="w-5 h-5 rounded-full border-2 border-indigo-400 bg-indigo-50" />
                </div>
              </div>
            </button>

            <button
              type="button"
              onClick={() => onOpenStoreCategory('Mobiles')}
              className="rounded-2xl bg-white p-2 text-center border border-gray-100 shadow-xs hover:shadow-md transition flex flex-col justify-between cursor-pointer"
            >
              <div>
                <div className="text-[9px] font-extrabold text-[#4B3DE3]">₹3000 cashback</div>
                <div className="text-[11.5px] font-extrabold text-gray-900 mt-0.5">Mobiles</div>
              </div>
              <div className="mt-2 h-11 rounded-xl bg-indigo-50 flex items-center justify-center gap-1">
                <div className="w-5 h-8 rounded bg-gradient-to-b from-indigo-400 to-purple-500 border border-white shadow-xs" />
                <div className="w-5 h-8 rounded bg-slate-700 border border-white shadow-xs" />
              </div>
            </button>

            <button
              type="button"
              onClick={() => onOpenStoreCategory('Fashion')}
              className="rounded-2xl bg-white p-2 text-center border border-gray-100 shadow-xs hover:shadow-md transition flex flex-col justify-between cursor-pointer"
            >
              <div>
                <div className="text-[9px] font-extrabold text-[#4B3DE3]">10% cashback</div>
                <div className="text-[11.5px] font-extrabold text-gray-900 mt-0.5">Fashion</div>
              </div>
              <div className="mt-2 h-10 rounded-xl bg-pink-50 text-pink-500 flex items-center justify-center">
                <Shirt className="w-5 h-5" />
              </div>
            </button>

            <button
              type="button"
              onClick={() => onOpenStoreCategory('Electronics')}
              className="rounded-2xl bg-white p-2 text-center border border-gray-100 shadow-xs hover:shadow-md transition flex flex-col justify-between cursor-pointer"
            >
              <div>
                <div className="text-[9px] font-extrabold text-[#4B3DE3]">₹149/m</div>
                <div className="text-[11.5px] font-extrabold text-gray-900 mt-0.5">Electronics</div>
              </div>
              <div className="mt-2 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center gap-1">
                <Laptop className="w-4 h-4" />
                <Headphones className="w-4 h-4" />
              </div>
            </button>
          </div>

          {/* Pay in 3 | Pay in 6 | EMI Options row */}
          <div className="mt-3.5 pt-2 flex items-center justify-around text-[11px] font-bold text-gray-700 border-t border-purple-200/50">
            <span className="flex items-center gap-1">
              <PieChart className="w-3.5 h-3.5 text-purple-600" />
              Pay in 3
            </span>
            <span className="text-purple-200">|</span>
            <span className="flex items-center gap-1">
              <PieChart className="w-3.5 h-3.5 text-fuchsia-600" />
              Pay in 6
            </span>
            <span className="text-purple-200">|</span>
            <span className="flex items-center gap-1">
              <CreditCard className="w-3.5 h-3.5 text-indigo-700" />
              EMI Options
            </span>
          </div>

          {/* NO COST PAYMENT PLANS badge */}
          <div className="absolute -bottom-2.5 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full bg-gradient-to-r from-fuchsia-500 to-purple-600 text-[9px] font-extrabold tracking-wider text-white whitespace-nowrap shadow-xs">
            NO COST PAYMENT PLANS
          </div>
        </section>

        {/* SECTION 3: 🔥 Hottest deals for you (3-Column Product Grid from Images 1-4) */}
        <section className="pt-2">
          <h2 className="text-[15px] font-extrabold text-gray-900 mb-2.5 flex items-center gap-1.5">
            <span>🔥</span>
            <span>Hottest deals for you</span>
          </h2>

          <div className="grid grid-cols-3 gap-2">
            {HOTTEST_DEALS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectProduct(item)}
                className="rounded-2xl bg-white border border-gray-100 p-2 text-left shadow-[0_2px_8px_rgba(17,24,39,0.04)] hover:border-indigo-200 hover:shadow-md transition flex flex-col justify-between cursor-pointer"
              >
                <div>
                  {/* Product Image Container */}
                  <div className="relative h-20 rounded-xl bg-[#F8F9FC] flex items-center justify-center overflow-hidden">
                    <ProductVisual type={item.visual} />
                    {item.buyAt99 && (
                      <span className="absolute bottom-1 right-1 px-1.5 py-0.5 rounded-md bg-[#8CF238] text-[8px] font-black leading-tight text-gray-950 text-center shadow-xs">
                        BUY AT
                        <br />
                        ₹99
                      </span>
                    )}
                  </div>

                  {/* Rating */}
                  <div className="mt-1.5 flex items-center gap-1 text-[9.5px] font-bold text-gray-500">
                    <Star className="w-2.5 h-2.5 text-emerald-500 fill-emerald-500" />
                    <span className="text-gray-800">{item.rating}</span>
                    <span className="text-gray-300">|</span>
                    <span>{item.reviews}</span>
                  </div>

                  {/* Monthly EMI */}
                  <div className="text-[11.5px] font-extrabold text-gray-900 mt-0.5">
                    {item.emi}
                  </div>

                  {/* Discount Badge */}
                  {item.discount ? (
                    <span className="inline-block mt-0.5 px-1.5 py-[1px] rounded bg-emerald-100 text-emerald-700 text-[8.5px] font-extrabold">
                      {item.discount}
                    </span>
                  ) : (
                    <div className="h-3.5" />
                  )}

                  {/* Brand & Title */}
                  <div className="mt-1 text-[8.5px] font-bold uppercase tracking-wide text-gray-400 truncate">
                    {item.brand}
                  </div>
                  <div className="text-[10px] font-semibold text-gray-800 leading-tight line-clamp-2 min-h-[24px]">
                    {item.title}
                  </div>
                </div>

                {/* Price Footer */}
                <div className="mt-1.5 flex items-baseline gap-1 flex-wrap">
                  <span className="text-[10.5px] font-extrabold text-gray-700">
                    {formatINR(item.price)}
                  </span>
                  {item.mrp && (
                    <span className="text-[9px] text-gray-400 line-through">
                      {formatINR(item.mrp)}
                    </span>
                  )}
                </div>
              </button>
            ))}
          </div>

          {/* Lime Green "View all" Button (Images 4 & 5) */}
          <button
            type="button"
            onClick={() => onOpenStoreCategory('All')}
            className="mt-3 w-full h-11 rounded-xl bg-[#AEF658] hover:bg-[#9ee947] active:scale-[0.99] transition text-[14px] font-extrabold text-gray-950 shadow-xs cursor-pointer"
          >
            View all
          </button>
        </section>

        {/* SECTION 4: Large "Free gift for your friends" Voucher Card (Images 5 & 6) */}
        <section className="rounded-[26px] bg-gradient-to-b from-white via-[#F5F2FF] to-[#C8C3FF] p-4 pt-5 border border-indigo-100 shadow-sm text-center overflow-hidden">
          {/* Oversized Tilted Green Perforated Ticket */}
          <div className="relative mx-auto max-w-[310px] py-2">
            {/* Floating pink coins */}
            <div className="absolute -top-1 left-2 w-7 h-7 rounded-full bg-gradient-to-br from-pink-200 to-rose-300 border border-white shadow-sm flex items-center justify-center text-[10px] font-black text-rose-700 z-10">
              ₹
            </div>
            <div className="absolute top-0 right-1 w-9 h-9 rounded-full bg-gradient-to-br from-pink-200 to-rose-300 border border-white shadow-sm flex items-center justify-center text-xs font-black text-rose-700 z-10 rotate-12">
              ₹
            </div>
            <div className="absolute bottom-0 left-8 w-8 h-8 rounded-full bg-gradient-to-br from-pink-200 to-rose-300 border border-white shadow-sm flex items-center justify-center text-xs font-black text-rose-700 z-10 -rotate-12">
              ₹
            </div>

            <div className="-rotate-2 rounded-2xl bg-gradient-to-r from-[#34D86E] via-[#46E57C] to-[#2BC55F] border-2 border-[#8BFFB2] px-5 py-4 text-white shadow-lg flex items-center justify-between">
              <div className="text-sm font-black tracking-widest uppercase [writing-mode:vertical-rl] rotate-180 opacity-85 border-l border-white/40 pl-2">
                super
              </div>
              <div className="flex-1 text-center">
                <div className="text-[11px] font-extrabold tracking-widest uppercase opacity-95">
                  FREE CASH
                </div>
                <div className="text-[46px] font-black leading-none tracking-tight drop-shadow-sm">
                  ₹21
                </div>
              </div>
              <div className="w-8 h-8 rounded-lg bg-black/15 flex items-center justify-center font-black text-xs">
                S
              </div>
            </div>
          </div>

          <h3 className="mt-3 text-[24px] font-black leading-[1.08] tracking-tight text-[#120A43]">
            Free gift for
            <br />
            your friends
          </h3>
          <p className="mt-1.5 text-[12px] font-medium text-[#37306B]">
            They get ₹21 from us and you look good!!
          </p>

          <button
            type="button"
            onClick={onOpenFreeGift}
            className="mt-4 w-full h-11 rounded-xl bg-gradient-to-r from-[#6B7BFF] to-[#5865F2] hover:opacity-95 active:scale-[0.99] transition text-white text-[13.5px] font-extrabold flex items-center justify-center gap-2 shadow-md cursor-pointer"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Gift Now</span>
          </button>
        </section>

        {/* SECTION 5: More superProducts for you (Image 6) */}
        <section className="pt-1">
          <h3 className="text-[15px] font-extrabold text-gray-900 mb-2.5">
            More superProducts for you
          </h3>
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={onOpenFd}
              className="rounded-2xl bg-gradient-to-b from-[#F4F3FF] to-white border border-indigo-100 p-3.5 text-left shadow-xs hover:shadow-md transition cursor-pointer"
            >
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-indigo-200 to-purple-300 flex items-center justify-center text-[#4338CA] mb-3 shadow-xs">
                <PiggyBank className="w-6 h-6" />
              </div>
              <div className="text-[12.5px] font-extrabold text-gray-900 leading-snug">
                Get 8.75% ROI with FD on UPI
              </div>
            </button>

            <button
              type="button"
              onClick={onOpenFlights}
              className="rounded-2xl bg-gradient-to-b from-[#F4F3FF] to-white border border-indigo-100 p-3.5 text-left shadow-xs hover:shadow-md transition cursor-pointer"
            >
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-fuchsia-200 to-indigo-200 flex items-center justify-center text-[#4338CA] mb-3 shadow-xs">
                <Plane className="w-6 h-6 -rotate-12" />
              </div>
              <div className="text-[12.5px] font-extrabold text-gray-900 leading-snug">
                Up to 30% OFF with Flights
              </div>
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}
