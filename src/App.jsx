import React, { useCallback, useEffect, useState } from 'react';
import { apiRequest } from './api';
import BottomNav from './components/BottomNav';
import HomeScreen from './components/HomeScreen';
import FlightsScreen from './components/FlightsScreen';
import TravelBenefitsSheet from './components/TravelBenefitsSheet';
import PayFlowModal from './components/PayFlowModal';
import BalanceModal from './components/BalanceModal';
import BillsModal from './components/BillsModal';
import CreditScoreModal from './components/CreditScoreModal';
import CardTab from './components/CardTab';
import FdTab from './components/FdTab';
import StoreTab from './components/StoreTab';
import LoansTab from './components/LoansTab';
import RewardsTab from './components/RewardsTab';
import HistoryTab from './components/HistoryTab';
import ProfileModal from './components/ProfileModal';
import NotificationsModal from './components/NotificationsModal';
import { Gift, Smartphone, X } from 'lucide-react';

function getInitialRouteState() {
  const path = window.location.pathname.toLowerCase().replace(/\/+$/, '') || '/';
  if (path === '/store' || path === '/card' || path === '/loans' || path === '/history' || path === '/fd' || path === '/rewards') {
    return { tab: path.slice(1), screen: 'main', modal: null };
  }
  if (path === '/flights') return { tab: 'upi', screen: 'flights', modal: null };
  if (path === '/benefits') return { tab: 'upi', screen: 'main', modal: 'benefits' };
  if (path === '/scan') return { tab: 'upi', screen: 'main', modal: 'scan' };
  if (path === '/send') return { tab: 'upi', screen: 'main', modal: 'send' };
  if (path === '/balance') return { tab: 'upi', screen: 'main', modal: 'balance' };
  if (path === '/bills') return { tab: 'upi', screen: 'main', modal: 'bills' };
  if (path === '/credit-score') return { tab: 'upi', screen: 'main', modal: 'credit' };
  if (path === '/profile') return { tab: 'upi', screen: 'main', modal: 'profile' };
  return { tab: 'upi', screen: 'main', modal: null };
}

export default function App() {
  const initial = getInitialRouteState();
  const [activeTab, setActiveTab] = useState(initial.tab);
  const [screen, setScreen] = useState(initial.screen); // 'main' | 'flights'
  const [showTravelSheet, setShowTravelSheet] = useState(initial.modal === 'benefits');
  const [storeFilter, setStoreFilter] = useState({ category: 'All', query: '' });

  const [data, setData] = useState({
    account: null,
    transactions: [],
    fds: [],
    bookings: [],
    notifications: [],
  });
  const [loading, setLoading] = useState(true);

  const [payModalMode, setPayModalMode] = useState(
    initial.modal === 'scan' || initial.modal === 'send' ? initial.modal : null
  );
  const [showBalance, setShowBalance] = useState(initial.modal === 'balance');
  const [showBills, setShowBills] = useState(initial.modal === 'bills');
  const [showCreditScore, setShowCreditScore] = useState(initial.modal === 'credit');
  const [showProfile, setShowProfile] = useState(initial.modal === 'profile');
  const [showNotifications, setShowNotifications] = useState(false);
  const [showWinModal, setShowWinModal] = useState(false);
  const [showStickySearch, setShowStickySearch] = useState(false);

  const pushPath = (nextPath) => {
    if (window.location.pathname !== nextPath) {
      window.history.pushState({}, '', nextPath);
    }
  };

  useEffect(() => {
    const onPopState = () => {
      const next = getInitialRouteState();
      setActiveTab(next.tab);
      setScreen(next.screen);
      setShowTravelSheet(next.modal === 'benefits');
      setPayModalMode(next.modal === 'scan' || next.modal === 'send' ? next.modal : null);
      setShowBalance(next.modal === 'balance');
      setShowBills(next.modal === 'bills');
      setShowCreditScore(next.modal === 'credit');
      setShowProfile(next.modal === 'profile');
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const loadBootstrap = useCallback(async () => {
    try {
      const res = await apiRequest('/api/bootstrap');
      setData(res);
    } catch (err) {
      console.error('Failed to load bootstrap:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadBootstrap();
  }, [loadBootstrap]);

  useEffect(() => {
    const enterFullscreenOnFirstTap = () => {
      if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen?.().catch(() => {});
      }
    };
    window.addEventListener('pointerdown', enterFullscreenOnFirstTap, { once: true });
    return () => window.removeEventListener('pointerdown', enterFullscreenOnFirstTap);
  }, []);

  const handleOpenFlights = () => {
    if (!data.account?.travel_unlocked) {
      setShowTravelSheet(true);
      pushPath('/benefits');
    } else {
      setScreen('flights');
      pushPath('/flights');
    }
  };

  const handleUnlockTravel = async () => {
    try {
      await apiRequest('/api/flights/unlock', { method: 'POST' });
      await loadBootstrap();
    } finally {
      setShowTravelSheet(false);
      setScreen('flights');
      pushPath('/flights');
    }
  };

  const goTab = (tab) => {
    setScreen('main');
    setActiveTab(tab);
    pushPath(tab === 'upi' ? '/' : `/${tab}`);
  };

  const unreadCount = (data.notifications || []).filter((n) => !n.read).length;

  return (
    <div className="min-h-screen bg-[#E9ECF4] flex justify-center md:py-4">
      {/* Mobile App Shell */}
      <div className="w-full md:max-w-[430px] min-h-screen md:min-h-[820px] md:max-h-[900px] bg-white md:rounded-[34px] md:shadow-[0_24px_60px_rgba(15,23,42,0.18)] md:border-[6px] md:border-gray-900/90 flex flex-col overflow-hidden relative">
        {/* Main Scrollable Viewport */}
        <main
          className="flex-1 overflow-y-auto no-scrollbar"
          onScroll={(e) => {
            if (activeTab === 'upi' && screen === 'main') {
              setShowStickySearch(e.currentTarget.scrollTop > 470);
            } else if (showStickySearch) {
              setShowStickySearch(false);
            }
          }}
        >
          {loading ? (
            <div className="p-6 space-y-4 animate-pulse">
              <div className="h-9 bg-indigo-100 rounded-full w-40" />
              <div className="h-72 bg-indigo-100 rounded-[28px]" />
              <div className="grid grid-cols-3 gap-2">
                <div className="h-24 bg-gray-100 rounded-2xl" />
                <div className="h-24 bg-gray-100 rounded-2xl" />
                <div className="h-24 bg-gray-100 rounded-2xl" />
              </div>
            </div>
          ) : screen === 'flights' ? (
            <FlightsScreen
              bookings={data.bookings}
              onBack={() => {
                setScreen('main');
                pushPath('/');
              }}
              onBookingSuccess={loadBootstrap}
              onShowBenefits={() => {
                setShowTravelSheet(true);
                pushPath('/benefits');
              }}
            />
          ) : activeTab === 'upi' ? (
            <HomeScreen
              unreadCount={unreadCount}
              showStickySearch={showStickySearch}
              onOpenProfile={() => {
                setShowProfile(true);
                pushPath('/profile');
              }}
              onOpenWinIphone={() => setShowWinModal(true)}
              onOpenRewards={() => goTab('rewards')}
              onOpenNotifications={() => setShowNotifications(true)}
              onOpenFreeGift={() => {
                setPayModalMode('send');
                pushPath('/send');
              }}
              onTapToScan={() => {
                setPayModalMode('scan');
                pushPath('/scan');
              }}
              onPayAnyone={() => {
                setPayModalMode('send');
                pushPath('/send');
              }}
              onCheckBalance={() => {
                setShowBalance(true);
                pushPath('/balance');
              }}
              onPayMobile={() => {
                setPayModalMode('send');
                pushPath('/send');
              }}
              onOpenBills={() => {
                setShowBills(true);
                pushPath('/bills');
              }}
              onOpenRentTuition={() => goTab('card')}
              onOpenFlights={handleOpenFlights}
              onOpenFd={() => goTab('fd')}
              onOpenStoreCategory={(cat) => {
                setStoreFilter({ category: cat, query: '' });
                goTab('store');
              }}
              onSearchStore={(q) => {
                setStoreFilter({ category: 'All', query: q });
                goTab('store');
              }}
              onSelectProduct={(item) => {
                setStoreFilter({ category: 'All', query: item.brand });
                goTab('store');
              }}
            />
          ) : activeTab === 'store' ? (
            <StoreTab
              key={`${storeFilter.category}-${storeFilter.query}`}
              initialCategory={storeFilter.category}
              initialQuery={storeFilter.query}
              onOrderSuccess={loadBootstrap}
            />
          ) : activeTab === 'card' ? (
            <CardTab
              account={data.account}
              onUpdated={loadBootstrap}
              onPayWithCard={() => {
                setPayModalMode('scan');
                pushPath('/scan');
              }}
              onOpenProfile={() => {
                setShowProfile(true);
                pushPath('/profile');
              }}
            />
          ) : activeTab === 'loans' ? (
            <LoansTab
              onOpenProfile={() => {
                setShowProfile(true);
                pushPath('/profile');
              }}
            />
          ) : activeTab === 'fd' ? (
            <FdTab fds={data.fds} onCreated={loadBootstrap} />
          ) : activeTab === 'rewards' ? (
            <RewardsTab
              onBack={() => goTab('upi')}
              onOpenFreeGift={() => {
                setPayModalMode('send');
                pushPath('/send');
              }}
            />
          ) : (
            <HistoryTab
              transactions={data.transactions}
              onOpenProfile={() => {
                setShowProfile(true);
                pushPath('/profile');
              }}
              onOpenRewards={() => goTab('rewards')}
            />
          )}
        </main>

        {/* Bottom Nav visible on main screens */}
        {screen === 'main' && (
          <BottomNav
            activeTab={activeTab === 'fd' ? 'loans' : activeTab === 'rewards' ? 'upi' : activeTab}
            onChange={goTab}
          />
        )}

        {/* Small Fullscreen Toggle Button (Bottom-Right Corner) */}
        <button
          type="button"
          onClick={() => {
            if (!document.fullscreenElement) {
              document.documentElement.requestFullscreen?.().catch(() => {});
            } else {
              document.exitFullscreen?.().catch(() => {});
            }
          }}
          title="Toggle Fullscreen Mode"
          aria-label="Toggle Fullscreen Mode"
          className="fixed bottom-16 right-3 sm:absolute sm:bottom-16 sm:right-3 z-30 w-8 h-8 rounded-full bg-white shadow-md border border-gray-200 flex items-center justify-center hover:scale-105 active:scale-95 transition cursor-pointer"
        >
          <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 4v5H4" stroke="#52B700" />
            <path d="M15 4v5h5" stroke="#374151" />
            <path d="M9 20v-5H4" stroke="#374151" />
            <path d="M15 20v-5h5" stroke="#374151" />
          </svg>
        </button>

        {/* Win iPhone 17 Contest Modal */}
        {showWinModal && (
          <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-[2px] flex items-end sm:items-center justify-center animate-fade-in">
            <div className="w-full max-w-[430px] bg-white rounded-t-[28px] sm:rounded-[28px] p-5 space-y-4 animate-slide-up">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-extrabold text-gray-900">Win iPhone 17 Contest</h2>
                <button
                  type="button"
                  onClick={() => setShowWinModal(false)}
                  className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="rounded-3xl bg-gradient-to-br from-[#3E47FA] to-[#6B4EFF] p-5 text-white text-center space-y-2">
                <div className="w-12 h-12 rounded-2xl bg-[#B4FA5C] text-gray-950 flex items-center justify-center mx-auto">
                  <Smartphone className="w-6 h-6" />
                </div>
                <div className="text-xl font-black">1 Lucky Winner Every Week!</div>
                <p className="text-xs text-indigo-100">
                  Pay ₹100+ via superUPI Scan &amp; Pay or Send Free ₹21 Gift to qualify automatically.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setShowWinModal(false);
                  setPayModalMode('scan');
                  pushPath('/scan');
                }}
                className="w-full h-12 rounded-2xl bg-[#B4FA5C] hover:bg-[#a6f446] text-gray-950 text-sm font-extrabold flex items-center justify-center gap-2 cursor-pointer"
              >
                <Gift className="w-4 h-4" />
                <span>Scan &amp; Pay to Enter</span>
              </button>
            </div>
          </div>
        )}

        {/* Modals & Sheets */}
        {showTravelSheet && (
          <TravelBenefitsSheet
            onUnlock={handleUnlockTravel}
            onClose={() => {
              setShowTravelSheet(false);
              pushPath(screen === 'flights' ? '/flights' : '/');
            }}
          />
        )}

        {payModalMode && (
          <PayFlowModal
            initialMode={payModalMode}
            onClose={() => {
              setPayModalMode(null);
              pushPath(activeTab === 'upi' ? '/' : `/${activeTab}`);
            }}
            onSuccess={loadBootstrap}
          />
        )}

        {showBalance && (
          <BalanceModal
            onClose={() => {
              setShowBalance(false);
              pushPath('/');
            }}
            onBalanceUpdated={loadBootstrap}
          />
        )}

        {showBills && (
          <BillsModal
            onClose={() => {
              setShowBills(false);
              pushPath('/');
            }}
            onSuccess={loadBootstrap}
          />
        )}

        {showCreditScore && (
          <CreditScoreModal
            score={data.account?.credit_score || 782}
            onClose={() => {
              setShowCreditScore(false);
              pushPath('/');
            }}
          />
        )}

        {showProfile && (
          <ProfileModal
            account={data.account}
            onClose={() => {
              setShowProfile(false);
              pushPath('/');
            }}
            onCheckBalance={() => {
              setShowBalance(true);
              pushPath('/balance');
            }}
            onOpenCreditScore={() => {
              setShowCreditScore(true);
              pushPath('/credit-score');
            }}
          />
        )}

        {showNotifications && (
          <NotificationsModal
            onClose={() => setShowNotifications(false)}
            onOpenRewards={() => goTab('rewards')}
            onOpenStore={() => goTab('store')}
          />
        )}
      </div>
    </div>
  );
}
