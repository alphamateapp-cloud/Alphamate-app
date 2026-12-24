import React, { useEffect, useRef, useState } from 'react';
import { useApp } from '../context/AppContext';
import { PullToRefresh, RefreshScopeButton } from '../components/common/PullToRefresh';
import {
  formatGiftNumber,
  COIN_RATE_PKR,
  DIAMOND_RATE_PKR,
  MIN_WITHDRAWAL_DIAMONDS,
  MIN_WITHDRAWAL_PKR,
  MIN_EXCHANGE_DIAMONDS,
  calculateCoinPricePkr,
  calculateDiamondValuePkr,
  calculateDiamondsFromPkr,
  formatPkr,
} from '../utils/numberFormat';
import {
  DEFAULT_RECHARGE_WHATSAPP_NUMBER,
  submitCoinPurchaseOrderFirestore,
  subscribeToMyCoinPurchaseOrders,
  subscribeToRechargeWhatsAppConfig,
  type CoinPurchaseOrderRecord,
  type RechargeWhatsAppConfig,
} from '../services/firebase';
import {
  buildWhatsAppUrl,
  normalizeWhatsAppNumber,
  openExternalWhatsApp,
} from '../services/agencySyncService';
import {
  cancelMyPendingWithdrawal,
  getWithdrawalStatusMeta,
  submitWithdrawalRequest,
  KYC_REQUIRED_WITHDRAWAL_MESSAGE,
  WITHDRAWAL_METHOD_LABELS,
} from '../services/withdrawalService';
import { getKycStatusMeta } from '../services/kycService';
import type { WithdrawalMethod } from '../types';
import {
  ArrowLeft,
  Coins,
  ShieldCheck,
  ChevronRight,
  CheckCircle2,
  History,
  ArrowDownLeft,
  ArrowUpRight,
  Repeat,
  AlertCircle,
  Building2,
  Lock,
  Clock,
  MessageCircle,
  X,
  Check,
  ExternalLink,
} from 'lucide-react';

const SectionLabel: React.FC<{ title: string; rightText?: string }> = ({ title, rightText }) => (
  <div className="px-4 pt-5 pb-2 flex items-center justify-between gap-2">
    <h2 className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500">{title}</h2>
    {rightText && <span className="text-[11px] text-zinc-400 tabular-nums">{rightText}</span>}
  </div>
);

export const WalletScreen: React.FC = () => {
  const {
    coins,
    diamonds,
    heldDiamonds,
    transactions,
    syncWalletHoldState,
    exchangeDiamondsToCoins,
    navigateBack,
    setCurrentScreen,
    officialCoinSellerProfiles,
    currentUser,
    userKyc,
    myWithdrawals,
    walletInitialTab,
    refreshScope,
  } = useApp();
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const [activeTab, setActiveTab] = useState<'recharge' | 'withdraw' | 'exchange' | 'history'>(() => {
    if (walletInitialTab === 'withdraw' || walletInitialTab === 'exchange' || walletInitialTab === 'history') {
      return walletInitialTab;
    }
    return 'recharge';
  });
  const [historyFilter, setHistoryFilter] = useState<'all' | 'recharge' | 'withdrawal' | 'reward' | 'gift_received'>('all');

  useEffect(() => {
    if (walletInitialTab === 'withdraw' || walletInitialTab === 'exchange' || walletInitialTab === 'history') {
      setActiveTab(walletInitialTab);
    } else if (walletInitialTab === 'gifting' || walletInitialTab === 'earnings') {
      setActiveTab('recharge');
    }
  }, [walletInitialTab]);

  const effectiveKycStatus = userKyc?.status || currentUser.kycStatus || 'not_verified';
  const isKycApproved = effectiveKycStatus === 'approved';
  const kycStatusMeta = getKycStatusMeta(effectiveKycStatus);

  // Official Recharge WhatsApp Config from Super Admin (`app_settings/global_config`)
  const [rechargeWaConfig, setRechargeWaConfig] = useState<RechargeWhatsAppConfig>({
    whatsAppNumber: DEFAULT_RECHARGE_WHATSAPP_NUMBER,
    label: 'Alpha Mate Official Coin Desk',
    note: 'Pay to the official account shared on WhatsApp and send your payment screenshot to receive your coins.',
  });

  useEffect(() => {
    const unsub = subscribeToRechargeWhatsAppConfig(setRechargeWaConfig);
    return () => unsub();
  }, []);

  const parsedWaContact = normalizeWhatsAppNumber(rechargeWaConfig.whatsAppNumber);

  // Coin Purchase state (Official unified rate: Rs. 2.50 per coin)
  const coinPackages = [
    { coins: 100, pricePkr: calculateCoinPricePkr(100), bonus: 0 },
    { coins: 500, pricePkr: calculateCoinPricePkr(500), bonus: 15 },
    { coins: 1000, pricePkr: calculateCoinPricePkr(1000), bonus: 50, tag: 'Popular' },
    { coins: 2500, pricePkr: calculateCoinPricePkr(2500), bonus: 150 },
    { coins: 5000, pricePkr: calculateCoinPricePkr(5000), bonus: 400, tag: 'Best Value' },
    { coins: 10000, pricePkr: calculateCoinPricePkr(10000), bonus: 1000 },
  ];

  const [selectedPackage, setSelectedPackage] = useState(coinPackages[2]);
  const [customCoinsInput, setCustomCoinsInput] = useState<string>('');
  const [isSubmittingPurchase, setIsSubmittingPurchase] = useState(false);
  const [purchaseError, setPurchaseError] = useState<string | null>(null);
  const [purchaseSuccess, setPurchaseSuccess] = useState<string | null>(null);
  const [myPurchaseOrders, setMyPurchaseOrders] = useState<CoinPurchaseOrderRecord[]>([]);
  const [showWhatsAppSheet, setShowWhatsAppSheet] = useState(false);
  const [lastCreatedOrder, setLastCreatedOrder] = useState<CoinPurchaseOrderRecord | null>(null);

  useEffect(() => {
    const unsub = subscribeToMyCoinPurchaseOrders(setMyPurchaseOrders);
    return () => unsub();
  }, [currentUser.id]);

  // Withdrawal state (Unified Rs. 2.50 PKR per Diamond; minimum 400 Diamonds = Rs. 1,000 PKR)
  const [withdrawDiamondsAmount, setWithdrawDiamondsAmount] = useState<number>(MIN_WITHDRAWAL_DIAMONDS);
  const [withdrawMethod, setWithdrawMethod] = useState<'JazzCash' | 'EasyPaisa' | 'Bank'>('JazzCash');
  const [accountTitle, setAccountTitle] = useState('');
  const [accountNumber, setAccountNumber] = useState('');
  const [bankName, setBankName] = useState('Meezan Bank Limited');
  const [customBankName, setCustomBankName] = useState('');
  const [branchCity, setBranchCity] = useState('');
  const [isProcessingWithdraw, setIsProcessingWithdraw] = useState(false);
  const [cancellingWithdrawId, setCancellingWithdrawId] = useState<string | null>(null);
  const [withdrawError, setWithdrawError] = useState<string | null>(null);
  const [withdrawSuccess, setWithdrawSuccess] = useState<string | null>(null);

  // Exchange Diamonds to Coins state (1 Diamond = 1 Coin, Rs. 2.50 PKR each)
  const [exchangeAmount, setExchangeAmount] = useState<number>(100);
  const [isProcessingExchange, setIsProcessingExchange] = useState(false);
  const [exchangeFeedback, setExchangeFeedback] = useState<{ message: string; isError: boolean } | null>(null);

  // Toast
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const parsedCustomCoins = Math.floor(Number(customCoinsInput) || 0);
  const effectivePurchaseCoins = parsedCustomCoins >= 10 ? parsedCustomCoins : selectedPackage.coins;
  const effectivePurchaseBonus = parsedCustomCoins >= 10 ? 0 : selectedPackage.bonus;
  const effectivePurchasePkr = calculateCoinPricePkr(effectivePurchaseCoins);

  const PAKISTANI_BANKS = [
    'Meezan Bank Limited',
    'Habib Bank Limited (HBL)',
    'United Bank Limited (UBL)',
    'MCB Bank Limited',
    'Allied Bank Limited (ABL)',
    'Bank Alfalah',
    'Standard Chartered Pakistan',
    'Askari Bank',
    'Faysal Bank',
    'The Bank of Punjab (BOP)',
    'BankIslami Pakistan',
    'Dubai Islamic Bank (DIB)',
    'JS Bank',
    'Soneri Bank',
    'Al Baraka Bank',
    'SadaPay',
    'NayaPay',
    'Other / Custom Bank',
  ];

  // Active Pending Withdrawals from real Firestore withdrawal_requests
  const activePendingWithdrawals = myWithdrawals.filter((w) =>
    ['pending', 'approved', 'processing'].includes(w.status)
  );
  const pendingWithdrawalsDiamonds = activePendingWithdrawals.reduce(
    (sum, w) => sum + Math.max(0, Math.floor(Number(w.amountDiamonds || 0))),
    0
  );
  const effectiveHeldDiamonds = Math.max(
    Math.max(0, Math.floor(Number(heldDiamonds || 0))),
    pendingWithdrawalsDiamonds
  );

  // Unified Rs. 2.50 PKR valuation across Coins & Diamonds (1,000 Diamonds = Rs. 2,500 PKR)
  const coinsPkrValue = calculateCoinPricePkr(coins);
  const diamondsPkrValue = calculateDiamondValuePkr(diamonds);
  const heldDiamondsPkrValue = calculateDiamondValuePkr(effectiveHeldDiamonds);

  const isEligibleForWithdraw = diamonds >= MIN_WITHDRAWAL_DIAMONDS;
  const safeWithdrawDiamonds = Math.max(0, Math.floor(Number(withdrawDiamondsAmount) || 0));
  const estimatedPkrPayout = calculateDiamondValuePkr(safeWithdrawDiamonds);

  const safeExchangeAmount = Math.max(0, Math.floor(Number(exchangeAmount) || 0));
  const exchangePkrValue = calculateDiamondValuePkr(safeExchangeAmount);

  const hasApprovedCoinSellers = officialCoinSellerProfiles.length > 0;

  const buildOrderWhatsAppMessage = (orderId: string) => {
    const totalCreditCoins = effectivePurchaseCoins + effectivePurchaseBonus;
    const bonusLine =
      effectivePurchaseBonus > 0
        ? `Bonus Coins: +${effectivePurchaseBonus.toLocaleString()} Coins`
        : null;
    const orderTime = new Date().toLocaleString();
    return [
      'Assalam-o-Alaikum! Alpha Mate Coin Purchase Order',
      '--------------------------------',
      `Order ID: #${orderId.slice(-6).toUpperCase()}`,
      `Full Order Ref: ${orderId}`,
      `User Name: ${currentUser.displayName}`,
      `User ID: ${currentUser.uniqueId}`,
      `Coins Package: ${effectivePurchaseCoins.toLocaleString()} Coins`,
      ...(bonusLine ? [bonusLine] : []),
      `Total Coins to Credit: ${totalCreditCoins.toLocaleString()} Coins`,
      `Rate: Rs. ${COIN_RATE_PKR.toFixed(2)} / Coin`,
      `Total Payable Amount: ${formatPkr(effectivePurchasePkr)}`,
      `Date & Time: ${orderTime}`,
      '--------------------------------',
      'Please share payment account details so I can pay and send the payment slip for coin approval.',
    ].join('\n');
  };

  const handleOpenBuyNow = () => {
    setPurchaseError(null);
    setPurchaseSuccess(null);
    setLastCreatedOrder(null);
    if (effectivePurchaseCoins < 10) {
      setPurchaseError('Minimum purchase is 10 Coins (Rs. 25).');
      return;
    }
    setShowWhatsAppSheet(true);
  };

  const handleContinueOnWhatsApp = async () => {
    setPurchaseError(null);
    setPurchaseSuccess(null);

    if (!parsedWaContact.isValid || !rechargeWaConfig.whatsAppNumber) {
      setPurchaseError(
        'Official WhatsApp coin desk number has not been set yet by Admin. Please try again shortly.'
      );
      return;
    }

    setIsSubmittingPurchase(true);
    try {
      const order = await submitCoinPurchaseOrderFirestore({
        coins: effectivePurchaseCoins,
        bonusCoins: effectivePurchaseBonus,
        ratePerCoinPkr: COIN_RATE_PKR,
        totalPkr: effectivePurchasePkr,
        paymentMethod: 'whatsapp_manual',
        paymentNumber: parsedWaContact.display || rechargeWaConfig.whatsAppNumber,
        accountHolderName: currentUser.displayName || 'Alpha Mate User',
        whatsappNumber: parsedWaContact.display || rechargeWaConfig.whatsAppNumber,
        userDisplayName: currentUser.displayName,
        userUniqueId: currentUser.uniqueId,
      });

      setMyPurchaseOrders((prev) => [order, ...prev.filter((x) => x.id !== order.id)]);
      setLastCreatedOrder(order);

      const waUrl = buildWhatsAppUrl(
        rechargeWaConfig.whatsAppNumber,
        buildOrderWhatsAppMessage(order.id)
      );
      if (waUrl) {
        openExternalWhatsApp(waUrl);
      }

      setPurchaseSuccess(
        `Order #${order.id.slice(-6).toUpperCase()} created! Send your payment slip on WhatsApp — Admin will approve and credit ${formatGiftNumber(
          effectivePurchaseCoins + effectivePurchaseBonus
        )} Coins to your wallet.`
      );
      showToast(`Order #${order.id.slice(-6).toUpperCase()} opened on WhatsApp!`);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Could not create coin purchase order.';
      setPurchaseError(msg);
    } finally {
      setIsSubmittingPurchase(false);
    }
  };

  // Withdraw Handler (Unified Rs. 2.50 PKR per Diamond)
  const handleSubmitWithdrawal = async (e: React.FormEvent) => {
    e.preventDefault();
    setWithdrawError(null);
    setWithdrawSuccess(null);

    if (!isKycApproved) {
      setWithdrawError(KYC_REQUIRED_WITHDRAWAL_MESSAGE);
      return;
    }

    if (safeWithdrawDiamonds < MIN_WITHDRAWAL_DIAMONDS) {
      setWithdrawError(
        `Minimum withdrawal is ${MIN_WITHDRAWAL_DIAMONDS.toLocaleString()} Diamonds (${formatPkr(MIN_WITHDRAWAL_PKR)}).`
      );
      return;
    }

    if (diamonds < safeWithdrawDiamonds) {
      setWithdrawError(
        `Insufficient diamonds! You need ${safeWithdrawDiamonds.toLocaleString()} 💎 (${formatPkr(
          estimatedPkrPayout
        )}), available: ${diamonds.toLocaleString()} 💎.`
      );
      return;
    }

    if (!accountTitle.trim()) {
      setWithdrawError('Please enter your Account Title / Beneficiary Name.');
      return;
    }

    if (!accountNumber.trim()) {
      setWithdrawError('Please enter your Account Number / IBAN / Mobile Account.');
      return;
    }

    const mappedMethod: WithdrawalMethod =
      withdrawMethod === 'EasyPaisa'
        ? 'easypaisa'
        : withdrawMethod === 'Bank'
        ? 'bank_transfer'
        : 'jazzcash';

    const finalBank =
      mappedMethod === 'bank_transfer'
        ? bankName === 'Other / Custom Bank'
          ? customBankName.trim() || 'Custom Bank'
          : bankName
        : undefined;

    setIsProcessingWithdraw(true);
    try {
      const created = await submitWithdrawalRequest({
        user: currentUser,
        amountDiamonds: safeWithdrawDiamonds,
        paymentMethod: mappedMethod,
        accountTitle: accountTitle.trim(),
        accountNumber: accountNumber.trim(),
        bankName: finalBank ? `${finalBank}${branchCity ? ` (${branchCity.trim()})` : ''}` : '',
      });
      syncWalletHoldState(created.nextDiamonds, created.nextHeldDiamonds);
      setWithdrawSuccess(
        `Withdrawal ${created.id} (${safeWithdrawDiamonds.toLocaleString()} 💎 = ${formatPkr(
          created.amountPkr
        )}) is now PENDING. ${safeWithdrawDiamonds.toLocaleString()} 💎 are locked on hold until paid or rejected.`
      );
      setAccountTitle('');
      setAccountNumber('');
      setCustomBankName('');
      setBranchCity('');
      showToast(
        `Withdrawal of ${safeWithdrawDiamonds.toLocaleString()} 💎 (${formatPkr(created.amountPkr)}) placed on hold!`
      );
    } catch (err: any) {
      setWithdrawError(err?.message || 'Unable to submit withdrawal request right now.');
    } finally {
      setIsProcessingWithdraw(false);
    }
  };

  const handleCancelPendingFromWallet = async (requestId: string) => {
    setWithdrawError(null);
    setWithdrawSuccess(null);
    setCancellingWithdrawId(requestId);
    try {
      const res = await cancelMyPendingWithdrawal(requestId);
      syncWalletHoldState(res.nextDiamonds, res.nextHeldDiamonds);
      setWithdrawSuccess(
        `Cancelled request — ${res.refundedDiamonds.toLocaleString()} 💎 (${formatPkr(
          calculateDiamondValuePkr(res.refundedDiamonds)
        )}) returned to your Available balance.`
      );
      showToast(`${res.refundedDiamonds.toLocaleString()} 💎 released back to Available!`);
    } catch (err: any) {
      setWithdrawError(err?.message || 'Unable to cancel this pending withdrawal.');
    } finally {
      setCancellingWithdrawId(null);
    }
  };

  // Exchange Diamonds to Coins Handler (1 Diamond = 1 Coin — Strictly Available Non-Held Balance Only)
  const handleExecuteExchange = async () => {
    setExchangeFeedback(null);
    if (safeExchangeAmount < MIN_EXCHANGE_DIAMONDS) {
      setExchangeFeedback({
        message: `Minimum exchange is ${MIN_EXCHANGE_DIAMONDS} Diamonds (${formatPkr(
          calculateDiamondValuePkr(MIN_EXCHANGE_DIAMONDS)
        )}).`,
        isError: true,
      });
      return;
    }
    if (diamonds < safeExchangeAmount) {
      setExchangeFeedback({
        message:
          effectiveHeldDiamonds > 0
            ? `Cannot exchange locked withdrawal diamonds. Available for exchange: ${diamonds.toLocaleString()} 💎 (${effectiveHeldDiamonds.toLocaleString()} 💎 on hold).`
            : `Insufficient diamonds balance. Available: ${diamonds.toLocaleString()} 💎.`,
        isError: true,
      });
      return;
    }

    setIsProcessingExchange(true);
    try {
      const res = await exchangeDiamondsToCoins(safeExchangeAmount);
      if (res.success) {
        setExchangeFeedback({ message: res.message, isError: false });
        showToast(
          `Converted ${safeExchangeAmount.toLocaleString()} 💎 → ${safeExchangeAmount.toLocaleString()} Coins!`
        );
      } else {
        setExchangeFeedback({ message: res.message, isError: true });
      }
    } catch (err: any) {
      setExchangeFeedback({
        message: err?.message || 'Unable to convert diamonds right now.',
        isError: true,
      });
    } finally {
      setIsProcessingExchange(false);
    }
  };

  const filteredTransactions = transactions.filter((tx) => {
    if (historyFilter === 'all') return true;
    if (historyFilter === 'recharge') return tx.type === 'recharge';
    if (historyFilter === 'withdrawal')
      return tx.type === 'withdrawal' || tx.type === 'withdrawal_refund';
    if (historyFilter === 'reward') return tx.type === 'reward';
    if (historyFilter === 'gift_received') return tx.type === 'gift_received';
    return true;
  });

  const withdrawPresets = [
    { label: '400 💎', value: 400 },
    { label: '1,000 💎', value: 1000 },
    { label: '2,000 💎', value: 2000 },
    { label: '4,000 💎', value: 4000 },
    { label: 'All', value: diamonds },
  ];

  const exchangePresets = [
    { label: '50 💎', value: 50 },
    { label: '100 💎', value: 100 },
    { label: '500 💎', value: 500 },
    { label: 'All', value: diamonds },
  ];

  return (
    <div
      ref={scrollContainerRef}
      className="relative w-full h-full min-h-screen pb-28 bg-[#0B0914] text-white overflow-y-auto select-none"
    >
      <PullToRefresh
        scrollContainerRef={scrollContainerRef}
        label="Refreshing wallet..."
        onRefresh={() => refreshScope('wallet')}
      />

      {/* Toast Feedback */}
      {toastMessage && (
        <div className="fixed top-14 left-1/2 -translate-x-1/2 z-50 max-w-[92vw] px-4 py-2.5 rounded-xl bg-[#18142B]/95 border border-white/15 text-white text-xs font-semibold shadow-2xl backdrop-blur-md flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span className="truncate">{toastMessage}</span>
        </div>
      )}

      {/* Clean Sticky Header (Matching SettingsScreen) */}
      <header className="sticky top-0 z-30 h-14 px-4 flex items-center justify-between border-b border-white/[0.06] bg-[#0B0914]/95 backdrop-blur-xl">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={navigateBack}
            className="w-9 h-9 rounded-full flex items-center justify-center text-zinc-300 hover:text-white active:bg-white/[0.06] transition-colors cursor-pointer shrink-0"
            aria-label="Go back"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div className="min-w-0">
            <h1 className="text-base font-bold tracking-tight text-white truncate">Alpha Wallet</h1>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <span className="text-[11px] text-zinc-400 tabular-nums hidden sm:inline">
            1 Coin = 1 💎 = Rs. {COIN_RATE_PKR.toFixed(2)}
          </span>
          <RefreshScopeButton scope="wallet" compact title="Refresh wallet balances" />
        </div>
      </header>

      <div className="w-full max-w-2xl mx-auto">
        {/* Clean Full-Width Balance Summary Strip (No nested boxes) */}
        <section className="grid grid-cols-2 border-b border-white/[0.06]">
          <div className="px-4 py-4 border-r border-white/[0.06] min-w-0">
            <div className="flex items-center gap-1.5 text-[11px] font-medium text-zinc-400">
              <Coins className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              <span className="truncate">Gifting Coins</span>
            </div>
            <p className="mt-1.5 text-2xl font-bold text-white tabular-nums tracking-tight truncate">
              {formatGiftNumber(coins)}
            </p>
            <p className="mt-0.5 text-[11px] text-amber-300/90 font-medium tabular-nums truncate">
              ≈ {formatPkr(coinsPkrValue)}
            </p>
          </div>

          <div className="px-4 py-4 min-w-0">
            <div className="flex items-center gap-1.5 text-[11px] font-medium text-zinc-400">
              <span className="text-xs leading-none">💎</span>
              <span className="truncate">Available Diamonds</span>
            </div>
            <p className="mt-1.5 text-2xl font-bold text-white tabular-nums tracking-tight truncate">
              {formatGiftNumber(diamonds)}
            </p>
            <p className="mt-0.5 text-[11px] text-cyan-300/90 font-medium tabular-nums truncate">
              ≈ {formatPkr(diamondsPkrValue)}
            </p>
            {effectiveHeldDiamonds > 0 && (
              <p className="mt-1 text-[10px] text-amber-300 font-medium flex items-center gap-1 tabular-nums">
                <Lock className="w-3 h-3 shrink-0" />
                <span className="truncate">
                  {effectiveHeldDiamonds.toLocaleString()} 💎 on hold ({formatPkr(heldDiamondsPkrValue)})
                </span>
              </p>
            )}
          </div>
        </section>

        {/* Optional Single Flat Row for Official Agencies (only when active sellers exist) */}
        {hasApprovedCoinSellers && (
          <button
            type="button"
            onClick={() => setCurrentScreen('agency_management')}
            className="w-full px-4 py-3 flex items-center justify-between gap-3 border-b border-white/[0.06] active:bg-white/[0.03] transition-colors cursor-pointer text-left"
          >
            <div className="flex items-center gap-3 min-w-0">
              <Building2 className="w-4 h-4 text-amber-400 shrink-0" />
              <div className="min-w-0">
                <p className="text-[13px] font-medium text-zinc-100 truncate">
                  Official Coin Seller Agencies
                </p>
                <p className="text-[11px] text-zinc-500 truncate">
                  {officialCoinSellerProfiles.length} verified agency seller
                  {officialCoinSellerProfiles.length === 1 ? '' : 's'} available
                </p>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-zinc-500 shrink-0" />
          </button>
        )}

        {/* Full-Width Underline Tab Navigation */}
        <nav className="grid grid-cols-4 border-b border-white/[0.06] sticky top-14 z-20 bg-[#0B0914]/95 backdrop-blur-xl">
          {(
            [
              { id: 'recharge', label: 'Top Up' },
              { id: 'withdraw', label: 'Withdraw' },
              { id: 'exchange', label: 'Exchange' },
              { id: 'history', label: 'Records' },
            ] as const
          ).map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`relative h-11 text-[13px] font-semibold transition-colors cursor-pointer ${
                  active ? 'text-white' : 'text-zinc-500 hover:text-zinc-300'
                }`}
              >
                {tab.label}
                {active && (
                  <span className="absolute bottom-0 left-3 right-3 h-0.5 rounded-full bg-amber-400" />
                )}
              </button>
            );
          })}
        </nav>

        {/* ====================================================================
            TAB 1: TOP UP (WHATSAPP MANUAL PURCHASE + DISABLED ONLINE GATEWAYS)
           ==================================================================== */}
        {activeTab === 'recharge' && (
          <div>
            <SectionLabel
              title="Coin Packages"
              rightText={`Rs. ${COIN_RATE_PKR.toFixed(2)} / Coin`}
            />

            {/* Clean Selectable Coin Package Boxes Grid */}
            <div className="px-4 pb-3 border-b border-white/[0.06]">
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {coinPackages.map((pkg) => {
                  const isSelected = parsedCustomCoins < 10 && selectedPackage.coins === pkg.coins;
                  return (
                    <button
                      key={pkg.coins}
                      type="button"
                      onClick={() => {
                        setSelectedPackage(pkg);
                        setCustomCoinsInput('');
                        setPurchaseError(null);
                      }}
                      className={`relative rounded-2xl p-3.5 text-left transition-all cursor-pointer active:scale-[0.98] border ${
                        isSelected
                          ? 'bg-gradient-to-b from-amber-500/[0.16] to-amber-500/[0.05] border-amber-400 shadow-[0_0_0_1px_rgba(251,191,36,0.35)]'
                          : 'bg-[#141124] border-white/[0.08] hover:border-white/[0.18]'
                      }`}
                    >
                      {/* Top row: Tag or Selected check */}
                      <div className="flex items-center justify-between gap-1 min-h-[18px] mb-2">
                        {pkg.tag ? (
                          <span
                            className={`text-[10px] font-bold uppercase tracking-wide ${
                              isSelected ? 'text-amber-300' : 'text-amber-400/90'
                            }`}
                          >
                            {pkg.tag}
                          </span>
                        ) : (
                          <span />
                        )}
                        <span
                          className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 transition-colors ${
                            isSelected
                              ? 'border-amber-400 bg-amber-400 text-black'
                              : 'border-white/20 bg-transparent'
                          }`}
                        >
                          {isSelected && <Check className="w-2.5 h-2.5 stroke-[3]" />}
                        </span>
                      </div>

                      {/* Coin Amount */}
                      <div className="flex items-center gap-1.5">
                        <Coins className="w-4 h-4 text-amber-400 shrink-0" />
                        <span className="text-[17px] font-extrabold text-white tabular-nums tracking-tight">
                          {pkg.coins.toLocaleString()}
                        </span>
                      </div>

                      {/* Bonus Line */}
                      <p className="mt-0.5 text-[11px] font-semibold tabular-nums min-h-[16px]">
                        {pkg.bonus > 0 ? (
                          <span className="text-emerald-400">
                            +{pkg.bonus.toLocaleString()} Bonus Coins
                          </span>
                        ) : (
                          <span className="text-zinc-500">Standard Pack</span>
                        )}
                      </p>

                      {/* Price Footer */}
                      <div
                        className={`mt-3 pt-2 border-t flex items-center justify-between ${
                          isSelected ? 'border-amber-400/25' : 'border-white/[0.06]'
                        }`}
                      >
                        <span className="text-[10px] uppercase tracking-wider text-zinc-500 font-semibold">
                          Price
                        </span>
                        <span
                          className={`text-[13px] font-bold tabular-nums ${
                            isSelected ? 'text-amber-300' : 'text-zinc-100'
                          }`}
                        >
                          {formatPkr(pkg.pricePkr)}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Custom Amount Divider Row */}
            <div className="px-4 py-3.5 flex items-center justify-between gap-3 border-b border-white/[0.06]">
              <div className="min-w-0 flex-1">
                <label
                  htmlFor="custom-coins-input"
                  className="block text-[13px] font-medium text-zinc-200"
                >
                  Custom Amount
                </label>
                <p className="text-[11px] text-zinc-500">Minimum 10 Coins (Rs. 25)</p>
              </div>
              <div className="flex items-center gap-2.5 shrink-0">
                <input
                  id="custom-coins-input"
                  type="number"
                  min={10}
                  inputMode="numeric"
                  value={customCoinsInput}
                  onChange={(e) => {
                    setCustomCoinsInput(e.target.value);
                    setPurchaseError(null);
                  }}
                  placeholder="e.g. 750"
                  className="w-28 h-9 px-3 rounded-lg bg-white/[0.05] border border-white/[0.1] text-right text-sm font-semibold text-white placeholder:text-zinc-600 focus:outline-none focus:border-amber-400/60 tabular-nums"
                />
                {parsedCustomCoins >= 10 && (
                  <span className="text-xs font-bold text-amber-300 tabular-nums whitespace-nowrap">
                    {formatPkr(calculateCoinPricePkr(parsedCustomCoins))}
                  </span>
                )}
              </div>
            </div>

            {/* Payment Methods Section — Online Methods Visible But Disabled */}
            <SectionLabel title="Payment Methods" />
            <div className="border-t border-white/[0.06]">
              {/* Active Official WhatsApp Recharge */}
              <div className="px-4 py-3.5 flex items-center justify-between gap-3 border-b border-white/[0.06] bg-emerald-500/[0.05]">
                <div className="flex items-center gap-3 min-w-0">
                  <MessageCircle className="w-5 h-5 text-emerald-400 shrink-0" />
                  <div className="min-w-0">
                    <p className="text-[14px] font-semibold text-white truncate">
                      {rechargeWaConfig.label || 'WhatsApp Official Recharge'}
                    </p>
                    <p className="text-[11px] text-zinc-400 truncate">
                      {parsedWaContact.isValid
                        ? `${parsedWaContact.display} · Pay & send slip on WhatsApp`
                        : 'Manual coin recharge via Official WhatsApp Desk'}
                    </p>
                  </div>
                </div>
                <span className="text-[11px] font-semibold text-emerald-400 shrink-0">Active</span>
              </div>

              {/* Disabled Online Payment Gateways (Visible & Non-Selectable) */}
              {(
                [
                  { id: 'easypaisa', name: 'EasyPaisa', subtitle: 'Automated online checkout' },
                  { id: 'jazzcash', name: 'JazzCash', subtitle: 'Automated online checkout' },
                  { id: 'bank', name: 'Bank Transfer', subtitle: 'Automated online checkout' },
                ] as const
              ).map((method) => (
                <button
                  key={method.id}
                  type="button"
                  disabled
                  aria-disabled="true"
                  className="w-full px-4 py-3 flex items-center justify-between gap-3 border-b border-white/[0.06] opacity-45 cursor-not-allowed text-left"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <Lock className="w-4 h-4 text-zinc-500 shrink-0" />
                    <div className="min-w-0">
                      <p className="text-[13px] font-medium text-zinc-300 truncate">{method.name}</p>
                      <p className="text-[11px] text-zinc-500 truncate">{method.subtitle}</p>
                    </div>
                  </div>
                  <span className="text-[11px] font-medium text-zinc-500 shrink-0">Unavailable</span>
                </button>
              ))}
            </div>

            {/* Inline Feedback */}
            {purchaseError && (
              <div className="px-4 py-3 border-b border-white/[0.06] bg-rose-500/10 flex items-start gap-2 text-xs text-rose-300">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{purchaseError}</span>
              </div>
            )}
            {purchaseSuccess && (
              <div className="px-4 py-3 border-b border-white/[0.06] bg-emerald-500/10 flex items-start gap-2 text-xs text-emerald-300">
                <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{purchaseSuccess}</span>
              </div>
            )}

            {/* Buy Now CTA Bar */}
            <div className="px-4 py-4 border-b border-white/[0.06]">
              <div className="flex items-center justify-between text-xs text-zinc-400 mb-3">
                <span>
                  Selected:{' '}
                  <strong className="text-white tabular-nums">
                    {effectivePurchaseCoins.toLocaleString()} Coins
                    {effectivePurchaseBonus > 0 ? ` + ${effectivePurchaseBonus.toLocaleString()} bonus` : ''}
                  </strong>
                </span>
                <span className="text-white font-bold tabular-nums">
                  {formatPkr(effectivePurchasePkr)}
                </span>
              </div>
              <button
                type="button"
                onClick={handleOpenBuyNow}
                className="w-full h-12 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm flex items-center justify-center gap-2 active:scale-[0.99] transition cursor-pointer"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Buy Now · {formatPkr(effectivePurchasePkr)}</span>
              </button>
            </div>

            {/* My Coin Purchase Orders (Clean Divider Rows) */}
            {myPurchaseOrders.length > 0 && (
              <div>
                <SectionLabel
                  title="My Coin Orders"
                  rightText={`${myPurchaseOrders.length} total`}
                />
                <div className="border-t border-white/[0.06]">
                  {myPurchaseOrders.slice(0, 12).map((order) => (
                    <div
                      key={order.id}
                      className="px-4 py-3.5 flex items-center justify-between gap-3 border-b border-white/[0.06]"
                    >
                      <div className="min-w-0">
                        <p className="text-[13px] font-semibold text-white tabular-nums truncate">
                          {Number(order.coins || 0).toLocaleString()} Coins
                          {Number(order.bonusCoins || 0) > 0 && (
                            <span className="text-emerald-400 font-medium">
                              {' '}
                              +{Number(order.bonusCoins).toLocaleString()}
                            </span>
                          )}
                        </p>
                        <p className="text-[11px] text-zinc-500 tabular-nums mt-0.5 truncate">
                          #{order.id.slice(-6).toUpperCase()} · {formatPkr(Number(order.totalPkr || 0))} ·{' '}
                          {order.createdAt ? new Date(order.createdAt).toLocaleDateString() : ''}
                        </p>
                        {order.status === 'rejected' && order.rejectedReason && (
                          <p className="text-[11px] text-rose-400 mt-0.5 truncate">
                            {order.rejectedReason}
                          </p>
                        )}
                      </div>

                      <span
                        className={`text-[11px] font-semibold shrink-0 capitalize ${
                          order.status === 'approved'
                            ? 'text-emerald-400'
                            : order.status === 'rejected'
                            ? 'text-rose-400'
                            : 'text-amber-400'
                        }`}
                      >
                        {order.status === 'pending' ? 'Pending Approval' : order.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* ====================================================================
            TAB 2: WITHDRAW EARNINGS (CLEAN FULL-WIDTH DIVIDER LAYOUT)
           ==================================================================== */}
        {activeTab === 'withdraw' && (
          <div>
            {/* KYC Verification Row */}
            <button
              type="button"
              onClick={() => setCurrentScreen('kyc_verification')}
              className="w-full px-4 py-3.5 flex items-center justify-between gap-3 border-b border-white/[0.06] active:bg-white/[0.03] transition-colors cursor-pointer text-left"
            >
              <div className="flex items-center gap-3 min-w-0">
                <ShieldCheck
                  className={`w-5 h-5 shrink-0 ${
                    isKycApproved ? 'text-emerald-400' : 'text-amber-400'
                  }`}
                />
                <div className="min-w-0">
                  <p className="text-[13px] font-semibold text-white">
                    KYC Verification · {kycStatusMeta.label}
                  </p>
                  <p className="text-[11px] text-zinc-400 truncate">
                    {isKycApproved
                      ? 'Verified account — withdrawals enabled.'
                      : 'Complete KYC verification to unlock PKR payouts.'}
                  </p>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-zinc-500 shrink-0" />
            </button>

            {/* Active Pending Hold Rows */}
            {activePendingWithdrawals.length > 0 && (
              <div>
                <SectionLabel
                  title="Locked On Hold"
                  rightText={`${effectiveHeldDiamonds.toLocaleString()} 💎 (${formatPkr(heldDiamondsPkrValue)})`}
                />
                <div className="border-t border-white/[0.06]">
                  {activePendingWithdrawals.map((req) => {
                    const meta = getWithdrawalStatusMeta(req.status);
                    const isCancelling = cancellingWithdrawId === req.id;
                    return (
                      <div
                        key={req.id}
                        className="px-4 py-3.5 flex items-center justify-between gap-3 border-b border-white/[0.06]"
                      >
                        <div className="min-w-0">
                          <p className="text-[13px] font-semibold text-white tabular-nums">
                            {Number(req.amountDiamonds || 0).toLocaleString()} 💎 ·{' '}
                            {formatPkr(Number(req.amountPkr || 0))}
                          </p>
                          <p className="text-[11px] text-zinc-500 mt-0.5 truncate">
                            {WITHDRAWAL_METHOD_LABELS[req.paymentMethod] || req.paymentMethod} ·{' '}
                            {meta.label}
                          </p>
                        </div>

                        {req.status === 'pending' ? (
                          <button
                            type="button"
                            disabled={isCancelling}
                            onClick={() => handleCancelPendingFromWallet(req.id)}
                            className="h-8 px-3 rounded-lg bg-white/[0.07] hover:bg-white/[0.12] text-xs font-semibold text-amber-300 disabled:opacity-50 shrink-0 cursor-pointer"
                          >
                            {isCancelling ? 'Releasing...' : 'Cancel & Release'}
                          </button>
                        ) : (
                          <span className="text-[11px] font-semibold text-amber-400 shrink-0">
                            {meta.label}
                          </span>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Withdrawal Form */}
            <form onSubmit={handleSubmitWithdrawal}>
              <SectionLabel
                title="Withdraw Diamonds to PKR"
                rightText={`Min ${MIN_WITHDRAWAL_DIAMONDS.toLocaleString()} 💎 = ${formatPkr(MIN_WITHDRAWAL_PKR)}`}
              />

              <div className="border-t border-white/[0.06]">
                {/* Amount Inputs */}
                <div className="px-4 py-4 border-b border-white/[0.06] space-y-3">
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] text-zinc-400 mb-1">Diamonds (💎)</label>
                      <input
                        type="number"
                        min={0}
                        inputMode="numeric"
                        value={withdrawDiamondsAmount || ''}
                        onChange={(e) => {
                          setWithdrawDiamondsAmount(Math.max(0, Math.floor(Number(e.target.value) || 0)));
                          setWithdrawError(null);
                        }}
                        className="w-full h-11 px-3 rounded-xl bg-white/[0.05] border border-white/[0.1] text-sm font-bold text-white tabular-nums focus:outline-none focus:border-cyan-400/60"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] text-zinc-400 mb-1">Payout (PKR)</label>
                      <input
                        type="number"
                        min={0}
                        inputMode="decimal"
                        value={estimatedPkrPayout || ''}
                        onChange={(e) => {
                          const pkr = Math.max(0, Number(e.target.value) || 0);
                          setWithdrawDiamondsAmount(calculateDiamondsFromPkr(pkr));
                          setWithdrawError(null);
                        }}
                        className="w-full h-11 px-3 rounded-xl bg-white/[0.05] border border-white/[0.1] text-sm font-bold text-emerald-300 tabular-nums focus:outline-none focus:border-emerald-400/60"
                      />
                    </div>
                  </div>

                  {/* Quick Presets */}
                  <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
                    {withdrawPresets.map((p) => (
                      <button
                        key={p.label}
                        type="button"
                        onClick={() => {
                          setWithdrawDiamondsAmount(p.value);
                          setWithdrawError(null);
                        }}
                        className={`h-8 px-3 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition cursor-pointer ${
                          safeWithdrawDiamonds === p.value && p.value > 0
                            ? 'bg-cyan-500 text-slate-950'
                            : 'bg-white/[0.06] text-zinc-300'
                        }`}
                      >
                        {p.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Payout Method Row */}
                <div className="px-4 py-3.5 border-b border-white/[0.06] space-y-2.5">
                  <span className="block text-[11px] font-medium text-zinc-400">Payout Channel</span>
                  <div className="grid grid-cols-3 gap-2">
                    {(['JazzCash', 'EasyPaisa', 'Bank'] as const).map((m) => (
                      <button
                        key={m}
                        type="button"
                        onClick={() => setWithdrawMethod(m)}
                        className={`h-10 rounded-xl text-xs font-semibold transition cursor-pointer ${
                          withdrawMethod === m
                            ? 'bg-white text-black'
                            : 'bg-white/[0.05] text-zinc-300 border border-white/[0.08]'
                        }`}
                      >
                        {m}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Bank Name (if Bank) */}
                {withdrawMethod === 'Bank' && (
                  <div className="px-4 py-3.5 border-b border-white/[0.06] space-y-2.5">
                    <div>
                      <label className="block text-[11px] text-zinc-400 mb-1">Bank Name</label>
                      <select
                        value={bankName}
                        onChange={(e) => setBankName(e.target.value)}
                        className="w-full h-11 px-3 rounded-xl bg-[#151226] border border-white/[0.1] text-sm text-white focus:outline-none focus:border-cyan-400/60"
                      >
                        {PAKISTANI_BANKS.map((bank) => (
                          <option key={bank} value={bank}>
                            {bank}
                          </option>
                        ))}
                      </select>
                    </div>
                    {bankName === 'Other / Custom Bank' && (
                      <input
                        type="text"
                        value={customBankName}
                        onChange={(e) => setCustomBankName(e.target.value)}
                        placeholder="Enter bank name"
                        className="w-full h-11 px-3 rounded-xl bg-white/[0.05] border border-white/[0.1] text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-cyan-400/60"
                      />
                    )}
                    <input
                      type="text"
                      value={branchCity}
                      onChange={(e) => setBranchCity(e.target.value)}
                      placeholder="Branch / City (optional)"
                      className="w-full h-11 px-3 rounded-xl bg-white/[0.05] border border-white/[0.1] text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-cyan-400/60"
                    />
                  </div>
                )}

                {/* Beneficiary Fields */}
                <div className="px-4 py-3.5 border-b border-white/[0.06] space-y-2.5">
                  <div>
                    <label className="block text-[11px] text-zinc-400 mb-1">
                      Account Holder Name
                    </label>
                    <input
                      type="text"
                      value={accountTitle}
                      onChange={(e) => setAccountTitle(e.target.value)}
                      placeholder="Full name as on account"
                      className="w-full h-11 px-3 rounded-xl bg-white/[0.05] border border-white/[0.1] text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-cyan-400/60"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] text-zinc-400 mb-1">
                      {withdrawMethod === 'Bank'
                        ? 'Bank Account Number / IBAN'
                        : `${withdrawMethod} Mobile Number`}
                    </label>
                    <input
                      type="text"
                      value={accountNumber}
                      onChange={(e) => setAccountNumber(e.target.value)}
                      placeholder={
                        withdrawMethod === 'Bank' ? 'PK00XXXX0000000000000000' : '03001234567'
                      }
                      className="w-full h-11 px-3 rounded-xl bg-white/[0.05] border border-white/[0.1] text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-cyan-400/60"
                    />
                  </div>
                </div>
              </div>

              {withdrawError && (
                <div className="px-4 py-3 border-b border-white/[0.06] bg-rose-500/10 flex items-start gap-2 text-xs text-rose-300">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{withdrawError}</span>
                </div>
              )}
              {withdrawSuccess && (
                <div className="px-4 py-3 border-b border-white/[0.06] bg-emerald-500/10 flex items-start gap-2 text-xs text-emerald-300">
                  <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{withdrawSuccess}</span>
                </div>
              )}

              <div className="px-4 py-4 border-b border-white/[0.06]">
                <button
                  type="submit"
                  disabled={isProcessingWithdraw || !isKycApproved || !isEligibleForWithdraw}
                  className="w-full h-12 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-sm disabled:opacity-40 transition cursor-pointer"
                >
                  {isProcessingWithdraw
                    ? 'Submitting Withdrawal...'
                    : `Withdraw ${formatPkr(estimatedPkrPayout)}`}
                </button>
                <p className="mt-2 text-[11px] text-zinc-500 text-center">
                  1 💎 = Rs. {DIAMOND_RATE_PKR.toFixed(2)} PKR · Requested diamonds lock on hold until paid or rejected.
                </p>
              </div>
            </form>

            {/* Recent Withdrawals Divider List */}
            {myWithdrawals.length > 0 && (
              <div>
                <SectionLabel
                  title="Withdrawal History"
                  rightText={`${myWithdrawals.length} requests`}
                />
                <div className="border-t border-white/[0.06]">
                  {myWithdrawals.slice(0, 10).map((w) => {
                    const meta = getWithdrawalStatusMeta(w.status);
                    return (
                      <div
                        key={w.id}
                        className="px-4 py-3.5 flex items-center justify-between gap-3 border-b border-white/[0.06]"
                      >
                        <div className="min-w-0">
                          <p className="text-[13px] font-semibold text-white tabular-nums">
                            {formatPkr(Number(w.amountPkr || 0))}{' '}
                            <span className="text-zinc-400 font-normal">
                              ({Number(w.amountDiamonds || 0).toLocaleString()} 💎)
                            </span>
                          </p>
                          <p className="text-[11px] text-zinc-500 mt-0.5 truncate">
                            {WITHDRAWAL_METHOD_LABELS[w.paymentMethod] || w.paymentMethod} ·{' '}
                            {w.createdAt ? new Date(w.createdAt).toLocaleDateString() : ''}
                          </p>
                        </div>
                        <span
                          className={`text-[11px] font-semibold shrink-0 ${
                            w.status === 'paid'
                              ? 'text-emerald-400'
                              : w.status === 'rejected' || w.status === 'cancelled'
                              ? 'text-rose-400'
                              : 'text-amber-400'
                          }`}
                        >
                          {meta.label}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        )}

        {/* ====================================================================
            TAB 3: EXCHANGE DIAMONDS TO COINS (1:1 RATE, AVAILABLE ONLY)
           ==================================================================== */}
        {activeTab === 'exchange' && (
          <div>
            <SectionLabel
              title="Convert Diamonds to Coins"
              rightText="1 💎 = 1 Coin"
            />

            <div className="border-t border-white/[0.06]">
              {/* Available vs Held Info Row */}
              <div className="px-4 py-3.5 flex items-center justify-between border-b border-white/[0.06]">
                <span className="text-[13px] text-zinc-400">Available for Exchange</span>
                <span className="text-[14px] font-bold text-white tabular-nums">
                  {diamonds.toLocaleString()} 💎 ({formatPkr(diamondsPkrValue)})
                </span>
              </div>
              {effectiveHeldDiamonds > 0 && (
                <div className="px-4 py-3 flex items-center justify-between border-b border-white/[0.06] bg-amber-500/[0.05]">
                  <span className="text-[12px] text-amber-300 flex items-center gap-1.5">
                    <Lock className="w-3.5 h-3.5 shrink-0" />
                    Held for Pending Withdrawal (Locked)
                  </span>
                  <span className="text-[12px] font-semibold text-amber-300 tabular-nums">
                    {effectiveHeldDiamonds.toLocaleString()} 💎
                  </span>
                </div>
              )}

              {/* Amount Input + Presets */}
              <div className="px-4 py-4 border-b border-white/[0.06] space-y-3">
                <div>
                  <label className="block text-[11px] text-zinc-400 mb-1">
                    Diamonds to Convert (Min {MIN_EXCHANGE_DIAMONDS} 💎)
                  </label>
                  <input
                    type="number"
                    min={0}
                    inputMode="numeric"
                    value={exchangeAmount || ''}
                    onChange={(e) => {
                      setExchangeAmount(Math.max(0, Math.floor(Number(e.target.value) || 0)));
                      setExchangeFeedback(null);
                    }}
                    className="w-full h-11 px-3 rounded-xl bg-white/[0.05] border border-white/[0.1] text-sm font-bold text-white tabular-nums focus:outline-none focus:border-amber-400/60"
                  />
                </div>

                <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
                  {exchangePresets.map((p) => (
                    <button
                      key={p.label}
                      type="button"
                      onClick={() => {
                        setExchangeAmount(p.value);
                        setExchangeFeedback(null);
                      }}
                      className={`h-8 px-3 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition cursor-pointer ${
                        safeExchangeAmount === p.value && p.value > 0
                          ? 'bg-amber-400 text-black'
                          : 'bg-white/[0.06] text-zinc-300'
                      }`}
                    >
                      {p.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Output Preview Row */}
              <div className="px-4 py-3.5 flex items-center justify-between border-b border-white/[0.06]">
                <span className="text-[13px] text-zinc-400">You Will Receive</span>
                <span className="text-[15px] font-bold text-amber-400 tabular-nums">
                  {safeExchangeAmount.toLocaleString()} Coins · {formatPkr(exchangePkrValue)}
                </span>
              </div>
            </div>

            {exchangeFeedback && (
              <div
                className={`px-4 py-3 border-b border-white/[0.06] flex items-start gap-2 text-xs ${
                  exchangeFeedback.isError
                    ? 'bg-rose-500/10 text-rose-300'
                    : 'bg-emerald-500/10 text-emerald-300'
                }`}
              >
                {exchangeFeedback.isError ? (
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                ) : (
                  <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                )}
                <span>{exchangeFeedback.message}</span>
              </div>
            )}

            <div className="px-4 py-4 border-b border-white/[0.06]">
              <button
                type="button"
                disabled={
                  isProcessingExchange ||
                  safeExchangeAmount < MIN_EXCHANGE_DIAMONDS ||
                  diamonds < safeExchangeAmount
                }
                onClick={handleExecuteExchange}
                className="w-full h-12 rounded-xl bg-amber-400 hover:bg-amber-300 text-black font-bold text-sm flex items-center justify-center gap-2 disabled:opacity-40 transition cursor-pointer"
              >
                <Repeat className="w-4 h-4" />
                <span>
                  {isProcessingExchange
                    ? 'Converting...'
                    : `Convert ${safeExchangeAmount.toLocaleString()} 💎 → ${safeExchangeAmount.toLocaleString()} Coins`}
                </span>
              </button>
            </div>
          </div>
        )}

        {/* ====================================================================
            TAB 4: RECORDS (CLEAN FULL-WIDTH TRANSACTION ROWS)
           ==================================================================== */}
        {activeTab === 'history' && (
          <div>
            {/* Filter Strip */}
            <div className="px-4 py-3 flex items-center gap-1.5 overflow-x-auto no-scrollbar border-b border-white/[0.06]">
              {(
                [
                  { id: 'all', label: 'All' },
                  { id: 'recharge', label: 'Top Up' },
                  { id: 'withdrawal', label: 'Withdrawals' },
                  { id: 'gift_received', label: 'Gifts' },
                  { id: 'reward', label: 'Rewards' },
                ] as const
              ).map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setHistoryFilter(f.id)}
                  className={`h-8 px-3 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition cursor-pointer ${
                    historyFilter === f.id
                      ? 'bg-white text-black'
                      : 'bg-white/[0.06] text-zinc-400'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>

            {filteredTransactions.length === 0 ? (
              <div className="px-4 py-14 text-center">
                <History className="w-7 h-7 text-zinc-600 mx-auto mb-2" />
                <p className="text-sm font-medium text-zinc-400">No wallet records yet</p>
                <p className="text-xs text-zinc-600 mt-1">
                  Your coin top-ups, gifts, exchanges, and payouts appear here.
                </p>
              </div>
            ) : (
              <div>
                {filteredTransactions.map((tx) => {
                  const isCredit = tx.amount > 0;
                  return (
                    <div
                      key={tx.id}
                      className="px-4 py-3.5 flex items-center justify-between gap-3 border-b border-white/[0.06]"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span
                          className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                            isCredit
                              ? 'bg-emerald-500/15 text-emerald-400'
                              : 'bg-rose-500/15 text-rose-400'
                          }`}
                        >
                          {isCredit ? (
                            <ArrowDownLeft className="w-4 h-4" />
                          ) : (
                            <ArrowUpRight className="w-4 h-4" />
                          )}
                        </span>
                        <div className="min-w-0">
                          <p className="text-[13px] font-medium text-zinc-100 truncate">
                            {tx.title}
                          </p>
                          <p className="text-[11px] text-zinc-500 mt-0.5 flex items-center gap-1.5">
                            <Clock className="w-3 h-3 shrink-0" />
                            <span>{tx.date}</span>
                            <span>·</span>
                            <span className="capitalize">{tx.status}</span>
                          </p>
                        </div>
                      </div>

                      <span
                        className={`text-[13px] font-bold tabular-nums shrink-0 ${
                          isCredit ? 'text-emerald-400' : 'text-zinc-200'
                        }`}
                      >
                        {isCredit ? '+' : ''}
                        {tx.amount.toLocaleString()} {tx.currency === 'diamonds' ? '💎' : 'Coins'}
                      </span>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>

      {/* ====================================================================
          WHATSAPP COIN PURCHASE CONFIRMATION SHEET
         ==================================================================== */}
      {showWhatsAppSheet && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-end sm:items-center justify-center">
          <div className="w-full max-w-md bg-[#120E20] border-t sm:border border-white/10 sm:rounded-2xl rounded-t-2xl overflow-hidden">
            {/* Sheet Header */}
            <div className="px-4 py-3.5 border-b border-white/[0.08] flex items-center justify-between">
              <div className="flex items-center gap-2">
                <MessageCircle className="w-5 h-5 text-emerald-400" />
                <h3 className="text-sm font-bold text-white">WhatsApp Coin Purchase</h3>
              </div>
              <button
                type="button"
                onClick={() => setShowWhatsAppSheet(false)}
                className="w-8 h-8 rounded-full flex items-center justify-center text-zinc-400 hover:text-white cursor-pointer"
                aria-label="Close"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Order Summary Divider Rows */}
            <div className="divide-y divide-white/[0.06] text-xs">
              <div className="px-4 py-3 flex items-center justify-between">
                <span className="text-zinc-400">Package</span>
                <span className="font-bold text-white tabular-nums">
                  {effectivePurchaseCoins.toLocaleString()} Coins
                  {effectivePurchaseBonus > 0 ? ` + ${effectivePurchaseBonus.toLocaleString()} bonus` : ''}
                </span>
              </div>
              <div className="px-4 py-3 flex items-center justify-between">
                <span className="text-zinc-400">Total Payable</span>
                <span className="font-bold text-emerald-400 tabular-nums text-sm">
                  {formatPkr(effectivePurchasePkr)}
                </span>
              </div>
              <div className="px-4 py-3 flex items-center justify-between">
                <span className="text-zinc-400">Your User ID</span>
                <span className="font-semibold text-amber-300 tabular-nums">
                  {currentUser.uniqueId}
                </span>
              </div>
              <div className="px-4 py-3 flex items-center justify-between">
                <span className="text-zinc-400">Official WhatsApp</span>
                <span className="font-semibold text-white tabular-nums">
                  {parsedWaContact.isValid ? parsedWaContact.display : 'Not configured yet'}
                </span>
              </div>
            </div>

            {/* Instructions */}
            <div className="px-4 py-3.5 border-t border-white/[0.06] bg-white/[0.02] space-y-1.5 text-[11px] text-zinc-300">
              <p className="font-semibold text-white">How to complete your top-up:</p>
              <p>1. Tap Continue on WhatsApp — your order & User ID will be pre-filled.</p>
              <p>2. {rechargeWaConfig.note}</p>
              <p>3. Once Admin approves your payment slip, coins are credited instantly.</p>
            </div>

            {purchaseError && (
              <div className="px-4 py-2.5 bg-rose-500/10 border-t border-rose-500/20 text-xs text-rose-300 flex items-start gap-2">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{purchaseError}</span>
              </div>
            )}

            {/* Action Buttons */}
            <div className="p-4 border-t border-white/[0.08] space-y-2">
              {lastCreatedOrder ? (
                <>
                  <button
                    type="button"
                    onClick={() => {
                      const url = buildWhatsAppUrl(
                        rechargeWaConfig.whatsAppNumber,
                        buildOrderWhatsAppMessage(lastCreatedOrder.id)
                      );
                      if (url) openExternalWhatsApp(url);
                    }}
                    className="w-full h-11 rounded-xl bg-emerald-500 text-slate-950 font-bold text-sm flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <ExternalLink className="w-4 h-4" />
                    <span>Open WhatsApp Again (#{lastCreatedOrder.id.slice(-6).toUpperCase()})</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowWhatsAppSheet(false)}
                    className="w-full h-10 rounded-xl bg-white/[0.06] text-zinc-200 text-xs font-semibold cursor-pointer"
                  >
                    Done
                  </button>
                </>
              ) : (
                <button
                  type="button"
                  disabled={isSubmittingPurchase || !parsedWaContact.isValid}
                  onClick={handleContinueOnWhatsApp}
                  className="w-full h-12 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm flex items-center justify-center gap-2 disabled:opacity-45 transition cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>
                    {isSubmittingPurchase
                      ? 'Creating Order...'
                      : parsedWaContact.isValid
                      ? 'Continue on WhatsApp'
                      : 'WhatsApp Number Pending Setup'}
                  </span>
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
