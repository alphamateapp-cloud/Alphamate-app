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
  submitCoinPurchaseOrderFirestore,
  subscribeToMyCoinPurchaseOrders,
  type CoinPurchaseOrderRecord,
} from '../services/firebase';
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
  CreditCard,
  ChevronRight,
  CheckCircle2,
  History,
  Sparkles,
  ArrowDownLeft,
  ArrowUpRight,
  Repeat,
  AlertCircle,
  Building2,
  Lock,
  Wallet,
  Zap,
  Info,
  Clock,
} from 'lucide-react';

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
    giftTransactions,
    simulateDemoHostGift,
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

  // PKR Coin Purchase state (Official unified rate: Rs. 2.50 per coin)
  const [selectedPackage, setSelectedPackage] = useState<{
    coins: number;
    pricePkr: number;
    bonus: number;
    popular?: boolean;
    bestValue?: boolean;
  }>({
    coins: 1000,
    pricePkr: calculateCoinPricePkr(1000),
    bonus: 50,
    popular: true,
  });
  const [customCoinsInput, setCustomCoinsInput] = useState<string>('');
  const [paymentMethod, setPaymentMethod] = useState<'EasyPaisa' | 'JazzCash' | 'Bank Transfer'>('EasyPaisa');
  const [payerNumber, setPayerNumber] = useState('');
  const [payerName, setPayerName] = useState(currentUser.displayName || '');
  const [payerBankName, setPayerBankName] = useState('Meezan Bank Limited');
  const [payerTrxId, setPayerTrxId] = useState('');
  const [isSubmittingPurchase, setIsSubmittingPurchase] = useState(false);
  const [purchaseError, setPurchaseError] = useState<string | null>(null);
  const [purchaseSuccess, setPurchaseSuccess] = useState<string | null>(null);
  const [myPurchaseOrders, setMyPurchaseOrders] = useState<CoinPurchaseOrderRecord[]>([]);
  const [showCheckoutModal, setShowCheckoutModal] = useState(false);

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

  // Exchange Diamonds to Coins state (1 Diamond = 1 Coin, both Rs. 2.50 PKR)
  const [exchangeAmount, setExchangeAmount] = useState<number>(100);
  const [isProcessingExchange, setIsProcessingExchange] = useState(false);
  const [exchangeFeedback, setExchangeFeedback] = useState<{ message: string; isError: boolean } | null>(null);

  // Global toast
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const coinPackages = [
    { coins: 100, pricePkr: calculateCoinPricePkr(100), bonus: 0 },
    { coins: 500, pricePkr: calculateCoinPricePkr(500), bonus: 15 },
    { coins: 1000, pricePkr: calculateCoinPricePkr(1000), bonus: 50, popular: true },
    { coins: 2500, pricePkr: calculateCoinPricePkr(2500), bonus: 150 },
    { coins: 5000, pricePkr: calculateCoinPricePkr(5000), bonus: 400, bestValue: true },
    { coins: 10000, pricePkr: calculateCoinPricePkr(10000), bonus: 1000 },
  ];

  const effectivePurchaseCoins = (() => {
    const parsedCustom = Math.floor(Number(customCoinsInput) || 0);
    return parsedCustom >= 10 ? parsedCustom : selectedPackage.coins;
  })();
  const effectivePurchaseBonus =
    Math.floor(Number(customCoinsInput) || 0) >= 10 ? 0 : selectedPackage.bonus;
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
  const totalEarningsDiamonds = Math.max(0, diamonds) + effectiveHeldDiamonds;
  const totalEarningsPkrValue = calculateDiamondValuePkr(totalEarningsDiamonds);

  const isEligibleForWithdraw = diamonds >= MIN_WITHDRAWAL_DIAMONDS;
  const safeWithdrawDiamonds = Math.max(0, Math.floor(Number(withdrawDiamondsAmount) || 0));
  const estimatedPkrPayout = calculateDiamondValuePkr(safeWithdrawDiamonds);

  const safeExchangeAmount = Math.max(0, Math.floor(Number(exchangeAmount) || 0));
  const exchangePkrValue = calculateDiamondValuePkr(safeExchangeAmount);

  const handleCheckout = () => {
    setPurchaseError(null);
    setPurchaseSuccess(null);
    setShowCheckoutModal(true);
  };

  const handleSubmitCoinPurchase = async (e: React.FormEvent) => {
    e.preventDefault();
    setPurchaseError(null);
    setPurchaseSuccess(null);

    if (effectivePurchaseCoins < 10) {
      setPurchaseError('Minimum purchase is 10 Coins (Rs. 25).');
      return;
    }
    if (!payerNumber.trim() || payerNumber.trim().length < 7) {
      setPurchaseError(
        paymentMethod === 'Bank Transfer'
          ? 'Please enter your Bank Account Number or IBAN.'
          : `Please enter your ${paymentMethod} mobile number (e.g. 03001234567).`
      );
      return;
    }
    if (!payerName.trim()) {
      setPurchaseError('Please enter the Account Holder Name.');
      return;
    }

    setIsSubmittingPurchase(true);
    try {
      const order = await submitCoinPurchaseOrderFirestore({
        coins: effectivePurchaseCoins,
        bonusCoins: effectivePurchaseBonus,
        ratePerCoinPkr: COIN_RATE_PKR,
        totalPkr: effectivePurchasePkr,
        paymentMethod,
        paymentNumber: payerNumber.trim(),
        accountHolderName: payerName.trim(),
        bankName: paymentMethod === 'Bank Transfer' ? payerBankName : undefined,
        transactionReference: payerTrxId.trim() || undefined,
        userDisplayName: currentUser.displayName,
        userUniqueId: currentUser.uniqueId,
      });
      setMyPurchaseOrders((prev) => [order, ...prev.filter((x) => x.id !== order.id)]);
      setPurchaseSuccess(
        `Order #${order.id.slice(-6).toUpperCase()} submitted for ${formatGiftNumber(
          effectivePurchaseCoins
        )} Coins (${formatPkr(effectivePurchasePkr)}) via ${paymentMethod}! Coins will be credited once verified.`
      );
      setPayerTrxId('');
      showToast(`Coin order submitted (${formatPkr(effectivePurchasePkr)})!`);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Could not submit coin purchase order.';
      setPurchaseError(msg);
    } finally {
      setIsSubmittingPurchase(false);
    }
  };

  const approvedCoinSellerStock = officialCoinSellerProfiles.reduce(
    (sum, a) => sum + (a.agencyBalance || 0),
    0
  );
  const hasApprovedCoinSellers = officialCoinSellerProfiles.length > 0;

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
      // Immediately lock held diamonds in local state so they cannot be exchanged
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
      const msg = `Cancelled request — ${res.refundedDiamonds.toLocaleString()} 💎 (${formatPkr(
        calculateDiamondValuePkr(res.refundedDiamonds)
      )}) returned to your Available balance for exchange or withdrawal.`;
      setWithdrawSuccess(msg);
      showToast(`${res.refundedDiamonds.toLocaleString()} 💎 released back to Available!`);
    } catch (err: any) {
      setWithdrawError(err?.message || 'Unable to cancel this pending withdrawal.');
    } finally {
      setCancellingWithdrawId(null);
    }
  };

  // Exchange Diamonds to Coins Handler (1 Diamond = 1 Coin, Rs. 2.50 PKR each — Strictly Available Non-Held Balance Only)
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
            ? `Cannot exchange locked withdrawal diamonds. Available for exchange: ${diamonds.toLocaleString()} 💎 (${effectiveHeldDiamonds.toLocaleString()} 💎 are currently on hold for pending withdrawal).`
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

  // Filtered transactions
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
    { label: '400 💎', sub: 'Rs. 1,000', value: 400 },
    { label: '1,000 💎', sub: 'Rs. 2,500', value: 1000 },
    { label: '2,000 💎', sub: 'Rs. 5,000', value: 2000 },
    { label: '4,000 💎', sub: 'Rs. 10,000', value: 4000 },
    { label: 'All 💎', sub: formatPkr(diamondsPkrValue), value: diamonds },
  ];

  const exchangePresets = [
    { label: '50 💎', sub: 'Rs. 125', value: 50 },
    { label: '100 💎', sub: 'Rs. 250', value: 100 },
    { label: '500 💎', sub: 'Rs. 1,250', value: 500 },
    { label: 'All 💎', sub: formatPkr(diamondsPkrValue), value: diamonds },
  ];

  return (
    <div
      ref={scrollContainerRef}
      className="relative w-full h-full min-h-screen pb-32 bg-[#09070F] text-white overflow-y-auto select-none"
    >
      <PullToRefresh
        scrollContainerRef={scrollContainerRef}
        label="Refreshing wallet..."
        onRefresh={() => refreshScope('wallet')}
      />

      {/* Toast Feedback */}
      {toastMessage && (
        <div className="fixed top-14 left-1/2 -translate-x-1/2 z-50 max-w-[92vw] px-4 py-2.5 rounded-2xl bg-[#1E0F36]/95 border border-[#A855F7]/40 text-white text-xs font-bold shadow-2xl backdrop-blur-md flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span className="truncate">{toastMessage}</span>
        </div>
      )}

      {/* Top Header Bar */}
      <div className="sticky top-0 z-30 w-full bg-[#0E061B]/95 backdrop-blur-xl border-b border-[#A855F7]/20 px-4 py-3 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2.5 min-w-0">
          <button
            type="button"
            onClick={navigateBack}
            className="w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-zinc-300 hover:text-white transition-colors cursor-pointer shrink-0"
            aria-label="Go back"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div className="min-w-0">
            <h1 className="text-sm sm:text-base font-black text-white truncate">Alpha Wallet</h1>
            <p className="text-[11px] text-zinc-400 truncate">1 Coin = 1 💎 = Rs. {COIN_RATE_PKR.toFixed(2)} PKR</p>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <RefreshScopeButton scope="wallet" compact title="Refresh wallet balances" />
          <div className="hidden xs:flex sm:flex items-center gap-1 text-[11px] text-emerald-300 font-semibold whitespace-nowrap">
            <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
            <span>Secured</span>
          </div>
        </div>
      </div>

      {/* Main Responsive Content Container */}
      <div className="w-full max-w-3xl mx-auto">
        {/* Dual Balance Hero Section */}
        <div className="p-4 space-y-3">
          <div className="relative rounded-3xl p-4 sm:p-5 overflow-hidden bg-gradient-to-b from-[#230D42] via-[#16082C] to-[#0D041A] border border-[#A855F7]/35 shadow-2xl shadow-[#7928CA]/20">
            <div className="absolute -top-12 -right-12 w-36 h-36 rounded-full bg-[#EC4899]/20 blur-3xl pointer-events-none" />
            <div className="absolute -bottom-12 -left-12 w-36 h-36 rounded-full bg-[#7928CA]/25 blur-3xl pointer-events-none" />

            {/* Header Row */}
            <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 mb-3.5">
              <span className="text-xs font-bold text-purple-200 flex items-center gap-1.5 min-w-0">
                <Wallet className="w-4 h-4 text-amber-400 shrink-0" />
                <span className="truncate">Treasury Balances</span>
              </span>
              <span className="text-[11px] font-mono font-bold text-amber-300 whitespace-nowrap tabular-nums">
                1 Coin = 1 💎 = Rs. {COIN_RATE_PKR.toFixed(2)}
              </span>
            </div>

            {/* Two Main Balance Cards — Clean Single Action Button Per Card (Zero Crowding/Overlap) */}
            <div className="relative z-10 grid grid-cols-2 gap-3">
              {/* Card 1: Gifting Coins Wallet */}
              <div className="p-3.5 rounded-2xl bg-black/45 border border-amber-400/30 backdrop-blur-md flex flex-col justify-between min-w-0">
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5 mb-1.5 min-w-0">
                    <div className="w-6 h-6 rounded-full bg-amber-400 flex items-center justify-center text-black shrink-0">
                      <Coins className="w-3.5 h-3.5 fill-current text-black" />
                    </div>
                    <span className="text-xs font-bold text-amber-300 truncate">Coins</span>
                  </div>

                  <div className="text-xl sm:text-2xl font-black font-mono tabular-nums text-white tracking-tight truncate">
                    {formatGiftNumber(coins)}
                  </div>
                  <div className="text-[11px] font-mono tabular-nums text-amber-200/90 font-semibold mt-0.5 truncate">
                    ≈ {formatPkr(coinsPkrValue)}
                  </div>
                  <p className="text-[10px] text-zinc-400 mt-0.5 truncate">
                    Gifting Wallet · Rs. {COIN_RATE_PKR.toFixed(2)}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setActiveTab('recharge')}
                  className="mt-3 w-full min-h-[42px] px-3 py-2 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 text-black font-black text-xs shadow cursor-pointer hover:brightness-110 active:scale-[0.98] transition-all flex items-center justify-center gap-1.5 whitespace-nowrap"
                >
                  <Zap className="w-3.5 h-3.5 fill-current shrink-0" />
                  <span className="truncate">Buy Coins</span>
                </button>
              </div>

              {/* Card 2: Earnings Diamonds Wallet */}
              <div className="p-3.5 rounded-2xl bg-black/45 border border-[#EC4899]/35 backdrop-blur-md flex flex-col justify-between min-w-0">
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5 mb-1.5 min-w-0">
                    <div className="w-6 h-6 rounded-full bg-gradient-to-r from-[#7928CA] to-[#EC4899] flex items-center justify-center text-white shrink-0">
                      <span className="text-xs leading-none">💎</span>
                    </div>
                    <span className="text-xs font-bold text-pink-300 truncate">Earnings</span>
                  </div>

                  <div className="text-xl sm:text-2xl font-black font-mono tabular-nums text-[#EC4899] tracking-tight truncate">
                    {formatGiftNumber(diamonds)}
                  </div>
                  <div className="text-[11px] font-mono tabular-nums text-emerald-400 font-bold mt-0.5 truncate">
                    Available · {formatPkr(diamondsPkrValue)}
                  </div>

                  {effectiveHeldDiamonds > 0 ? (
                    <div className="mt-1 flex items-center gap-1 text-[10px] font-mono tabular-nums text-amber-300 font-semibold truncate">
                      <Lock className="w-3 h-3 shrink-0" />
                      <span className="truncate">
                        {formatGiftNumber(effectiveHeldDiamonds)} 💎 ({formatPkr(heldDiamondsPkrValue)}) on hold
                      </span>
                    </div>
                  ) : (
                    <p className="text-[10px] text-zinc-400 mt-0.5 truncate">
                      1,000 💎 = Rs. 2,500 · Rs. {DIAMOND_RATE_PKR.toFixed(2)}/💎
                    </p>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => setActiveTab('withdraw')}
                  className="mt-3 w-full min-h-[42px] px-3 py-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-black text-xs shadow cursor-pointer hover:brightness-110 active:scale-[0.98] transition-all flex items-center justify-center gap-1.5 whitespace-nowrap"
                >
                  <ArrowDownLeft className="w-3.5 h-3.5 shrink-0" />
                  <span className="truncate">Withdraw</span>
                </button>
              </div>
            </div>

            {/* Dedicated Full-Width Coin Exchange Bar (Clean spacing, zero button overlap) */}
            <div className="relative z-10 mt-3 p-3 rounded-2xl bg-gradient-to-r from-[#7928CA]/35 via-[#A855F7]/20 to-[#EC4899]/35 border border-[#EC4899]/40 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 min-w-0 flex-1">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-400 to-pink-500 text-black flex items-center justify-center shrink-0 shadow">
                  <Repeat className="w-4 h-4 stroke-[2.5]" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-black text-white truncate">
                    Coin Exchange (1 💎 = 1 Coin)
                  </div>
                  <p className="text-[11px] text-purple-200/90 truncate">
                    Exchangeable: {formatGiftNumber(diamonds)} 💎 ({formatPkr(diamondsPkrValue)})
                    {effectiveHeldDiamonds > 0 ? ` · ${formatGiftNumber(effectiveHeldDiamonds)} 💎 locked` : ''}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setActiveTab('exchange')}
                className="min-h-[40px] px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-black text-xs font-black shrink-0 whitespace-nowrap cursor-pointer active:scale-95 transition-all"
              >
                Exchange
              </button>
            </div>
          </div>

          {/* Official Agency Center Banner */}
          <button
            type="button"
            onClick={() => setCurrentScreen('agency_management')}
            className="w-full p-3.5 rounded-2xl bg-gradient-to-r from-[#2B1405] via-[#1B0A2E] to-[#120524] border border-amber-400/35 hover:border-amber-400 transition-all flex items-center justify-between gap-3 shadow-md cursor-pointer group active:scale-[0.99] text-left"
          >
            <div className="flex items-center gap-3 min-w-0 flex-1">
              <div className="w-10 h-10 rounded-xl bg-amber-400/20 text-amber-300 flex items-center justify-center shrink-0 border border-amber-400/30">
                <Building2 className="w-4 h-4" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="text-xs font-black text-white group-hover:text-amber-300 transition-colors truncate">
                  {hasApprovedCoinSellers
                    ? 'Buy Coins from Official Agency'
                    : 'Official Agency Center · Apply'}
                </div>
                <p className="text-[11px] text-zinc-400 truncate mt-0.5">
                  {hasApprovedCoinSellers
                    ? `${officialCoinSellerProfiles.length} Verified · Stock: ${formatGiftNumber(approvedCoinSellerStock)} Coins`
                    : 'Apply for Coin Seller or Host Agency'}
                </p>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-zinc-400 group-hover:text-white shrink-0" />
          </button>

          {/* 60/40 Gift Split Economy Summary Card */}
          <div className="p-4 rounded-2xl bg-[#140929] border border-pink-500/25 space-y-3">
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <h3 className="text-xs font-black text-white flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-pink-400 shrink-0" />
                  <span>60% Host Earnings / 40% App Split</span>
                </h3>
                <p className="text-[11px] text-zinc-400 mt-0.5 leading-relaxed">
                  Every gift deducts <strong className="text-amber-300">40% App Share</strong> and credits{' '}
                  <strong className="text-pink-300">60% Diamonds</strong> (Rs. {DIAMOND_RATE_PKR.toFixed(2)} each) to
                  the recipient&apos;s Earnings Wallet.
                </p>
              </div>
              <span className="text-[11px] font-mono font-black text-pink-300 whitespace-nowrap shrink-0">
                60 / 40
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2 text-center">
              <div className="p-2.5 rounded-xl bg-black/35 border border-white/5 min-w-0">
                <div className="text-[10px] text-zinc-400 truncate">Total Gifts</div>
                <div className="text-xs font-mono tabular-nums font-black text-white truncate mt-0.5">
                  {formatGiftNumber(giftTransactions.reduce((acc, g) => acc + (g.totalCoins || 0), 0))}
                </div>
              </div>
              <div className="p-2.5 rounded-xl bg-black/35 border border-pink-500/20 min-w-0">
                <div className="text-[10px] text-pink-300 truncate">Host 60% 💎</div>
                <div className="text-xs font-mono tabular-nums font-black text-pink-300 truncate mt-0.5">
                  +{formatGiftNumber(giftTransactions.reduce((acc, g) => acc + (g.hostDiamonds || 0), 0))}
                </div>
              </div>
              <div className="p-2.5 rounded-xl bg-black/35 border border-amber-400/20 min-w-0">
                <div className="text-[10px] text-amber-300 truncate">App 40%</div>
                <div className="text-xs font-mono tabular-nums font-black text-amber-300 truncate mt-0.5">
                  {formatGiftNumber(giftTransactions.reduce((acc, g) => acc + (g.appShareCoins || 0), 0))}
                </div>
              </div>
            </div>

            {/* Demo Host Gift Test Buttons — Stacked cleanly in 3-column grid so zero overflow */}
            <div className="pt-2.5 border-t border-white/10 space-y-2">
              <div className="flex items-center justify-between text-[11px] text-zinc-400">
                <span className="font-semibold text-zinc-300">Quick 60/40 Split Test</span>
                <span className="font-mono text-[10px]">100 Coins → 60 💎 (Rs. 150)</span>
              </div>
              <div className="grid grid-cols-3 gap-2">
                {[100, 500, 1000].map((amt) => {
                  const hostEarn = Math.round(amt * 0.6);
                  return (
                    <button
                      key={amt}
                      type="button"
                      onClick={() => {
                        const res = simulateDemoHostGift(amt, `Demo ${amt} Gift`);
                        showToast(res.message);
                      }}
                      className="min-h-[42px] px-2 py-1.5 rounded-xl bg-gradient-to-r from-[#7928CA] to-[#EC4899] hover:brightness-110 text-white font-bold cursor-pointer active:scale-95 transition-all flex flex-col items-center justify-center leading-tight"
                    >
                      <span className="text-[11px] font-black font-mono tabular-nums whitespace-nowrap">
                        {amt} → +{hostEarn} 💎
                      </span>
                      <span className="text-[9.5px] text-white/85 font-mono tabular-nums whitespace-nowrap">
                        {formatPkr(calculateDiamondValuePkr(hostEarn))}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Navigation Sub-Tabs — 4 Equal Columns, Stacked Icon + Crisp Label (Zero Overlap/Overflow) */}
        <div className="px-4">
          <div className="grid grid-cols-4 gap-1 p-1 rounded-2xl bg-[#140929] border border-white/10">
            {(
              [
                { id: 'recharge', label: 'Top Up', icon: Coins },
                { id: 'withdraw', label: 'Withdraw', icon: ArrowDownLeft },
                { id: 'exchange', label: 'Exchange', icon: Repeat },
                { id: 'history', label: 'Records', icon: History },
              ] as const
            ).map((tab) => {
              const isActive = activeTab === tab.id;
              const TabIcon = tab.icon;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`min-h-[50px] px-1.5 py-2 rounded-xl transition-all flex flex-col items-center justify-center gap-1 cursor-pointer ${
                    isActive
                      ? 'bg-gradient-to-r from-[#7928CA] to-[#EC4899] text-white shadow-md font-black'
                      : 'text-zinc-400 hover:text-white font-semibold'
                  }`}
                >
                  <TabIcon className="w-4 h-4 shrink-0" />
                  <span className="text-[11px] leading-none whitespace-nowrap truncate max-w-full">
                    {tab.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* =========================================================================
            TAB 1: BUY COINS (PKR 2.50 / COIN — EASYPAISA, JAZZCASH, BANK TRANSFER)
            ========================================================================= */}
        {activeTab === 'recharge' && (
          <div className="p-4 space-y-4">
            {/* Official Coin Rate Strip */}
            <div className="p-3.5 rounded-2xl bg-gradient-to-r from-emerald-500/15 via-purple-500/15 to-amber-500/15 border border-emerald-400/35 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-9 h-9 rounded-xl bg-amber-400/20 border border-amber-400/40 flex items-center justify-center text-amber-300 shrink-0">
                  <Coins className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-black text-white truncate">
                    Official Rate: Rs. {COIN_RATE_PKR.toFixed(2)} / Coin
                  </div>
                  <p className="text-[11px] text-zinc-300 mt-0.5 truncate">
                    EasyPaisa, JazzCash &amp; Bank Transfer
                  </p>
                </div>
              </div>
              <span className="text-xs font-mono font-black text-emerald-300 whitespace-nowrap shrink-0">
                Rs. 2.50
              </span>
            </div>

            {/* Coin Packages Grid */}
            <div>
              <div className="flex items-center justify-between gap-2 mb-2.5">
                <h3 className="text-xs font-black text-zinc-200">Select Coin Package</h3>
                <span className="text-[11px] text-emerald-300 font-semibold whitespace-nowrap">
                  1 Coin = Rs. {COIN_RATE_PKR.toFixed(2)}
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {coinPackages.map((pkg, idx) => {
                  const isSelected = !customCoinsInput && selectedPackage.coins === pkg.coins;
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => {
                        setCustomCoinsInput('');
                        setSelectedPackage(pkg);
                      }}
                      className={`relative p-3.5 rounded-2xl border text-left transition-all cursor-pointer flex flex-col justify-between min-h-[104px] ${
                        isSelected
                          ? 'bg-[#2A114D] border-amber-400 shadow-lg shadow-amber-500/15'
                          : 'bg-white/[0.04] border-white/10 hover:border-white/25'
                      }`}
                    >
                      {pkg.popular && (
                        <span className="absolute -top-2 right-2 px-2 py-0.5 rounded-md bg-gradient-to-r from-amber-400 to-rose-500 text-black text-[9px] font-black shadow whitespace-nowrap">
                          Popular
                        </span>
                      )}
                      {pkg.bestValue && (
                        <span className="absolute -top-2 right-2 px-2 py-0.5 rounded-md bg-gradient-to-r from-emerald-400 to-teal-500 text-black text-[9px] font-black shadow whitespace-nowrap">
                          Best Value
                        </span>
                      )}

                      <div className="flex items-center gap-2 mb-2 min-w-0">
                        <div className="w-7 h-7 rounded-full bg-amber-400/20 text-amber-300 flex items-center justify-center shrink-0">
                          <Coins className="w-4 h-4 fill-current" />
                        </div>
                        <div className="min-w-0">
                          <div className="text-base font-black font-mono tabular-nums text-white truncate">
                            {formatGiftNumber(pkg.coins)}
                          </div>
                          {pkg.bonus > 0 && (
                            <div className="text-[10px] font-bold text-emerald-400 font-mono tabular-nums truncate">
                              +{pkg.bonus} Bonus
                            </div>
                          )}
                        </div>
                      </div>

                      <div className="pt-2 border-t border-white/10 flex items-center justify-between gap-1">
                        <span className="text-xs font-black text-amber-300 font-mono tabular-nums truncate">
                          {formatPkr(pkg.pricePkr)}
                        </span>
                        <span className="text-[10px] font-bold text-emerald-300 shrink-0">PKR</span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Custom Coin Amount Calculator */}
            <div className="p-4 rounded-2xl bg-[#140929] border border-white/10 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <label className="text-xs font-bold text-zinc-200">Custom Coins Amount</label>
                <span className="text-xs font-mono tabular-nums font-black text-amber-300 whitespace-nowrap">
                  Total: {formatPkr(effectivePurchasePkr)}
                </span>
              </div>
              <input
                type="number"
                min={10}
                step={10}
                value={customCoinsInput}
                onChange={(e) => setCustomCoinsInput(e.target.value)}
                placeholder="e.g. 200, 1500, 20000"
                className="w-full h-11 px-3.5 rounded-xl bg-black/40 border border-white/15 focus:border-amber-400 focus:outline-none text-sm font-mono tabular-nums font-bold text-white"
              />
            </div>

            {/* Payment Method Selector */}
            <div>
              <h3 className="text-xs font-bold text-zinc-200 mb-2">Payment Method</h3>
              <div className="grid grid-cols-3 gap-2">
                {(
                  [
                    { id: 'EasyPaisa', label: 'EasyPaisa', accent: 'from-emerald-600 to-green-500' },
                    { id: 'JazzCash', label: 'JazzCash', accent: 'from-rose-600 to-amber-500' },
                    { id: 'Bank Transfer', label: 'Bank', accent: 'from-blue-600 to-indigo-500' },
                  ] as const
                ).map((m) => {
                  const isSelected = paymentMethod === m.id;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setPaymentMethod(m.id)}
                      className={`min-h-[44px] px-2.5 py-2 rounded-xl text-center text-xs font-black border transition-all cursor-pointer active:scale-95 flex items-center justify-center whitespace-nowrap ${
                        isSelected
                          ? `bg-gradient-to-r ${m.accent} text-white border-white/40 shadow-lg`
                          : 'bg-white/5 border-white/10 text-zinc-300 hover:text-white'
                      }`}
                    >
                      <span className="truncate">{m.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Buy Coins Primary CTA */}
            <button
              type="button"
              onClick={handleCheckout}
              className="w-full min-h-[48px] px-4 py-3 rounded-2xl bg-gradient-to-r from-amber-400 via-pink-500 to-[#7928CA] hover:brightness-110 text-white font-black text-xs sm:text-sm flex items-center justify-center gap-2 shadow-lg shadow-pink-500/25 transition-all cursor-pointer active:scale-[0.98]"
            >
              <CreditCard className="w-4 h-4 shrink-0" />
              <span className="truncate">
                Buy {formatGiftNumber(effectivePurchaseCoins)} Coins · {formatPkr(effectivePurchasePkr)}
              </span>
            </button>

            {/* User's Submitted Coin Purchase Orders */}
            {myPurchaseOrders.length > 0 && (
              <div className="pt-3 border-t border-white/10 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-amber-300">
                    My Coin Orders ({myPurchaseOrders.length})
                  </span>
                </div>
                {myPurchaseOrders.slice(0, 6).map((ord) => (
                  <div
                    key={ord.id}
                    className="p-3 rounded-2xl bg-[#150C28] border border-white/10 flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="text-xs font-black text-white truncate">
                        {formatGiftNumber(ord.coins)} Coins
                        {ord.bonusCoins ? ` (+${ord.bonusCoins})` : ''} · {ord.paymentMethod}
                      </div>
                      <div className="text-[11px] text-zinc-400 font-mono truncate">
                        {ord.paymentNumber} · {ord.accountHolderName}
                      </div>
                    </div>
                    <div className="text-right shrink-0">
                      <div className="text-xs font-mono tabular-nums font-black text-amber-300">
                        {formatPkr(ord.totalPkr)}
                      </div>
                      <span
                        className={`text-[10px] font-bold capitalize ${
                          ord.status === 'approved'
                            ? 'text-emerald-400'
                            : ord.status === 'rejected'
                            ? 'text-rose-400'
                            : 'text-amber-300'
                        }`}
                      >
                        {ord.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* =========================================================================
            TAB 2: WITHDRAW DIAMONDS (MANDATORY KYC GATE + Rs. 2.50 PKR PER DIAMOND)
            ========================================================================= */}
        {activeTab === 'withdraw' && !isKycApproved && (
          <div className="p-4 space-y-4">
            <div className="p-5 rounded-2xl bg-amber-500/10 border border-amber-500/35 space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-amber-500/20 flex items-center justify-center shrink-0">
                  <Lock className="w-5 h-5 text-amber-400" />
                </div>
                <div className="space-y-1.5">
                  <h3 className="text-sm font-bold text-amber-300">
                    KYC Verification Required
                  </h3>
                  <p className="text-xs text-zinc-200 leading-relaxed">
                    {KYC_REQUIRED_WITHDRAWAL_MESSAGE}
                  </p>
                  <p className="text-[11px] text-zinc-400">
                    Current KYC Status:{' '}
                    <span className={`font-semibold ${kycStatusMeta.colorClass}`}>
                      {kycStatusMeta.label}
                    </span>
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setCurrentScreen('kyc_verification')}
                className="w-full h-11 rounded-xl bg-gradient-to-r from-[#7928CA] to-[#EC4899] text-white text-sm font-bold cursor-pointer"
              >
                Complete KYC
              </button>
            </div>
          </div>
        )}

        {activeTab === 'withdraw' && isKycApproved && (
          <form onSubmit={handleSubmitWithdrawal} className="p-4 space-y-4">
            <div className="flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30">
              <span className="text-xs font-semibold text-emerald-300 flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 shrink-0" />
                KYC Verified · Withdrawals Unlocked
              </span>
              <button
                type="button"
                onClick={() => setCurrentScreen('withdrawal')}
                className="text-[11px] font-bold text-white underline cursor-pointer"
              >
                Full History ({myWithdrawals.length})
              </button>
            </div>
            {/* Status & Eligibility Card */}
            <div className="p-4 rounded-2xl bg-gradient-to-r from-[#170B28] via-[#100720] to-[#0A0314] border border-[#EC4899]/30 space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-black text-white flex items-center gap-1.5">
                  <span className="text-sm leading-none">💎</span>
                  <span>Diamond Cash Out (PKR)</span>
                </span>
                <span className="text-[11px] font-mono font-bold text-emerald-400 whitespace-nowrap">
                  1 💎 = Rs. {DIAMOND_RATE_PKR.toFixed(2)} PKR
                </span>
              </div>

              <p className="text-[11px] text-zinc-300 leading-relaxed">
                Your Earnings Diamonds carry the exact same value as Coins:{' '}
                <strong className="text-white">Rs. {DIAMOND_RATE_PKR.toFixed(2)} PKR per Diamond</strong>. Withdraw
                directly to JazzCash, EasyPaisa, or any Pakistani Bank Account.
              </p>

              <div
                className={`p-3 rounded-xl border text-xs flex items-start gap-2 ${
                  isEligibleForWithdraw
                    ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-200'
                    : 'bg-rose-500/15 border-rose-500/30 text-rose-200'
                }`}
              >
                <Info className="w-4 h-4 shrink-0 mt-0.5" />
                <span>
                  {isEligibleForWithdraw
                    ? `Eligible! Available: ${diamonds.toLocaleString()} 💎 (${formatPkr(diamondsPkrValue)}). Minimum cash out is ${MIN_WITHDRAWAL_DIAMONDS} 💎 (${formatPkr(MIN_WITHDRAWAL_PKR)}).`
                    : `Minimum withdrawal is ${MIN_WITHDRAWAL_DIAMONDS.toLocaleString()} 💎 (${formatPkr(MIN_WITHDRAWAL_PKR)}). You need ${(MIN_WITHDRAWAL_DIAMONDS - diamonds).toLocaleString()} more 💎.`}
                </span>
              </div>
            </div>

            {/* Available vs Held Breakdown Strip */}
            <div className="grid grid-cols-3 gap-2">
              <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/25">
                <p className="text-[10px] text-emerald-300 font-semibold">Available</p>
                <p className="text-xs font-mono tabular-nums font-black text-white mt-0.5">
                  {diamonds.toLocaleString()} 💎
                </p>
                <p className="text-[10px] font-mono tabular-nums text-emerald-400">
                  {formatPkr(diamondsPkrValue)}
                </p>
              </div>
              <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/25">
                <p className="text-[10px] text-amber-300 font-semibold">On Hold</p>
                <p className="text-xs font-mono tabular-nums font-black text-amber-300 mt-0.5">
                  {effectiveHeldDiamonds.toLocaleString()} 💎
                </p>
                <p className="text-[10px] font-mono tabular-nums text-amber-200/80">
                  {formatPkr(heldDiamondsPkrValue)}
                </p>
              </div>
              <div className="p-3 rounded-xl bg-white/[0.04] border border-white/10">
                <p className="text-[10px] text-zinc-400 font-semibold">Total</p>
                <p className="text-xs font-mono tabular-nums font-black text-white mt-0.5">
                  {totalEarningsDiamonds.toLocaleString()} 💎
                </p>
                <p className="text-[10px] font-mono tabular-nums text-zinc-400">
                  {formatPkr(totalEarningsPkrValue)}
                </p>
              </div>
            </div>

            {/* Amount to Withdraw (Two-Way Diamonds ↔ PKR Converter at Rs. 2.50 / 💎) */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <label className="text-xs font-bold text-zinc-200">Withdrawal Amount (Diamonds ↔ PKR)</label>
                <span className="text-[11px] font-mono tabular-nums font-bold text-emerald-400 whitespace-nowrap">
                  1,000 💎 = Rs. 2,500
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <div>
                  <span className="text-[10px] text-zinc-400 block mb-1">Diamonds (💎)</span>
                  <div className="relative">
                    <span className="text-sm absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none">💎</span>
                    <input
                      type="number"
                      min={MIN_WITHDRAWAL_DIAMONDS}
                      max={Math.max(MIN_WITHDRAWAL_DIAMONDS, diamonds)}
                      step={10}
                      value={withdrawDiamondsAmount || ''}
                      onChange={(e) => setWithdrawDiamondsAmount(Math.max(0, parseInt(e.target.value, 10) || 0))}
                      placeholder={String(MIN_WITHDRAWAL_DIAMONDS)}
                      className="w-full h-12 pl-9 pr-3 rounded-xl bg-white/5 border border-white/15 focus:border-emerald-400 focus:outline-none text-sm font-mono tabular-nums font-bold text-white"
                    />
                  </div>
                </div>
                <div>
                  <span className="text-[10px] text-zinc-400 block mb-1">Exact Payout (PKR @ Rs. 2.50 / 💎)</span>
                  <div className="relative">
                    <span className="text-xs font-mono font-bold text-emerald-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none">
                      Rs.
                    </span>
                    <input
                      type="number"
                      min={MIN_WITHDRAWAL_PKR}
                      step={25}
                      value={estimatedPkrPayout || ''}
                      onChange={(e) => {
                        const rawPkr = Number(e.target.value);
                        setWithdrawDiamondsAmount(calculateDiamondsFromPkr(rawPkr));
                      }}
                      placeholder={String(MIN_WITHDRAWAL_PKR)}
                      className="w-full h-12 pl-10 pr-3 rounded-xl bg-emerald-500/10 border border-emerald-400/35 focus:border-emerald-400 focus:outline-none text-sm font-mono tabular-nums font-black text-emerald-300"
                    />
                  </div>
                </div>
              </div>

              {/* Quick Diamond Presets (Clean responsive grid, zero overflow) */}
              <div className="grid grid-cols-3 sm:grid-cols-5 gap-2 pt-1">
                {withdrawPresets.map((preset) => {
                  const isSelected = safeWithdrawDiamonds === preset.value && preset.value > 0;
                  return (
                    <button
                      key={preset.label}
                      type="button"
                      onClick={() => setWithdrawDiamondsAmount(preset.value)}
                      className={`min-h-[46px] px-2 py-1.5 rounded-xl border transition-all cursor-pointer flex flex-col items-center justify-center leading-tight ${
                        isSelected
                          ? 'bg-emerald-500 text-black border-emerald-400 shadow font-black'
                          : 'bg-white/5 hover:bg-white/10 text-zinc-200 border-white/10 font-bold'
                      }`}
                    >
                      <span className="text-[11px] font-mono tabular-nums whitespace-nowrap">{preset.label}</span>
                      <span
                        className={`text-[9.5px] font-mono tabular-nums whitespace-nowrap mt-0.5 ${
                          isSelected ? 'text-black/80' : 'text-zinc-400'
                        }`}
                      >
                        {preset.sub}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Live Pakistani Rupee (PKR) Payout & Hold Breakdown Card */}
            <div className="p-4 rounded-2xl bg-[#140A28] border border-amber-400/30 space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-zinc-300">Net Payout (PKR)</span>
                <span className="text-base font-mono tabular-nums font-black text-amber-300 whitespace-nowrap">
                  {formatPkr(estimatedPkrPayout)}
                </span>
              </div>

              <div className="px-3 py-2 rounded-xl bg-black/40 border border-white/10 flex items-center justify-between text-[11px] font-mono tabular-nums">
                <span className="text-zinc-300">
                  {safeWithdrawDiamonds.toLocaleString()} 💎 × Rs. {DIAMOND_RATE_PKR.toFixed(2)}
                </span>
                <span className="font-black text-emerald-400">= {formatPkr(estimatedPkrPayout)}</span>
              </div>

              <p className="text-[11px] text-zinc-400 pt-0.5 leading-relaxed">
                Upon submission, <strong className="text-amber-300">{safeWithdrawDiamonds.toLocaleString()} 💎</strong>{' '}
                are placed <strong className="text-white">On Hold</strong> and cannot be exchanged until payout completes.
                Your remaining available balance remains exchangeable. If rejected or cancelled, held diamonds return automatically.
              </p>
            </div>

            {/* Withdrawal Channel Selector — 3 Supported Channels */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-zinc-200 block">Withdrawal Channel</label>
              <div className="grid grid-cols-3 gap-2">
                {(
                  [
                    { id: 'JazzCash', label: 'JazzCash' },
                    { id: 'EasyPaisa', label: 'EasyPaisa' },
                    { id: 'Bank', label: 'Bank Account' },
                  ] as const
                ).map((m) => {
                  const isSelected = withdrawMethod === m.id;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setWithdrawMethod(m.id)}
                      className={`min-h-[44px] px-3 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer flex items-center justify-center whitespace-nowrap ${
                        isSelected
                          ? 'bg-gradient-to-r from-emerald-600 to-teal-600 border-emerald-400 text-white shadow font-black'
                          : 'bg-white/5 border-white/10 text-zinc-300 hover:text-white'
                      }`}
                    >
                      <span className="truncate">{m.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Account Details Form */}
            <div className="p-4 rounded-2xl bg-white/[0.04] border border-white/10 space-y-3">
              {withdrawMethod === 'Bank' && (
                <>
                  <div>
                    <label className="text-xs font-semibold text-zinc-300 block mb-1.5">
                      Select Pakistani Bank
                    </label>
                    <select
                      value={bankName}
                      onChange={(e) => setBankName(e.target.value)}
                      className="w-full h-11 px-3 rounded-xl bg-[#140929] border border-white/15 focus:border-emerald-400 text-xs text-white"
                    >
                      {PAKISTANI_BANKS.map((bank, idx) => (
                        <option key={idx} value={bank}>
                          {bank}
                        </option>
                      ))}
                    </select>
                  </div>

                  {bankName === 'Other / Custom Bank' && (
                    <div>
                      <label className="text-xs font-semibold text-zinc-300 block mb-1.5">Bank Name</label>
                      <input
                        type="text"
                        value={customBankName}
                        onChange={(e) => setCustomBankName(e.target.value)}
                        placeholder="e.g. Dubai Islamic Bank Pakistan"
                        className="w-full h-11 px-3 rounded-xl bg-white/5 border border-white/15 focus:border-emerald-400 focus:outline-none text-xs text-white"
                      />
                    </div>
                  )}

                  <div>
                    <label className="text-xs font-semibold text-zinc-300 block mb-1.5">
                      Branch Name / City (Optional)
                    </label>
                    <input
                      type="text"
                      value={branchCity}
                      onChange={(e) => setBranchCity(e.target.value)}
                      placeholder="e.g. Main Boulevard Lahore"
                      className="w-full h-11 px-3 rounded-xl bg-white/5 border border-white/15 focus:border-emerald-400 focus:outline-none text-xs text-white"
                    />
                  </div>
                </>
              )}

              <div>
                <label className="text-xs font-semibold text-zinc-300 block mb-1.5">
                  Account Title (Beneficiary Name)
                </label>
                <input
                  type="text"
                  value={accountTitle}
                  onChange={(e) => setAccountTitle(e.target.value)}
                  placeholder="e.g. Muhammad Ali Khan"
                  className="w-full h-11 px-3 rounded-xl bg-white/5 border border-white/15 focus:border-emerald-400 focus:outline-none text-xs text-white"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-zinc-300 block mb-1.5">
                  {withdrawMethod === 'Bank'
                    ? 'Account Number / IBAN (PKxx...)'
                    : `${withdrawMethod} Mobile Number`}
                </label>
                <input
                  type="text"
                  value={accountNumber}
                  onChange={(e) => setAccountNumber(e.target.value)}
                  placeholder={
                    withdrawMethod === 'Bank'
                      ? 'PK36MEZN0000123456789012'
                      : '03001234567'
                  }
                  className="w-full h-11 px-3 rounded-xl bg-white/5 border border-white/15 focus:border-emerald-400 focus:outline-none text-xs font-mono text-white"
                />
              </div>
            </div>

            {/* Feedback */}
            {withdrawError && (
              <div className="p-3 rounded-xl bg-rose-500/20 border border-rose-500/40 text-rose-200 text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0 text-rose-400" />
                <span>{withdrawError}</span>
              </div>
            )}

            {withdrawSuccess && (
              <div className="p-3 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-200 text-xs flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-400" />
                <span>{withdrawSuccess}</span>
              </div>
            )}

            {/* Submit Withdrawal CTA */}
            <button
              type="submit"
              disabled={
                !isEligibleForWithdraw ||
                isProcessingWithdraw ||
                safeWithdrawDiamonds < MIN_WITHDRAWAL_DIAMONDS ||
                diamonds < safeWithdrawDiamonds
              }
              className={`w-full min-h-[48px] px-4 py-3 rounded-2xl font-black text-xs sm:text-sm flex items-center justify-center gap-2 shadow-lg transition-all ${
                !isEligibleForWithdraw ||
                isProcessingWithdraw ||
                safeWithdrawDiamonds < MIN_WITHDRAWAL_DIAMONDS ||
                diamonds < safeWithdrawDiamonds
                  ? 'bg-zinc-800 text-zinc-500 cursor-not-allowed opacity-60'
                  : 'bg-gradient-to-r from-emerald-500 via-teal-500 to-emerald-600 text-white shadow-emerald-500/25 hover:brightness-110 active:scale-[0.98] cursor-pointer'
              }`}
            >
              <ArrowDownLeft className="w-4 h-4 shrink-0" />
              <span className="truncate">
                {isProcessingWithdraw
                  ? 'Submitting Cash Out...'
                  : `Withdraw ${safeWithdrawDiamonds.toLocaleString()} 💎 · ${formatPkr(estimatedPkrPayout)}`}
              </span>
            </button>

            {/* Active On-Hold Withdrawals List (Live from Firestore withdrawal_requests) */}
            {activePendingWithdrawals.length > 0 && (
              <div className="mt-4 pt-4 border-t border-white/10 space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-amber-300 flex items-center gap-1.5">
                    <Lock className="w-3.5 h-3.5 shrink-0" />
                    <span>Active Held Withdrawals ({activePendingWithdrawals.length})</span>
                  </span>
                  <span className="text-[11px] font-mono tabular-nums text-amber-200">
                    {effectiveHeldDiamonds.toLocaleString()} 💎 ({formatPkr(heldDiamondsPkrValue)})
                  </span>
                </div>

                <div className="space-y-2">
                  {activePendingWithdrawals.map((req) => {
                    const st = getWithdrawalStatusMeta(req.status);
                    const reqDiamonds = Math.max(0, Math.floor(Number(req.amountDiamonds || 0)));
                    const reqPkr = Number(req.amountPkr || calculateDiamondValuePkr(reqDiamonds));
                    return (
                      <div
                        key={req.id}
                        className="p-3 rounded-2xl bg-[#170E28] border border-amber-400/30 space-y-2"
                      >
                        <div className="flex items-center justify-between gap-3">
                          <div className="flex items-center gap-2.5 min-w-0 flex-1">
                            <div className="w-9 h-9 rounded-xl bg-amber-400/20 text-amber-300 flex items-center justify-center shrink-0">
                              <Clock className="w-4 h-4" />
                            </div>
                            <div className="min-w-0 flex-1">
                              <div className="text-xs font-bold text-white truncate">
                                {WITHDRAWAL_METHOD_LABELS[req.paymentMethod] || req.paymentMethod} ·{' '}
                                {req.maskedAccountNumber}
                              </div>
                              <p className="text-[11px] text-amber-200/80 mt-0.5 truncate">
                                {reqDiamonds.toLocaleString()} 💎 locked on hold · Non-exchangeable
                              </p>
                            </div>
                          </div>

                          <div className="text-right shrink-0">
                            <div className="text-xs font-black text-amber-300 font-mono tabular-nums whitespace-nowrap">
                              {formatPkr(reqPkr)}
                            </div>
                            <span
                              className={`inline-block mt-0.5 px-1.5 py-0.5 rounded text-[9px] font-bold border ${st.bgClass} ${st.borderClass} ${st.colorClass}`}
                            >
                              {st.label}
                            </span>
                          </div>
                        </div>

                        {req.status === 'pending' && (
                          <button
                            type="button"
                            disabled={cancellingWithdrawId === req.id}
                            onClick={() => handleCancelPendingFromWallet(req.id)}
                            className="w-full h-9 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 text-[11px] font-semibold text-zinc-200 cursor-pointer disabled:opacity-50"
                          >
                            {cancellingWithdrawId === req.id
                              ? 'Releasing Hold...'
                              : 'Cancel Pending Request & Release Hold'}
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </form>
        )}

        {/* =========================================================================
            TAB 3: EXCHANGE DIAMONDS TO COINS (1:1 PARITY AT Rs. 2.50 PKR)
            ========================================================================= */}
        {activeTab === 'exchange' && (
          <div className="p-4 space-y-4">
            <div className="p-4 rounded-2xl bg-[#150A2B] border border-purple-400/30 space-y-1.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-sm font-black text-white flex items-center gap-1.5">
                  <Repeat className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>Exchange Diamonds to Coins</span>
                </h3>
                <span className="text-[11px] font-mono font-bold text-amber-300 whitespace-nowrap">
                  1 💎 = 1 Coin (Rs. {COIN_RATE_PKR.toFixed(2)})
                </span>
              </div>
              <p className="text-xs text-zinc-300 leading-relaxed">
                Convert your <strong className="text-white">Available (non-held)</strong> Earnings Diamonds into
                Gifting Coins instantly at exact <strong>1:1 parity</strong> (Rs. {COIN_RATE_PKR.toFixed(2)} each ·
                1,000 💎 = Rs. 2,500).
              </p>
            </div>

            {effectiveHeldDiamonds > 0 && (
              <div className="p-3.5 rounded-2xl bg-amber-500/10 border border-amber-500/35 space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-amber-300 flex items-center gap-1.5">
                    <Lock className="w-3.5 h-3.5 shrink-0" />
                    <span>Held for Pending Withdrawal (Locked)</span>
                  </span>
                  <span className="text-xs font-mono tabular-nums font-black text-amber-300">
                    {effectiveHeldDiamonds.toLocaleString()} 💎 ({formatPkr(heldDiamondsPkrValue)})
                  </span>
                </div>
                <p className="text-[11px] text-zinc-300 leading-relaxed">
                  Diamonds attached to a pending withdrawal cannot be exchanged. Only your remaining available balance (
                  <strong className="text-emerald-300">
                    {diamonds.toLocaleString()} 💎 · {formatPkr(diamondsPkrValue)}
                  </strong>
                  ) is exchangeable. If your withdrawal is rejected or cancelled, held diamonds automatically return here.
                </p>
              </div>
            )}

            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <label className="text-xs font-bold text-zinc-200">Diamonds to Convert</label>
                <span className="text-xs font-mono tabular-nums font-bold text-pink-300 whitespace-nowrap">
                  Exchangeable: {diamonds.toLocaleString()} 💎
                </span>
              </div>

              <div className="relative">
                <span className="text-sm absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none">💎</span>
                <input
                  type="number"
                  min={MIN_EXCHANGE_DIAMONDS}
                  max={Math.max(MIN_EXCHANGE_DIAMONDS, diamonds)}
                  step={10}
                  value={exchangeAmount || ''}
                  onChange={(e) => setExchangeAmount(Math.max(0, parseInt(e.target.value, 10) || 0))}
                  placeholder="100"
                  className="w-full h-12 pl-10 pr-28 rounded-xl bg-white/5 border border-white/15 focus:border-amber-400 focus:outline-none text-sm font-mono tabular-nums font-bold text-amber-300"
                />
                <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs font-mono tabular-nums font-bold text-zinc-300 pointer-events-none">
                  {formatPkr(exchangePkrValue)}
                </span>
              </div>

              {/* Quick Exchange Presets — 4 Equal Columns, Stacked Cleanly */}
              <div className="grid grid-cols-4 gap-2 pt-1">
                {exchangePresets.map((preset) => {
                  const isSelected = safeExchangeAmount === preset.value && preset.value > 0;
                  return (
                    <button
                      key={preset.label}
                      type="button"
                      onClick={() => setExchangeAmount(preset.value)}
                      className={`min-h-[46px] px-2 py-1.5 rounded-xl border transition-all cursor-pointer flex flex-col items-center justify-center leading-tight ${
                        isSelected
                          ? 'bg-amber-400 text-black border-amber-300 font-black shadow'
                          : 'bg-white/5 hover:bg-white/10 text-zinc-200 border-white/10 font-bold'
                      }`}
                    >
                      <span className="text-[11px] font-mono tabular-nums whitespace-nowrap">{preset.label}</span>
                      <span
                        className={`text-[9.5px] font-mono tabular-nums whitespace-nowrap mt-0.5 ${
                          isSelected ? 'text-black/80' : 'text-zinc-400'
                        }`}
                      >
                        {preset.sub}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Conversion Preview Card */}
            <div className="p-4 rounded-2xl bg-black/45 border border-white/10 grid grid-cols-[1fr_auto_1fr] items-center gap-2">
              <div className="text-center min-w-0">
                <span className="text-[10px] text-zinc-400 block">From Earnings</span>
                <span className="text-sm font-mono tabular-nums font-black text-[#EC4899] block truncate mt-0.5">
                  -{safeExchangeAmount.toLocaleString()} 💎
                </span>
                <span className="text-[10px] font-mono tabular-nums text-zinc-400 block truncate">
                  {formatPkr(exchangePkrValue)}
                </span>
              </div>

              <div className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                <Repeat className="w-4 h-4 text-amber-300" />
              </div>

              <div className="text-center min-w-0">
                <span className="text-[10px] text-zinc-400 block">To Gifting Wallet</span>
                <span className="text-sm font-mono tabular-nums font-black text-amber-300 block truncate mt-0.5">
                  +{safeExchangeAmount.toLocaleString()} Coins
                </span>
                <span className="text-[10px] font-mono tabular-nums text-emerald-400 block truncate">
                  {formatPkr(exchangePkrValue)}
                </span>
              </div>
            </div>

            {exchangeFeedback && (
              <div
                className={`p-3 rounded-xl border text-xs flex items-center gap-2 ${
                  exchangeFeedback.isError
                    ? 'bg-rose-500/20 border-rose-500/40 text-rose-200'
                    : 'bg-emerald-500/20 border-emerald-500/40 text-emerald-200'
                }`}
              >
                {exchangeFeedback.isError ? (
                  <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
                ) : (
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                )}
                <span>{exchangeFeedback.message}</span>
              </div>
            )}

            <button
              type="button"
              onClick={handleExecuteExchange}
              disabled={isProcessingExchange || safeExchangeAmount < MIN_EXCHANGE_DIAMONDS || diamonds < safeExchangeAmount}
              className={`w-full min-h-[48px] px-4 py-3 rounded-2xl font-black text-xs sm:text-sm flex items-center justify-center gap-2 shadow-lg transition-all ${
                isProcessingExchange || safeExchangeAmount < MIN_EXCHANGE_DIAMONDS || diamonds < safeExchangeAmount
                  ? 'bg-zinc-800 text-zinc-500 cursor-not-allowed opacity-60'
                  : 'bg-gradient-to-r from-amber-400 via-pink-500 to-[#7928CA] text-white shadow-purple-500/25 hover:brightness-110 active:scale-[0.98] cursor-pointer'
              }`}
            >
              <Repeat className="w-4 h-4 shrink-0" />
              <span className="truncate">
                {isProcessingExchange
                  ? 'Converting...'
                  : `Convert ${safeExchangeAmount.toLocaleString()} 💎 → Coins`}
              </span>
            </button>
          </div>
        )}

        {/* =========================================================================
            TAB 4: TRANSACTION & WALLET RECORDS
            ========================================================================= */}
        {activeTab === 'history' && (
          <div className="p-4 space-y-3">
            {/* History filter buttons */}
            <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
              {(
                [
                  { id: 'all', label: 'All' },
                  { id: 'recharge', label: 'Top-Ups' },
                  { id: 'withdrawal', label: 'Withdrawals' },
                  { id: 'gift_received', label: 'Earnings' },
                  { id: 'reward', label: 'Rewards' },
                ] as const
              ).map((f) => {
                const isSelected = historyFilter === f.id;
                return (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setHistoryFilter(f.id)}
                    className={`min-h-[38px] px-3.5 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer transition-all border ${
                      isSelected
                        ? 'bg-purple-600 text-white border-purple-400 shadow-sm'
                        : 'bg-white/5 hover:bg-white/10 text-zinc-300 border-white/10'
                    }`}
                  >
                    {f.label}
                  </button>
                );
              })}
            </div>

            {filteredTransactions.length === 0 ? (
              <div className="p-8 rounded-2xl bg-[#140929] border border-white/5 text-center space-y-1.5">
                <History className="w-8 h-8 text-zinc-500 mx-auto" />
                <p className="text-xs font-bold text-zinc-300">No transactions found</p>
                <p className="text-[11px] text-zinc-500">
                  Your top-ups, 60% gift earnings, exchanges and withdrawals will appear here.
                </p>
              </div>
            ) : (
              <div className="space-y-2">
                {filteredTransactions.map((tx) => {
                  const isPositive =
                    tx.type === 'recharge' ||
                    tx.type === 'reward' ||
                    tx.type === 'gift_received' ||
                    tx.type === 'diamond_exchange' ||
                    tx.type === 'withdrawal_refund';
                  const displayAmount =
                    tx.currency === 'PKR'
                      ? formatPkr(tx.amount)
                      : tx.currency === 'USD'
                      ? `$${tx.amount.toFixed(2)}`
                      : tx.type === 'withdrawal' || tx.type === 'withdrawal_refund'
                      ? `${tx.amount.toLocaleString()} 💎`
                      : `${tx.amount.toLocaleString()} ${tx.currency === 'diamonds' ? '💎' : 'Coins'}`;
                  const subPkr =
                    tx.pkrAmount ??
                    (tx.currency === 'diamonds'
                      ? calculateDiamondValuePkr(tx.amount)
                      : tx.currency === 'coins'
                      ? calculateCoinPricePkr(tx.amount)
                      : undefined);

                  return (
                    <div
                      key={tx.id}
                      className="p-3.5 rounded-2xl bg-[#140D26] border border-white/10 flex items-center justify-between gap-3"
                    >
                      <div className="flex items-center gap-2.5 min-w-0 flex-1">
                        <div
                          className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                            tx.type === 'withdrawal'
                              ? 'bg-rose-500/20 text-rose-300'
                              : isPositive
                              ? 'bg-emerald-500/20 text-emerald-300'
                              : 'bg-white/5 text-zinc-400'
                          }`}
                        >
                          {tx.type === 'withdrawal' ? (
                            <ArrowDownLeft className="w-4 h-4" />
                          ) : isPositive ? (
                            <ArrowUpRight className="w-4 h-4" />
                          ) : (
                            <Coins className="w-4 h-4" />
                          )}
                        </div>

                        <div className="min-w-0 flex-1">
                          <h4 className="text-xs font-bold text-white truncate">{tx.title}</h4>
                          <div className="text-[10px] text-zinc-400 mt-0.5 font-mono truncate">
                            {tx.date} · {tx.status === 'pending' ? 'Pending Review' : tx.status}
                          </div>
                        </div>
                      </div>

                      <div className="text-right shrink-0">
                        <div
                          className={`text-xs font-black font-mono tabular-nums whitespace-nowrap ${
                            tx.type === 'withdrawal'
                              ? 'text-rose-400'
                              : isPositive
                              ? 'text-emerald-400'
                              : 'text-zinc-300'
                          }`}
                        >
                          {tx.type === 'withdrawal' ? '-' : isPositive ? '+' : '-'}
                          {displayAmount}
                        </div>
                        {subPkr !== undefined && (
                          <div className="text-[10px] text-zinc-400 font-mono tabular-nums whitespace-nowrap">
                            {formatPkr(subPkr)}
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {giftTransactions.length > 0 && (
              <div className="pt-3 space-y-2">
                <div className="flex items-center justify-between gap-2 px-1">
                  <span className="text-xs font-bold text-pink-300">
                    60/40 Gift Ledger ({giftTransactions.length})
                  </span>
                  <span className="text-[10px] text-zinc-400 whitespace-nowrap">60% Host · 40% App</span>
                </div>
                {giftTransactions.slice(0, 15).map((g) => (
                  <div
                    key={g.id}
                    className="p-3 rounded-2xl bg-[#140D26] border border-pink-500/20 flex items-center justify-between gap-2"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="text-xs font-bold text-white truncate">
                        {g.giftIcon} {g.giftName} {g.quantity > 1 ? `x${g.quantity}` : ''} → {g.recipientName}
                      </div>
                      <div className="text-[10px] text-zinc-400 font-mono mt-0.5 truncate">
                        {g.totalCoins.toLocaleString()} Coins ({formatPkr(calculateCoinPricePkr(g.totalCoins))}) ·{' '}
                        {g.context.toUpperCase()}
                      </div>
                    </div>
                    <div className="text-right shrink-0 font-mono tabular-nums">
                      <div className="text-[11px] font-black text-pink-300 whitespace-nowrap">
                        +{g.hostDiamonds.toLocaleString()} 💎
                      </div>
                      <div className="text-[10px] text-emerald-400 whitespace-nowrap">
                        {formatPkr(calculateDiamondValuePkr(g.hostDiamonds))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Coin Purchase Checkout Modal (EasyPaisa / JazzCash / Bank Transfer — Rs. 2.50/Coin) */}
      {showCheckoutModal && (
        <div
          onClick={() => !isSubmittingPurchase && setShowCheckoutModal(false)}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-sm max-h-[90vh] overflow-y-auto rounded-3xl bg-gradient-to-b from-[#1C0D34] via-[#120822] to-[#0A0414] border border-amber-400/40 shadow-2xl p-5 space-y-4"
          >
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <div className="text-[11px] font-mono font-bold text-amber-300">
                  Rate: Rs. {COIN_RATE_PKR.toFixed(2)} / Coin
                </div>
                <h3 className="text-base font-black text-white mt-0.5 truncate">
                  Buy Coins via {paymentMethod}
                </h3>
                <p className="text-[11px] text-zinc-400 mt-0.5">
                  Enter your {paymentMethod} details to place your order.
                </p>
              </div>
              <button
                type="button"
                disabled={isSubmittingPurchase}
                onClick={() => setShowCheckoutModal(false)}
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/15 flex items-center justify-center text-zinc-300 cursor-pointer shrink-0"
                aria-label="Close modal"
              >
                ✕
              </button>
            </div>

            {/* Order Summary Strip */}
            <div className="p-3.5 rounded-2xl bg-[#1A1033] border border-[#A855F7]/30 flex items-center justify-between gap-2">
              <div className="min-w-0">
                <div className="text-[10px] text-zinc-400 font-bold">Total Coins</div>
                <div className="text-base font-black font-mono tabular-nums text-amber-300 flex items-center gap-1 flex-wrap">
                  <Coins className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>{formatGiftNumber(effectivePurchaseCoins)}</span>
                  {effectivePurchaseBonus > 0 && (
                    <span className="text-[10px] font-bold text-emerald-300">
                      +{formatGiftNumber(effectivePurchaseBonus)}
                    </span>
                  )}
                </div>
              </div>
              <div className="text-right shrink-0">
                <div className="text-[10px] text-zinc-400 font-bold">Payable</div>
                <div className="text-base font-black font-mono tabular-nums text-emerald-300 whitespace-nowrap">
                  {formatPkr(effectivePurchasePkr)}
                </div>
              </div>
            </div>

            {/* Payment Method Switcher inside modal */}
            <div className="grid grid-cols-3 gap-2">
              {(
                [
                  { id: 'EasyPaisa', label: 'EasyPaisa' },
                  { id: 'JazzCash', label: 'JazzCash' },
                  { id: 'Bank Transfer', label: 'Bank' },
                ] as const
              ).map((method) => (
                <button
                  key={method.id}
                  type="button"
                  onClick={() => setPaymentMethod(method.id)}
                  className={`min-h-[42px] px-2 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer flex items-center justify-center whitespace-nowrap ${
                    paymentMethod === method.id
                      ? 'bg-[#7928CA] border-[#C084FC] text-white shadow-md'
                      : 'bg-white/5 border-white/10 text-zinc-300 hover:bg-white/10'
                  }`}
                >
                  <span className="truncate">{method.label}</span>
                </button>
              ))}
            </div>

            <form onSubmit={handleSubmitCoinPurchase} className="space-y-3">
              {paymentMethod === 'Bank Transfer' && (
                <div>
                  <label className="text-[11px] font-bold text-zinc-300 block mb-1">Select Bank</label>
                  <select
                    value={payerBankName}
                    onChange={(e) => setPayerBankName(e.target.value)}
                    className="w-full h-11 rounded-xl bg-[#0F091F] border border-white/15 px-3 text-xs text-white focus:outline-none focus:border-amber-400"
                  >
                    {PAKISTANI_BANKS.map((bank) => (
                      <option key={bank} value={bank} className="bg-[#120822] text-white">
                        {bank}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              <div>
                <label className="text-[11px] font-bold text-zinc-300 block mb-1">
                  {paymentMethod === 'Bank Transfer'
                    ? 'Bank Account / IBAN Number'
                    : `${paymentMethod} Mobile Number`}
                </label>
                <input
                  type="text"
                  required
                  value={payerNumber}
                  onChange={(e) => setPayerNumber(e.target.value)}
                  placeholder={
                    paymentMethod === 'Bank Transfer'
                      ? 'PK00 MEZN 0000 0000 0000 0000'
                      : '03XX-XXXXXXX'
                  }
                  className="w-full h-11 rounded-xl bg-[#0F091F] border border-white/15 px-3 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-amber-400"
                />
              </div>

              <div>
                <label className="text-[11px] font-bold text-zinc-300 block mb-1">
                  Account Holder Name
                </label>
                <input
                  type="text"
                  required
                  value={payerName}
                  onChange={(e) => setPayerName(e.target.value)}
                  placeholder="Full account holder name"
                  className="w-full h-11 rounded-xl bg-[#0F091F] border border-white/15 px-3 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-amber-400"
                />
              </div>

              <div>
                <label className="text-[11px] font-bold text-zinc-300 block mb-1">
                  Transaction ID / Reference (Optional)
                </label>
                <input
                  type="text"
                  value={payerTrxId}
                  onChange={(e) => setPayerTrxId(e.target.value)}
                  placeholder="e.g. TID123456789"
                  className="w-full h-11 rounded-xl bg-[#0F091F] border border-white/15 px-3 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-amber-400"
                />
              </div>

              {purchaseError && (
                <div className="p-2.5 rounded-xl bg-red-500/15 border border-red-500/40 text-xs text-red-200">
                  {purchaseError}
                </div>
              )}

              {purchaseSuccess && (
                <div className="p-2.5 rounded-xl bg-emerald-500/15 border border-emerald-500/40 text-xs text-emerald-200">
                  {purchaseSuccess}
                </div>
              )}

              <div className="grid grid-cols-[1fr_1.6fr] gap-2 pt-1">
                <button
                  type="button"
                  disabled={isSubmittingPurchase}
                  onClick={() => setShowCheckoutModal(false)}
                  className="min-h-[44px] px-3 rounded-xl bg-white/10 hover:bg-white/15 text-xs font-bold text-white cursor-pointer whitespace-nowrap"
                >
                  Close
                </button>
                <button
                  type="submit"
                  disabled={isSubmittingPurchase}
                  className="min-h-[44px] px-3 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-black text-xs font-black cursor-pointer disabled:opacity-60 whitespace-nowrap truncate"
                >
                  {isSubmittingPurchase ? 'Submitting...' : `Submit · ${formatPkr(effectivePurchasePkr)}`}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
