import { a as __toESM } from "./rolldown-runtime-DQp2zzRu.js";
import { i as require_react, t as require_jsx_runtime } from "./vendor-react-D5Zd01UL.js";
import { $t as MIN_WITHDRAWAL_PKR, Ht as WITHDRAWAL_METHOD_LABELS, Qt as DIAMOND_RATE_PKR, Ut as cancelMyPendingWithdrawal, Vt as KYC_REQUIRED_WITHDRAWAL_MESSAGE, Wt as getWithdrawalStatusMeta, Zt as COIN_RATE_PKR, _ as useApp, an as formatPkr, cn as getKycStatusMeta, en as calculateCoinPricePkr, h as RefreshScopeButton, m as PullToRefresh, nn as calculateDiamondsFromPkr, qt as submitWithdrawalRequest, rn as formatGiftNumber, tn as calculateDiamondValuePkr } from "./index-h1BkqMdb.js";
import { Ft as subscribeToMyCoinPurchaseOrders, vt as submitCoinPurchaseOrderFirestore } from "./firebase-DU0SVvGa.js";
import { Bt as Lock, Gn as CircleCheck, In as Coins, K as ShieldCheck, Nn as CreditCard, P as Sparkles, Sr as ArrowDownLeft, Xt as Info, Yn as ChevronRight, _r as ArrowUpRight, c as Wallet, en as History, ir as Building2, n as Zap, qn as CircleAlert, st as Repeat, yr as ArrowLeft, zn as Clock } from "./vendor-icons-m0EgaBgz.js";
// src/screens/WalletScreen.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var WalletScreen = () => {
	const { coins, diamonds, heldDiamonds, transactions, syncWalletHoldState, exchangeDiamondsToCoins, navigateBack, setCurrentScreen, officialCoinSellerProfiles, currentUser, userKyc, myWithdrawals, walletInitialTab, giftTransactions, simulateDemoHostGift, refreshScope } = useApp();
	const scrollContainerRef = (0, import_react.useRef)(null);
	const [activeTab, setActiveTab] = (0, import_react.useState)(() => {
		if (walletInitialTab === "withdraw" || walletInitialTab === "exchange" || walletInitialTab === "history") return walletInitialTab;
		return "recharge";
	});
	const [historyFilter, setHistoryFilter] = (0, import_react.useState)("all");
	(0, import_react.useEffect)(() => {
		if (walletInitialTab === "withdraw" || walletInitialTab === "exchange" || walletInitialTab === "history") setActiveTab(walletInitialTab);
		else if (walletInitialTab === "gifting" || walletInitialTab === "earnings") setActiveTab("recharge");
	}, [walletInitialTab]);
	const effectiveKycStatus = userKyc?.status || currentUser.kycStatus || "not_verified";
	const isKycApproved = effectiveKycStatus === "approved";
	const kycStatusMeta = getKycStatusMeta(effectiveKycStatus);
	const [selectedPackage, setSelectedPackage] = (0, import_react.useState)({
		coins: 1e3,
		pricePkr: calculateCoinPricePkr(1e3),
		bonus: 50,
		popular: true
	});
	const [customCoinsInput, setCustomCoinsInput] = (0, import_react.useState)("");
	const [paymentMethod, setPaymentMethod] = (0, import_react.useState)("EasyPaisa");
	const [payerNumber, setPayerNumber] = (0, import_react.useState)("");
	const [payerName, setPayerName] = (0, import_react.useState)(currentUser.displayName || "");
	const [payerBankName, setPayerBankName] = (0, import_react.useState)("Meezan Bank Limited");
	const [payerTrxId, setPayerTrxId] = (0, import_react.useState)("");
	const [isSubmittingPurchase, setIsSubmittingPurchase] = (0, import_react.useState)(false);
	const [purchaseError, setPurchaseError] = (0, import_react.useState)(null);
	const [purchaseSuccess, setPurchaseSuccess] = (0, import_react.useState)(null);
	const [myPurchaseOrders, setMyPurchaseOrders] = (0, import_react.useState)([]);
	const [showCheckoutModal, setShowCheckoutModal] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		const unsub = subscribeToMyCoinPurchaseOrders(setMyPurchaseOrders);
		return () => unsub();
	}, [currentUser.id]);
	const [withdrawDiamondsAmount, setWithdrawDiamondsAmount] = (0, import_react.useState)(400);
	const [withdrawMethod, setWithdrawMethod] = (0, import_react.useState)("JazzCash");
	const [accountTitle, setAccountTitle] = (0, import_react.useState)("");
	const [accountNumber, setAccountNumber] = (0, import_react.useState)("");
	const [bankName, setBankName] = (0, import_react.useState)("Meezan Bank Limited");
	const [customBankName, setCustomBankName] = (0, import_react.useState)("");
	const [branchCity, setBranchCity] = (0, import_react.useState)("");
	const [isProcessingWithdraw, setIsProcessingWithdraw] = (0, import_react.useState)(false);
	const [cancellingWithdrawId, setCancellingWithdrawId] = (0, import_react.useState)(null);
	const [withdrawError, setWithdrawError] = (0, import_react.useState)(null);
	const [withdrawSuccess, setWithdrawSuccess] = (0, import_react.useState)(null);
	const [exchangeAmount, setExchangeAmount] = (0, import_react.useState)(100);
	const [isProcessingExchange, setIsProcessingExchange] = (0, import_react.useState)(false);
	const [exchangeFeedback, setExchangeFeedback] = (0, import_react.useState)(null);
	const [toastMessage, setToastMessage] = (0, import_react.useState)(null);
	const showToast = (msg) => {
		setToastMessage(msg);
		setTimeout(() => setToastMessage(null), 3500);
	};
	const coinPackages = [
		{
			coins: 100,
			pricePkr: calculateCoinPricePkr(100),
			bonus: 0
		},
		{
			coins: 500,
			pricePkr: calculateCoinPricePkr(500),
			bonus: 15
		},
		{
			coins: 1e3,
			pricePkr: calculateCoinPricePkr(1e3),
			bonus: 50,
			popular: true
		},
		{
			coins: 2500,
			pricePkr: calculateCoinPricePkr(2500),
			bonus: 150
		},
		{
			coins: 5e3,
			pricePkr: calculateCoinPricePkr(5e3),
			bonus: 400,
			bestValue: true
		},
		{
			coins: 1e4,
			pricePkr: calculateCoinPricePkr(1e4),
			bonus: 1e3
		}
	];
	const effectivePurchaseCoins = (() => {
		const parsedCustom = Math.floor(Number(customCoinsInput) || 0);
		return parsedCustom >= 10 ? parsedCustom : selectedPackage.coins;
	})();
	const effectivePurchaseBonus = Math.floor(Number(customCoinsInput) || 0) >= 10 ? 0 : selectedPackage.bonus;
	const effectivePurchasePkr = calculateCoinPricePkr(effectivePurchaseCoins);
	const PAKISTANI_BANKS = [
		"Meezan Bank Limited",
		"Habib Bank Limited (HBL)",
		"United Bank Limited (UBL)",
		"MCB Bank Limited",
		"Allied Bank Limited (ABL)",
		"Bank Alfalah",
		"Standard Chartered Pakistan",
		"Askari Bank",
		"Faysal Bank",
		"The Bank of Punjab (BOP)",
		"BankIslami Pakistan",
		"Dubai Islamic Bank (DIB)",
		"JS Bank",
		"Soneri Bank",
		"Al Baraka Bank",
		"SadaPay",
		"NayaPay",
		"Other / Custom Bank"
	];
	const activePendingWithdrawals = myWithdrawals.filter((w) => [
		"pending",
		"approved",
		"processing"
	].includes(w.status));
	const pendingWithdrawalsDiamonds = activePendingWithdrawals.reduce((sum, w) => sum + Math.max(0, Math.floor(Number(w.amountDiamonds || 0))), 0);
	const effectiveHeldDiamonds = Math.max(Math.max(0, Math.floor(Number(heldDiamonds || 0))), pendingWithdrawalsDiamonds);
	const coinsPkrValue = calculateCoinPricePkr(coins);
	const diamondsPkrValue = calculateDiamondValuePkr(diamonds);
	const heldDiamondsPkrValue = calculateDiamondValuePkr(effectiveHeldDiamonds);
	const totalEarningsDiamonds = Math.max(0, diamonds) + effectiveHeldDiamonds;
	const totalEarningsPkrValue = calculateDiamondValuePkr(totalEarningsDiamonds);
	const isEligibleForWithdraw = diamonds >= 400;
	const safeWithdrawDiamonds = Math.max(0, Math.floor(Number(withdrawDiamondsAmount) || 0));
	const estimatedPkrPayout = calculateDiamondValuePkr(safeWithdrawDiamonds);
	const safeExchangeAmount = Math.max(0, Math.floor(Number(exchangeAmount) || 0));
	const exchangePkrValue = calculateDiamondValuePkr(safeExchangeAmount);
	const handleCheckout = () => {
		setPurchaseError(null);
		setPurchaseSuccess(null);
		setShowCheckoutModal(true);
	};
	const handleSubmitCoinPurchase = async (e) => {
		e.preventDefault();
		setPurchaseError(null);
		setPurchaseSuccess(null);
		if (effectivePurchaseCoins < 10) {
			setPurchaseError("Minimum purchase is 10 Coins (Rs. 25).");
			return;
		}
		if (!payerNumber.trim() || payerNumber.trim().length < 7) {
			setPurchaseError(paymentMethod === "Bank Transfer" ? "Please enter your Bank Account Number or IBAN." : `Please enter your ${paymentMethod} mobile number (e.g. 03001234567).`);
			return;
		}
		if (!payerName.trim()) {
			setPurchaseError("Please enter the Account Holder Name.");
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
				bankName: paymentMethod === "Bank Transfer" ? payerBankName : void 0,
				transactionReference: payerTrxId.trim() || void 0,
				userDisplayName: currentUser.displayName,
				userUniqueId: currentUser.uniqueId
			});
			setMyPurchaseOrders((prev) => [order, ...prev.filter((x) => x.id !== order.id)]);
			setPurchaseSuccess(`Order #${order.id.slice(-6).toUpperCase()} submitted for ${formatGiftNumber(effectivePurchaseCoins)} Coins (${formatPkr(effectivePurchasePkr)}) via ${paymentMethod}! Coins will be credited once verified.`);
			setPayerTrxId("");
			showToast(`Coin order submitted (${formatPkr(effectivePurchasePkr)})!`);
		} catch (err) {
			const msg = err instanceof Error ? err.message : "Could not submit coin purchase order.";
			setPurchaseError(msg);
		} finally {
			setIsSubmittingPurchase(false);
		}
	};
	const approvedCoinSellerStock = officialCoinSellerProfiles.reduce((sum, a) => sum + (a.agencyBalance || 0), 0);
	const hasApprovedCoinSellers = officialCoinSellerProfiles.length > 0;
	const handleSubmitWithdrawal = async (e) => {
		e.preventDefault();
		setWithdrawError(null);
		setWithdrawSuccess(null);
		if (!isKycApproved) {
			setWithdrawError(KYC_REQUIRED_WITHDRAWAL_MESSAGE);
			return;
		}
		if (safeWithdrawDiamonds < 400) {
			setWithdrawError(`Minimum withdrawal is ${400 .toLocaleString()} Diamonds (${formatPkr(MIN_WITHDRAWAL_PKR)}).`);
			return;
		}
		if (diamonds < safeWithdrawDiamonds) {
			setWithdrawError(`Insufficient diamonds! You need ${safeWithdrawDiamonds.toLocaleString()} 💎 (${formatPkr(estimatedPkrPayout)}), available: ${diamonds.toLocaleString()} 💎.`);
			return;
		}
		if (!accountTitle.trim()) {
			setWithdrawError("Please enter your Account Title / Beneficiary Name.");
			return;
		}
		if (!accountNumber.trim()) {
			setWithdrawError("Please enter your Account Number / IBAN / Mobile Account.");
			return;
		}
		const mappedMethod = withdrawMethod === "EasyPaisa" ? "easypaisa" : withdrawMethod === "Bank" ? "bank_transfer" : "jazzcash";
		const finalBank = mappedMethod === "bank_transfer" ? bankName === "Other / Custom Bank" ? customBankName.trim() || "Custom Bank" : bankName : void 0;
		setIsProcessingWithdraw(true);
		try {
			const created = await submitWithdrawalRequest({
				user: currentUser,
				amountDiamonds: safeWithdrawDiamonds,
				paymentMethod: mappedMethod,
				accountTitle: accountTitle.trim(),
				accountNumber: accountNumber.trim(),
				bankName: finalBank ? `${finalBank}${branchCity ? ` (${branchCity.trim()})` : ""}` : ""
			});
			syncWalletHoldState(created.nextDiamonds, created.nextHeldDiamonds);
			setWithdrawSuccess(`Withdrawal ${created.id} (${safeWithdrawDiamonds.toLocaleString()} 💎 = ${formatPkr(created.amountPkr)}) is now PENDING. ${safeWithdrawDiamonds.toLocaleString()} 💎 are locked on hold until paid or rejected.`);
			setAccountTitle("");
			setAccountNumber("");
			setCustomBankName("");
			setBranchCity("");
			showToast(`Withdrawal of ${safeWithdrawDiamonds.toLocaleString()} 💎 (${formatPkr(created.amountPkr)}) placed on hold!`);
		} catch (err) {
			setWithdrawError(err?.message || "Unable to submit withdrawal request right now.");
		} finally {
			setIsProcessingWithdraw(false);
		}
	};
	const handleCancelPendingFromWallet = async (requestId) => {
		setWithdrawError(null);
		setWithdrawSuccess(null);
		setCancellingWithdrawId(requestId);
		try {
			const res = await cancelMyPendingWithdrawal(requestId);
			syncWalletHoldState(res.nextDiamonds, res.nextHeldDiamonds);
			const msg = `Cancelled request — ${res.refundedDiamonds.toLocaleString()} 💎 (${formatPkr(calculateDiamondValuePkr(res.refundedDiamonds))}) returned to your Available balance for exchange or withdrawal.`;
			setWithdrawSuccess(msg);
			showToast(`${res.refundedDiamonds.toLocaleString()} 💎 released back to Available!`);
		} catch (err) {
			setWithdrawError(err?.message || "Unable to cancel this pending withdrawal.");
		} finally {
			setCancellingWithdrawId(null);
		}
	};
	const handleExecuteExchange = async () => {
		setExchangeFeedback(null);
		if (safeExchangeAmount < 10) {
			setExchangeFeedback({
				message: `Minimum exchange is 10 Diamonds (${formatPkr(calculateDiamondValuePkr(10))}).`,
				isError: true
			});
			return;
		}
		if (diamonds < safeExchangeAmount) {
			setExchangeFeedback({
				message: effectiveHeldDiamonds > 0 ? `Cannot exchange locked withdrawal diamonds. Available for exchange: ${diamonds.toLocaleString()} 💎 (${effectiveHeldDiamonds.toLocaleString()} 💎 are currently on hold for pending withdrawal).` : `Insufficient diamonds balance. Available: ${diamonds.toLocaleString()} 💎.`,
				isError: true
			});
			return;
		}
		setIsProcessingExchange(true);
		try {
			const res = await exchangeDiamondsToCoins(safeExchangeAmount);
			if (res.success) {
				setExchangeFeedback({
					message: res.message,
					isError: false
				});
				showToast(`Converted ${safeExchangeAmount.toLocaleString()} 💎 → ${safeExchangeAmount.toLocaleString()} Coins!`);
			} else setExchangeFeedback({
				message: res.message,
				isError: true
			});
		} catch (err) {
			setExchangeFeedback({
				message: err?.message || "Unable to convert diamonds right now.",
				isError: true
			});
		} finally {
			setIsProcessingExchange(false);
		}
	};
	const filteredTransactions = transactions.filter((tx) => {
		if (historyFilter === "all") return true;
		if (historyFilter === "recharge") return tx.type === "recharge";
		if (historyFilter === "withdrawal") return tx.type === "withdrawal" || tx.type === "withdrawal_refund";
		if (historyFilter === "reward") return tx.type === "reward";
		if (historyFilter === "gift_received") return tx.type === "gift_received";
		return true;
	});
	const withdrawPresets = [
		{
			label: "400 💎",
			sub: "Rs. 1,000",
			value: 400
		},
		{
			label: "1,000 💎",
			sub: "Rs. 2,500",
			value: 1e3
		},
		{
			label: "2,000 💎",
			sub: "Rs. 5,000",
			value: 2e3
		},
		{
			label: "4,000 💎",
			sub: "Rs. 10,000",
			value: 4e3
		},
		{
			label: "All 💎",
			sub: formatPkr(diamondsPkrValue),
			value: diamonds
		}
	];
	const exchangePresets = [
		{
			label: "50 💎",
			sub: "Rs. 125",
			value: 50
		},
		{
			label: "100 💎",
			sub: "Rs. 250",
			value: 100
		},
		{
			label: "500 💎",
			sub: "Rs. 1,250",
			value: 500
		},
		{
			label: "All 💎",
			sub: formatPkr(diamondsPkrValue),
			value: diamonds
		}
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		ref: scrollContainerRef,
		className: "relative w-full h-full min-h-screen pb-32 bg-[#09070F] text-white overflow-y-auto select-none",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PullToRefresh, {
				scrollContainerRef,
				label: "Refreshing wallet...",
				onRefresh: () => refreshScope("wallet")
			}),
			toastMessage && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "fixed top-14 left-1/2 -translate-x-1/2 z-50 max-w-[92vw] px-4 py-2.5 rounded-2xl bg-[#1E0F36]/95 border border-[#A855F7]/40 text-white text-xs font-bold shadow-2xl backdrop-blur-md flex items-center gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-4 h-4 text-emerald-400 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "truncate",
					children: toastMessage
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "sticky top-0 z-30 w-full bg-[#0E061B]/95 backdrop-blur-xl border-b border-[#A855F7]/20 px-4 py-3 flex items-center justify-between gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2.5 min-w-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: navigateBack,
						className: "w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-zinc-300 hover:text-white transition-colors cursor-pointer shrink-0",
						"aria-label": "Go back",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "w-4 h-4" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "text-sm sm:text-base font-black text-white truncate",
							children: "Alpha Wallet"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-[11px] text-zinc-400 truncate",
							children: [
								"1 Coin = 1 💎 = Rs. ",
								COIN_RATE_PKR.toFixed(2),
								" PKR"
							]
						})]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2 shrink-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshScopeButton, {
						scope: "wallet",
						compact: true,
						title: "Refresh wallet balances"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "hidden xs:flex sm:flex items-center gap-1 text-[11px] text-emerald-300 font-semibold whitespace-nowrap",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "w-3.5 h-3.5 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Secured" })]
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "w-full max-w-3xl mx-auto",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-4 space-y-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "relative rounded-3xl p-4 sm:p-5 overflow-hidden bg-gradient-to-b from-[#230D42] via-[#16082C] to-[#0D041A] border border-[#A855F7]/35 shadow-2xl shadow-[#7928CA]/20",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute -top-12 -right-12 w-36 h-36 rounded-full bg-[#EC4899]/20 blur-3xl pointer-events-none" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute -bottom-12 -left-12 w-36 h-36 rounded-full bg-[#7928CA]/25 blur-3xl pointer-events-none" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "relative z-10 flex flex-wrap items-center justify-between gap-2 mb-3.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-xs font-bold text-purple-200 flex items-center gap-1.5 min-w-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wallet, { className: "w-4 h-4 text-amber-400 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "truncate",
												children: "Treasury Balances"
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-[11px] font-mono font-bold text-amber-300 whitespace-nowrap tabular-nums",
											children: ["1 Coin = 1 💎 = Rs. ", COIN_RATE_PKR.toFixed(2)]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "relative z-10 grid grid-cols-2 gap-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "p-3.5 rounded-2xl bg-black/45 border border-amber-400/30 backdrop-blur-md flex flex-col justify-between min-w-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "min-w-0",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex items-center gap-1.5 mb-1.5 min-w-0",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
															className: "w-6 h-6 rounded-full bg-amber-400 flex items-center justify-center text-black shrink-0",
															children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Coins, { className: "w-3.5 h-3.5 fill-current text-black" })
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "text-xs font-bold text-amber-300 truncate",
															children: "Coins"
														})]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "text-xl sm:text-2xl font-black font-mono tabular-nums text-white tracking-tight truncate",
														children: formatGiftNumber(coins)
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "text-[11px] font-mono tabular-nums text-amber-200/90 font-semibold mt-0.5 truncate",
														children: ["≈ ", formatPkr(coinsPkrValue)]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
														className: "text-[10px] text-zinc-400 mt-0.5 truncate",
														children: ["Gifting Wallet · Rs. ", COIN_RATE_PKR.toFixed(2)]
													})
												]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => setActiveTab("recharge"),
												className: "mt-3 w-full min-h-[42px] px-3 py-2 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 text-black font-black text-xs shadow cursor-pointer hover:brightness-110 active:scale-[0.98] transition-all flex items-center justify-center gap-1.5 whitespace-nowrap",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Zap, { className: "w-3.5 h-3.5 fill-current shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "truncate",
													children: "Buy Coins"
												})]
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "p-3.5 rounded-2xl bg-black/45 border border-[#EC4899]/35 backdrop-blur-md flex flex-col justify-between min-w-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "min-w-0",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex items-center gap-1.5 mb-1.5 min-w-0",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
															className: "w-6 h-6 rounded-full bg-gradient-to-r from-[#7928CA] to-[#EC4899] flex items-center justify-center text-white shrink-0",
															children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: "text-xs leading-none",
																children: "💎"
															})
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "text-xs font-bold text-pink-300 truncate",
															children: "Earnings"
														})]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "text-xl sm:text-2xl font-black font-mono tabular-nums text-[#EC4899] tracking-tight truncate",
														children: formatGiftNumber(diamonds)
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "text-[11px] font-mono tabular-nums text-emerald-400 font-bold mt-0.5 truncate",
														children: ["Available · ", formatPkr(diamondsPkrValue)]
													}),
													effectiveHeldDiamonds > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "mt-1 flex items-center gap-1 text-[10px] font-mono tabular-nums text-amber-300 font-semibold truncate",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "w-3 h-3 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
															className: "truncate",
															children: [
																formatGiftNumber(effectiveHeldDiamonds),
																" 💎 (",
																formatPkr(heldDiamondsPkrValue),
																") on hold"
															]
														})]
													}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
														className: "text-[10px] text-zinc-400 mt-0.5 truncate",
														children: [
															"1,000 💎 = Rs. 2,500 · Rs. ",
															DIAMOND_RATE_PKR.toFixed(2),
															"/💎"
														]
													})
												]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => setActiveTab("withdraw"),
												className: "mt-3 w-full min-h-[42px] px-3 py-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-black text-xs shadow cursor-pointer hover:brightness-110 active:scale-[0.98] transition-all flex items-center justify-center gap-1.5 whitespace-nowrap",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowDownLeft, { className: "w-3.5 h-3.5 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "truncate",
													children: "Withdraw"
												})]
											})]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "relative z-10 mt-3 p-3 rounded-2xl bg-gradient-to-r from-[#7928CA]/35 via-[#A855F7]/20 to-[#EC4899]/35 border border-[#EC4899]/40 flex items-center justify-between gap-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-2.5 min-w-0 flex-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-400 to-pink-500 text-black flex items-center justify-center shrink-0 shadow",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Repeat, { className: "w-4 h-4 stroke-[2.5]" })
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "min-w-0",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "text-xs font-black text-white truncate",
													children: "Coin Exchange (1 💎 = 1 Coin)"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
													className: "text-[11px] text-purple-200/90 truncate",
													children: [
														"Exchangeable: ",
														formatGiftNumber(diamonds),
														" 💎 (",
														formatPkr(diamondsPkrValue),
														")",
														effectiveHeldDiamonds > 0 ? ` · ${formatGiftNumber(effectiveHeldDiamonds)} 💎 locked` : ""
													]
												})]
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => setActiveTab("exchange"),
											className: "min-h-[40px] px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-black text-xs font-black shrink-0 whitespace-nowrap cursor-pointer active:scale-95 transition-all",
											children: "Exchange"
										})]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setCurrentScreen("agency_management"),
								className: "w-full p-3.5 rounded-2xl bg-gradient-to-r from-[#2B1405] via-[#1B0A2E] to-[#120524] border border-amber-400/35 hover:border-amber-400 transition-all flex items-center justify-between gap-3 shadow-md cursor-pointer group active:scale-[0.99] text-left",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-3 min-w-0 flex-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "w-10 h-10 rounded-xl bg-amber-400/20 text-amber-300 flex items-center justify-center shrink-0 border border-amber-400/30",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Building2, { className: "w-4 h-4" })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0 flex-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-xs font-black text-white group-hover:text-amber-300 transition-colors truncate",
											children: hasApprovedCoinSellers ? "Buy Coins from Official Agency" : "Official Agency Center · Apply"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[11px] text-zinc-400 truncate mt-0.5",
											children: hasApprovedCoinSellers ? `${officialCoinSellerProfiles.length} Verified · Stock: ${formatGiftNumber(approvedCoinSellerStock)} Coins` : "Apply for Coin Seller or Host Agency"
										})]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "w-4 h-4 text-zinc-400 group-hover:text-white shrink-0" })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "p-4 rounded-2xl bg-[#140929] border border-pink-500/25 space-y-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-start justify-between gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "min-w-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
												className: "text-xs font-black text-white flex items-center gap-1.5",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-3.5 h-3.5 text-pink-400 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "60% Host Earnings / 40% App Split" })]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-[11px] text-zinc-400 mt-0.5 leading-relaxed",
												children: [
													"Every gift deducts ",
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
														className: "text-amber-300",
														children: "40% App Share"
													}),
													" and credits",
													" ",
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
														className: "text-pink-300",
														children: "60% Diamonds"
													}),
													" (Rs. ",
													DIAMOND_RATE_PKR.toFixed(2),
													" each) to the recipient's Earnings Wallet."
												]
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[11px] font-mono font-black text-pink-300 whitespace-nowrap shrink-0",
											children: "60 / 40"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid grid-cols-3 gap-2 text-center",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "p-2.5 rounded-xl bg-black/35 border border-white/5 min-w-0",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "text-[10px] text-zinc-400 truncate",
													children: "Total Gifts"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "text-xs font-mono tabular-nums font-black text-white truncate mt-0.5",
													children: formatGiftNumber(giftTransactions.reduce((acc, g) => acc + (g.totalCoins || 0), 0))
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "p-2.5 rounded-xl bg-black/35 border border-pink-500/20 min-w-0",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "text-[10px] text-pink-300 truncate",
													children: "Host 60% 💎"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "text-xs font-mono tabular-nums font-black text-pink-300 truncate mt-0.5",
													children: ["+", formatGiftNumber(giftTransactions.reduce((acc, g) => acc + (g.hostDiamonds || 0), 0))]
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "p-2.5 rounded-xl bg-black/35 border border-amber-400/20 min-w-0",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "text-[10px] text-amber-300 truncate",
													children: "App 40%"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "text-xs font-mono tabular-nums font-black text-amber-300 truncate mt-0.5",
													children: formatGiftNumber(giftTransactions.reduce((acc, g) => acc + (g.appShareCoins || 0), 0))
												})]
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "pt-2.5 border-t border-white/10 space-y-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between text-[11px] text-zinc-400",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-semibold text-zinc-300",
												children: "Quick 60/40 Split Test"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-mono text-[10px]",
												children: "100 Coins → 60 💎 (Rs. 150)"
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "grid grid-cols-3 gap-2",
											children: [
												100,
												500,
												1e3
											].map((amt) => {
												const hostEarn = Math.round(amt * .6);
												return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													onClick: () => {
														const res = simulateDemoHostGift(amt, `Demo ${amt} Gift`);
														showToast(res.message);
													},
													className: "min-h-[42px] px-2 py-1.5 rounded-xl bg-gradient-to-r from-[#7928CA] to-[#EC4899] hover:brightness-110 text-white font-bold cursor-pointer active:scale-95 transition-all flex flex-col items-center justify-center leading-tight",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "text-[11px] font-black font-mono tabular-nums whitespace-nowrap",
														children: [
															amt,
															" → +",
															hostEarn,
															" 💎"
														]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-[9.5px] text-white/85 font-mono tabular-nums whitespace-nowrap",
														children: formatPkr(calculateDiamondValuePkr(hostEarn))
													})]
												}, amt);
											})
										})]
									})
								]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "px-4",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid grid-cols-4 gap-1 p-1 rounded-2xl bg-[#140929] border border-white/10",
							children: [
								{
									id: "recharge",
									label: "Top Up",
									icon: Coins
								},
								{
									id: "withdraw",
									label: "Withdraw",
									icon: ArrowDownLeft
								},
								{
									id: "exchange",
									label: "Exchange",
									icon: Repeat
								},
								{
									id: "history",
									label: "Records",
									icon: History
								}
							].map((tab) => {
								const isActive = activeTab === tab.id;
								const TabIcon = tab.icon;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => setActiveTab(tab.id),
									className: `min-h-[50px] px-1.5 py-2 rounded-xl transition-all flex flex-col items-center justify-center gap-1 cursor-pointer ${isActive ? "bg-gradient-to-r from-[#7928CA] to-[#EC4899] text-white shadow-md font-black" : "text-zinc-400 hover:text-white font-semibold"}`,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabIcon, { className: "w-4 h-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[11px] leading-none whitespace-nowrap truncate max-w-full",
										children: tab.label
									})]
								}, tab.id);
							})
						})
					}),
					activeTab === "recharge" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-4 space-y-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "p-3.5 rounded-2xl bg-gradient-to-r from-emerald-500/15 via-purple-500/15 to-amber-500/15 border border-emerald-400/35 flex items-center justify-between gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2.5 min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "w-9 h-9 rounded-xl bg-amber-400/20 border border-amber-400/40 flex items-center justify-center text-amber-300 shrink-0",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Coins, { className: "w-4 h-4" })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "text-xs font-black text-white truncate",
											children: [
												"Official Rate: Rs. ",
												2.5.toFixed(2),
												" / Coin"
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[11px] text-zinc-300 mt-0.5 truncate",
											children: "EasyPaisa, JazzCash & Bank Transfer"
										})]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs font-mono font-black text-emerald-300 whitespace-nowrap shrink-0",
									children: "Rs. 2.50"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between gap-2 mb-2.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "text-xs font-black text-zinc-200",
									children: "Select Coin Package"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-[11px] text-emerald-300 font-semibold whitespace-nowrap",
									children: ["1 Coin = Rs. ", 2.5.toFixed(2)]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid grid-cols-2 sm:grid-cols-3 gap-2.5",
								children: coinPackages.map((pkg, idx) => {
									const isSelected = !customCoinsInput && selectedPackage.coins === pkg.coins;
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => {
											setCustomCoinsInput("");
											setSelectedPackage(pkg);
										},
										className: `relative p-3.5 rounded-2xl border text-left transition-all cursor-pointer flex flex-col justify-between min-h-[104px] ${isSelected ? "bg-[#2A114D] border-amber-400 shadow-lg shadow-amber-500/15" : "bg-white/[0.04] border-white/10 hover:border-white/25"}`,
										children: [
											pkg.popular && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "absolute -top-2 right-2 px-2 py-0.5 rounded-md bg-gradient-to-r from-amber-400 to-rose-500 text-black text-[9px] font-black shadow whitespace-nowrap",
												children: "Popular"
											}),
											pkg.bestValue && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "absolute -top-2 right-2 px-2 py-0.5 rounded-md bg-gradient-to-r from-emerald-400 to-teal-500 text-black text-[9px] font-black shadow whitespace-nowrap",
												children: "Best Value"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-2 mb-2 min-w-0",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "w-7 h-7 rounded-full bg-amber-400/20 text-amber-300 flex items-center justify-center shrink-0",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Coins, { className: "w-4 h-4 fill-current" })
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "min-w-0",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "text-base font-black font-mono tabular-nums text-white truncate",
														children: formatGiftNumber(pkg.coins)
													}), pkg.bonus > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "text-[10px] font-bold text-emerald-400 font-mono tabular-nums truncate",
														children: [
															"+",
															pkg.bonus,
															" Bonus"
														]
													})]
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "pt-2 border-t border-white/10 flex items-center justify-between gap-1",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-xs font-black text-amber-300 font-mono tabular-nums truncate",
													children: formatPkr(pkg.pricePkr)
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-[10px] font-bold text-emerald-300 shrink-0",
													children: "PKR"
												})]
											})
										]
									}, idx);
								})
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "p-4 rounded-2xl bg-[#140929] border border-white/10 space-y-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "text-xs font-bold text-zinc-200",
										children: "Custom Coins Amount"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-xs font-mono tabular-nums font-black text-amber-300 whitespace-nowrap",
										children: ["Total: ", formatPkr(effectivePurchasePkr)]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "number",
									min: 10,
									step: 10,
									value: customCoinsInput,
									onChange: (e) => setCustomCoinsInput(e.target.value),
									placeholder: "e.g. 200, 1500, 20000",
									className: "w-full h-11 px-3.5 rounded-xl bg-black/40 border border-white/15 focus:border-amber-400 focus:outline-none text-sm font-mono tabular-nums font-bold text-white"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-xs font-bold text-zinc-200 mb-2",
								children: "Payment Method"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid grid-cols-3 gap-2",
								children: [
									{
										id: "EasyPaisa",
										label: "EasyPaisa",
										accent: "from-emerald-600 to-green-500"
									},
									{
										id: "JazzCash",
										label: "JazzCash",
										accent: "from-rose-600 to-amber-500"
									},
									{
										id: "Bank Transfer",
										label: "Bank",
										accent: "from-blue-600 to-indigo-500"
									}
								].map((m) => {
									const isSelected = paymentMethod === m.id;
									return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setPaymentMethod(m.id),
										className: `min-h-[44px] px-2.5 py-2 rounded-xl text-center text-xs font-black border transition-all cursor-pointer active:scale-95 flex items-center justify-center whitespace-nowrap ${isSelected ? `bg-gradient-to-r ${m.accent} text-white border-white/40 shadow-lg` : "bg-white/5 border-white/10 text-zinc-300 hover:text-white"}`,
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "truncate",
											children: m.label
										})
									}, m.id);
								})
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: handleCheckout,
								className: "w-full min-h-[48px] px-4 py-3 rounded-2xl bg-gradient-to-r from-amber-400 via-pink-500 to-[#7928CA] hover:brightness-110 text-white font-black text-xs sm:text-sm flex items-center justify-center gap-2 shadow-lg shadow-pink-500/25 transition-all cursor-pointer active:scale-[0.98]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CreditCard, { className: "w-4 h-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "truncate",
									children: [
										"Buy ",
										formatGiftNumber(effectivePurchaseCoins),
										" Coins · ",
										formatPkr(effectivePurchasePkr)
									]
								})]
							}),
							myPurchaseOrders.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "pt-3 border-t border-white/10 space-y-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex items-center justify-between",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-xs font-bold text-amber-300",
										children: [
											"My Coin Orders (",
											myPurchaseOrders.length,
											")"
										]
									})
								}), myPurchaseOrders.slice(0, 6).map((ord) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-3 rounded-2xl bg-[#150C28] border border-white/10 flex items-center justify-between gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0 flex-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "text-xs font-black text-white truncate",
											children: [
												formatGiftNumber(ord.coins),
												" Coins",
												ord.bonusCoins ? ` (+${ord.bonusCoins})` : "",
												" · ",
												ord.paymentMethod
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "text-[11px] text-zinc-400 font-mono truncate",
											children: [
												ord.paymentNumber,
												" · ",
												ord.accountHolderName
											]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-right shrink-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-xs font-mono tabular-nums font-black text-amber-300",
											children: formatPkr(ord.totalPkr)
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: `text-[10px] font-bold capitalize ${ord.status === "approved" ? "text-emerald-400" : ord.status === "rejected" ? "text-rose-400" : "text-amber-300"}`,
											children: ord.status
										})]
									})]
								}, ord.id))]
							})
						]
					}),
					activeTab === "withdraw" && !isKycApproved && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "p-4 space-y-4",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-5 rounded-2xl bg-amber-500/10 border border-amber-500/35 space-y-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-start gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "w-10 h-10 rounded-xl bg-amber-500/20 flex items-center justify-center shrink-0",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "w-5 h-5 text-amber-400" })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-1.5",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "text-sm font-bold text-amber-300",
											children: "KYC Verification Required"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs text-zinc-200 leading-relaxed",
											children: "Your KYC verification is required before you can withdraw funds. Please complete your KYC verification to continue."
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-[11px] text-zinc-400",
											children: [
												"Current KYC Status:",
												" ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: `font-semibold ${kycStatusMeta.colorClass}`,
													children: kycStatusMeta.label
												})
											]
										})
									]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setCurrentScreen("kyc_verification"),
								className: "w-full h-11 rounded-xl bg-gradient-to-r from-[#7928CA] to-[#EC4899] text-white text-sm font-bold cursor-pointer",
								children: "Complete KYC"
							})]
						})
					}),
					activeTab === "withdraw" && isKycApproved && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						onSubmit: handleSubmitWithdrawal,
						className: "p-4 space-y-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-xs font-semibold text-emerald-300 flex items-center gap-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "w-4 h-4 shrink-0" }), "KYC Verified · Withdrawals Unlocked"]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => setCurrentScreen("withdrawal"),
									className: "text-[11px] font-bold text-white underline cursor-pointer",
									children: [
										"Full History (",
										myWithdrawals.length,
										")"
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "p-4 rounded-2xl bg-gradient-to-r from-[#170B28] via-[#100720] to-[#0A0314] border border-[#EC4899]/30 space-y-2.5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap items-center justify-between gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-xs font-black text-white flex items-center gap-1.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-sm leading-none",
												children: "💎"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Diamond Cash Out (PKR)" })]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-[11px] font-mono font-bold text-emerald-400 whitespace-nowrap",
											children: [
												"1 💎 = Rs. ",
												2.5.toFixed(2),
												" PKR"
											]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-[11px] text-zinc-300 leading-relaxed",
										children: [
											"Your Earnings Diamonds carry the exact same value as Coins:",
											" ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
												className: "text-white",
												children: [
													"Rs. ",
													2.5.toFixed(2),
													" PKR per Diamond"
												]
											}),
											". Withdraw directly to JazzCash, EasyPaisa, or any Pakistani Bank Account."
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: `p-3 rounded-xl border text-xs flex items-start gap-2 ${isEligibleForWithdraw ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-200" : "bg-rose-500/15 border-rose-500/30 text-rose-200"}`,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, { className: "w-4 h-4 shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isEligibleForWithdraw ? `Eligible! Available: ${diamonds.toLocaleString()} 💎 (${formatPkr(diamondsPkrValue)}). Minimum cash out is 400 💎 (${formatPkr(1e3)}).` : `Minimum withdrawal is ${400 .toLocaleString()} 💎 (${formatPkr(1e3)}). You need ${(400 - diamonds).toLocaleString()} more 💎.` })]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-3 gap-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/25",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-[10px] text-emerald-300 font-semibold",
												children: "Available"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-xs font-mono tabular-nums font-black text-white mt-0.5",
												children: [diamonds.toLocaleString(), " 💎"]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-[10px] font-mono tabular-nums text-emerald-400",
												children: formatPkr(diamondsPkrValue)
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "p-3 rounded-xl bg-amber-500/10 border border-amber-500/25",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-[10px] text-amber-300 font-semibold",
												children: "On Hold"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-xs font-mono tabular-nums font-black text-amber-300 mt-0.5",
												children: [effectiveHeldDiamonds.toLocaleString(), " 💎"]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-[10px] font-mono tabular-nums text-amber-200/80",
												children: formatPkr(heldDiamondsPkrValue)
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "p-3 rounded-xl bg-white/[0.04] border border-white/10",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-[10px] text-zinc-400 font-semibold",
												children: "Total"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-xs font-mono tabular-nums font-black text-white mt-0.5",
												children: [totalEarningsDiamonds.toLocaleString(), " 💎"]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-[10px] font-mono tabular-nums text-zinc-400",
												children: formatPkr(totalEarningsPkrValue)
											})
										]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-2.5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											className: "text-xs font-bold text-zinc-200",
											children: "Withdrawal Amount (Diamonds ↔ PKR)"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[11px] font-mono tabular-nums font-bold text-emerald-400 whitespace-nowrap",
											children: "1,000 💎 = Rs. 2,500"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid grid-cols-1 sm:grid-cols-2 gap-2.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[10px] text-zinc-400 block mb-1",
											children: "Diamonds (💎)"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "relative",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-sm absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none",
												children: "💎"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "number",
												min: 400,
												max: Math.max(400, diamonds),
												step: 10,
												value: withdrawDiamondsAmount || "",
												onChange: (e) => setWithdrawDiamondsAmount(Math.max(0, parseInt(e.target.value, 10) || 0)),
												placeholder: String(400),
												className: "w-full h-12 pl-9 pr-3 rounded-xl bg-white/5 border border-white/15 focus:border-emerald-400 focus:outline-none text-sm font-mono tabular-nums font-bold text-white"
											})]
										})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[10px] text-zinc-400 block mb-1",
											children: "Exact Payout (PKR @ Rs. 2.50 / 💎)"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "relative",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-xs font-mono font-bold text-emerald-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none",
												children: "Rs."
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "number",
												min: 1e3,
												step: 25,
												value: estimatedPkrPayout || "",
												onChange: (e) => {
													const rawPkr = Number(e.target.value);
													setWithdrawDiamondsAmount(calculateDiamondsFromPkr(rawPkr));
												},
												placeholder: String(1e3),
												className: "w-full h-12 pl-10 pr-3 rounded-xl bg-emerald-500/10 border border-emerald-400/35 focus:border-emerald-400 focus:outline-none text-sm font-mono tabular-nums font-black text-emerald-300"
											})]
										})] })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "grid grid-cols-3 sm:grid-cols-5 gap-2 pt-1",
										children: withdrawPresets.map((preset) => {
											const isSelected = safeWithdrawDiamonds === preset.value && preset.value > 0;
											return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => setWithdrawDiamondsAmount(preset.value),
												className: `min-h-[46px] px-2 py-1.5 rounded-xl border transition-all cursor-pointer flex flex-col items-center justify-center leading-tight ${isSelected ? "bg-emerald-500 text-black border-emerald-400 shadow font-black" : "bg-white/5 hover:bg-white/10 text-zinc-200 border-white/10 font-bold"}`,
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-[11px] font-mono tabular-nums whitespace-nowrap",
													children: preset.label
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: `text-[9.5px] font-mono tabular-nums whitespace-nowrap mt-0.5 ${isSelected ? "text-black/80" : "text-zinc-400"}`,
													children: preset.sub
												})]
											}, preset.label);
										})
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "p-4 rounded-2xl bg-[#140A28] border border-amber-400/30 space-y-2.5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-xs font-bold text-zinc-300",
											children: "Net Payout (PKR)"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-base font-mono tabular-nums font-black text-amber-300 whitespace-nowrap",
											children: formatPkr(estimatedPkrPayout)
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "px-3 py-2 rounded-xl bg-black/40 border border-white/10 flex items-center justify-between text-[11px] font-mono tabular-nums",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-zinc-300",
											children: [
												safeWithdrawDiamonds.toLocaleString(),
												" 💎 × Rs. ",
												2.5.toFixed(2)
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "font-black text-emerald-400",
											children: ["= ", formatPkr(estimatedPkrPayout)]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-[11px] text-zinc-400 pt-0.5 leading-relaxed",
										children: [
											"Upon submission, ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
												className: "text-amber-300",
												children: [safeWithdrawDiamonds.toLocaleString(), " 💎"]
											}),
											" ",
											"are placed ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
												className: "text-white",
												children: "On Hold"
											}),
											" and cannot be exchanged until payout completes. Your remaining available balance remains exchangeable. If rejected or cancelled, held diamonds return automatically."
										]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "text-xs font-bold text-zinc-200 block",
									children: "Withdrawal Channel"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "grid grid-cols-3 gap-2",
									children: [
										{
											id: "JazzCash",
											label: "JazzCash"
										},
										{
											id: "EasyPaisa",
											label: "EasyPaisa"
										},
										{
											id: "Bank",
											label: "Bank Account"
										}
									].map((m) => {
										const isSelected = withdrawMethod === m.id;
										return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => setWithdrawMethod(m.id),
											className: `min-h-[44px] px-3 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer flex items-center justify-center whitespace-nowrap ${isSelected ? "bg-gradient-to-r from-emerald-600 to-teal-600 border-emerald-400 text-white shadow font-black" : "bg-white/5 border-white/10 text-zinc-300 hover:text-white"}`,
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "truncate",
												children: m.label
											})
										}, m.id);
									})
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "p-4 rounded-2xl bg-white/[0.04] border border-white/10 space-y-3",
								children: [
									withdrawMethod === "Bank" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											className: "text-xs font-semibold text-zinc-300 block mb-1.5",
											children: "Select Pakistani Bank"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
											value: bankName,
											onChange: (e) => setBankName(e.target.value),
											className: "w-full h-11 px-3 rounded-xl bg-[#140929] border border-white/15 focus:border-emerald-400 text-xs text-white",
											children: PAKISTANI_BANKS.map((bank, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: bank,
												children: bank
											}, idx))
										})] }),
										bankName === "Other / Custom Bank" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											className: "text-xs font-semibold text-zinc-300 block mb-1.5",
											children: "Bank Name"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "text",
											value: customBankName,
											onChange: (e) => setCustomBankName(e.target.value),
											placeholder: "e.g. Dubai Islamic Bank Pakistan",
											className: "w-full h-11 px-3 rounded-xl bg-white/5 border border-white/15 focus:border-emerald-400 focus:outline-none text-xs text-white"
										})] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											className: "text-xs font-semibold text-zinc-300 block mb-1.5",
											children: "Branch Name / City (Optional)"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "text",
											value: branchCity,
											onChange: (e) => setBranchCity(e.target.value),
											placeholder: "e.g. Main Boulevard Lahore",
											className: "w-full h-11 px-3 rounded-xl bg-white/5 border border-white/15 focus:border-emerald-400 focus:outline-none text-xs text-white"
										})] })
									] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "text-xs font-semibold text-zinc-300 block mb-1.5",
										children: "Account Title (Beneficiary Name)"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										value: accountTitle,
										onChange: (e) => setAccountTitle(e.target.value),
										placeholder: "e.g. Muhammad Ali Khan",
										className: "w-full h-11 px-3 rounded-xl bg-white/5 border border-white/15 focus:border-emerald-400 focus:outline-none text-xs text-white"
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "text-xs font-semibold text-zinc-300 block mb-1.5",
										children: withdrawMethod === "Bank" ? "Account Number / IBAN (PKxx...)" : `${withdrawMethod} Mobile Number`
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										value: accountNumber,
										onChange: (e) => setAccountNumber(e.target.value),
										placeholder: withdrawMethod === "Bank" ? "PK36MEZN0000123456789012" : "03001234567",
										className: "w-full h-11 px-3 rounded-xl bg-white/5 border border-white/15 focus:border-emerald-400 focus:outline-none text-xs font-mono text-white"
									})] })
								]
							}),
							withdrawError && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "p-3 rounded-xl bg-rose-500/20 border border-rose-500/40 text-rose-200 text-xs flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, { className: "w-4 h-4 shrink-0 text-rose-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: withdrawError })]
							}),
							withdrawSuccess && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "p-3 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-200 text-xs flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-4 h-4 shrink-0 text-emerald-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: withdrawSuccess })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "submit",
								disabled: !isEligibleForWithdraw || isProcessingWithdraw || safeWithdrawDiamonds < 400 || diamonds < safeWithdrawDiamonds,
								className: `w-full min-h-[48px] px-4 py-3 rounded-2xl font-black text-xs sm:text-sm flex items-center justify-center gap-2 shadow-lg transition-all ${!isEligibleForWithdraw || isProcessingWithdraw || safeWithdrawDiamonds < 400 || diamonds < safeWithdrawDiamonds ? "bg-zinc-800 text-zinc-500 cursor-not-allowed opacity-60" : "bg-gradient-to-r from-emerald-500 via-teal-500 to-emerald-600 text-white shadow-emerald-500/25 hover:brightness-110 active:scale-[0.98] cursor-pointer"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowDownLeft, { className: "w-4 h-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "truncate",
									children: isProcessingWithdraw ? "Submitting Cash Out..." : `Withdraw ${safeWithdrawDiamonds.toLocaleString()} 💎 · ${formatPkr(estimatedPkrPayout)}`
								})]
							}),
							activePendingWithdrawals.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-4 pt-4 border-t border-white/10 space-y-2.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-xs font-bold text-amber-300 flex items-center gap-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "w-3.5 h-3.5 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
											"Active Held Withdrawals (",
											activePendingWithdrawals.length,
											")"
										] })]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-[11px] font-mono tabular-nums text-amber-200",
										children: [
											effectiveHeldDiamonds.toLocaleString(),
											" 💎 (",
											formatPkr(heldDiamondsPkrValue),
											")"
										]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "space-y-2",
									children: activePendingWithdrawals.map((req) => {
										const st = getWithdrawalStatusMeta(req.status);
										const reqDiamonds = Math.max(0, Math.floor(Number(req.amountDiamonds || 0)));
										const reqPkr = Number(req.amountPkr || calculateDiamondValuePkr(reqDiamonds));
										return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "p-3 rounded-2xl bg-[#170E28] border border-amber-400/30 space-y-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center justify-between gap-3",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center gap-2.5 min-w-0 flex-1",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "w-9 h-9 rounded-xl bg-amber-400/20 text-amber-300 flex items-center justify-center shrink-0",
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "w-4 h-4" })
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "min-w-0 flex-1",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "text-xs font-bold text-white truncate",
															children: [
																WITHDRAWAL_METHOD_LABELS[req.paymentMethod] || req.paymentMethod,
																" ·",
																" ",
																req.maskedAccountNumber
															]
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
															className: "text-[11px] text-amber-200/80 mt-0.5 truncate",
															children: [reqDiamonds.toLocaleString(), " 💎 locked on hold · Non-exchangeable"]
														})]
													})]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "text-right shrink-0",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "text-xs font-black text-amber-300 font-mono tabular-nums whitespace-nowrap",
														children: formatPkr(reqPkr)
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: `inline-block mt-0.5 px-1.5 py-0.5 rounded text-[9px] font-bold border ${st.bgClass} ${st.borderClass} ${st.colorClass}`,
														children: st.label
													})]
												})]
											}), req.status === "pending" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												disabled: cancellingWithdrawId === req.id,
												onClick: () => handleCancelPendingFromWallet(req.id),
												className: "w-full h-9 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 text-[11px] font-semibold text-zinc-200 cursor-pointer disabled:opacity-50",
												children: cancellingWithdrawId === req.id ? "Releasing Hold..." : "Cancel Pending Request & Release Hold"
											})]
										}, req.id);
									})
								})]
							})
						]
					}),
					activeTab === "exchange" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-4 space-y-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "p-4 rounded-2xl bg-[#150A2B] border border-purple-400/30 space-y-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
										className: "text-sm font-black text-white flex items-center gap-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Repeat, { className: "w-4 h-4 text-amber-400 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Exchange Diamonds to Coins" })]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-[11px] font-mono font-bold text-amber-300 whitespace-nowrap",
										children: [
											"1 💎 = 1 Coin (Rs. ",
											2.5.toFixed(2),
											")"
										]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-xs text-zinc-300 leading-relaxed",
									children: [
										"Convert your ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
											className: "text-white",
											children: "Available (non-held)"
										}),
										" Earnings Diamonds into Gifting Coins instantly at exact ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "1:1 parity" }),
										" (Rs. ",
										2.5.toFixed(2),
										" each · 1,000 💎 = Rs. 2,500)."
									]
								})]
							}),
							effectiveHeldDiamonds > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "p-3.5 rounded-2xl bg-amber-500/10 border border-amber-500/35 space-y-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-xs font-bold text-amber-300 flex items-center gap-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "w-3.5 h-3.5 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Held for Pending Withdrawal (Locked)" })]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-xs font-mono tabular-nums font-black text-amber-300",
										children: [
											effectiveHeldDiamonds.toLocaleString(),
											" 💎 (",
											formatPkr(heldDiamondsPkrValue),
											")"
										]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-[11px] text-zinc-300 leading-relaxed",
									children: [
										"Diamonds attached to a pending withdrawal cannot be exchanged. Only your remaining available balance (",
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
											className: "text-emerald-300",
											children: [
												diamonds.toLocaleString(),
												" 💎 · ",
												formatPkr(diamondsPkrValue)
											]
										}),
										") is exchangeable. If your withdrawal is rejected or cancelled, held diamonds automatically return here."
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											className: "text-xs font-bold text-zinc-200",
											children: "Diamonds to Convert"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-xs font-mono tabular-nums font-bold text-pink-300 whitespace-nowrap",
											children: [
												"Exchangeable: ",
												diamonds.toLocaleString(),
												" 💎"
											]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "relative",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-sm absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none",
												children: "💎"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "number",
												min: 10,
												max: Math.max(10, diamonds),
												step: 10,
												value: exchangeAmount || "",
												onChange: (e) => setExchangeAmount(Math.max(0, parseInt(e.target.value, 10) || 0)),
												placeholder: "100",
												className: "w-full h-12 pl-10 pr-28 rounded-xl bg-white/5 border border-white/15 focus:border-amber-400 focus:outline-none text-sm font-mono tabular-nums font-bold text-amber-300"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "absolute right-3.5 top-1/2 -translate-y-1/2 text-xs font-mono tabular-nums font-bold text-zinc-300 pointer-events-none",
												children: formatPkr(exchangePkrValue)
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "grid grid-cols-4 gap-2 pt-1",
										children: exchangePresets.map((preset) => {
											const isSelected = safeExchangeAmount === preset.value && preset.value > 0;
											return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => setExchangeAmount(preset.value),
												className: `min-h-[46px] px-2 py-1.5 rounded-xl border transition-all cursor-pointer flex flex-col items-center justify-center leading-tight ${isSelected ? "bg-amber-400 text-black border-amber-300 font-black shadow" : "bg-white/5 hover:bg-white/10 text-zinc-200 border-white/10 font-bold"}`,
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-[11px] font-mono tabular-nums whitespace-nowrap",
													children: preset.label
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: `text-[9.5px] font-mono tabular-nums whitespace-nowrap mt-0.5 ${isSelected ? "text-black/80" : "text-zinc-400"}`,
													children: preset.sub
												})]
											}, preset.label);
										})
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "p-4 rounded-2xl bg-black/45 border border-white/10 grid grid-cols-[1fr_auto_1fr] items-center gap-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-center min-w-0",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[10px] text-zinc-400 block",
												children: "From Earnings"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "text-sm font-mono tabular-nums font-black text-[#EC4899] block truncate mt-0.5",
												children: [
													"-",
													safeExchangeAmount.toLocaleString(),
													" 💎"
												]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[10px] font-mono tabular-nums text-zinc-400 block truncate",
												children: formatPkr(exchangePkrValue)
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center shrink-0",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Repeat, { className: "w-4 h-4 text-amber-300" })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-center min-w-0",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[10px] text-zinc-400 block",
												children: "To Gifting Wallet"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "text-sm font-mono tabular-nums font-black text-amber-300 block truncate mt-0.5",
												children: [
													"+",
													safeExchangeAmount.toLocaleString(),
													" Coins"
												]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[10px] font-mono tabular-nums text-emerald-400 block truncate",
												children: formatPkr(exchangePkrValue)
											})
										]
									})
								]
							}),
							exchangeFeedback && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: `p-3 rounded-xl border text-xs flex items-center gap-2 ${exchangeFeedback.isError ? "bg-rose-500/20 border-rose-500/40 text-rose-200" : "bg-emerald-500/20 border-emerald-500/40 text-emerald-200"}`,
								children: [exchangeFeedback.isError ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, { className: "w-4 h-4 text-rose-400 shrink-0" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-4 h-4 text-emerald-400 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: exchangeFeedback.message })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: handleExecuteExchange,
								disabled: isProcessingExchange || safeExchangeAmount < 10 || diamonds < safeExchangeAmount,
								className: `w-full min-h-[48px] px-4 py-3 rounded-2xl font-black text-xs sm:text-sm flex items-center justify-center gap-2 shadow-lg transition-all ${isProcessingExchange || safeExchangeAmount < 10 || diamonds < safeExchangeAmount ? "bg-zinc-800 text-zinc-500 cursor-not-allowed opacity-60" : "bg-gradient-to-r from-amber-400 via-pink-500 to-[#7928CA] text-white shadow-purple-500/25 hover:brightness-110 active:scale-[0.98] cursor-pointer"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Repeat, { className: "w-4 h-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "truncate",
									children: isProcessingExchange ? "Converting..." : `Convert ${safeExchangeAmount.toLocaleString()} 💎 → Coins`
								})]
							})
						]
					}),
					activeTab === "history" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-4 space-y-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none",
								children: [
									{
										id: "all",
										label: "All"
									},
									{
										id: "recharge",
										label: "Top-Ups"
									},
									{
										id: "withdrawal",
										label: "Withdrawals"
									},
									{
										id: "gift_received",
										label: "Earnings"
									},
									{
										id: "reward",
										label: "Rewards"
									}
								].map((f) => {
									const isSelected = historyFilter === f.id;
									return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setHistoryFilter(f.id),
										className: `min-h-[38px] px-3.5 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer transition-all border ${isSelected ? "bg-purple-600 text-white border-purple-400 shadow-sm" : "bg-white/5 hover:bg-white/10 text-zinc-300 border-white/10"}`,
										children: f.label
									}, f.id);
								})
							}),
							filteredTransactions.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "p-8 rounded-2xl bg-[#140929] border border-white/5 text-center space-y-1.5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(History, { className: "w-8 h-8 text-zinc-500 mx-auto" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs font-bold text-zinc-300",
										children: "No transactions found"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] text-zinc-500",
										children: "Your top-ups, 60% gift earnings, exchanges and withdrawals will appear here."
									})
								]
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "space-y-2",
								children: filteredTransactions.map((tx) => {
									const isPositive = tx.type === "recharge" || tx.type === "reward" || tx.type === "gift_received" || tx.type === "diamond_exchange" || tx.type === "withdrawal_refund";
									const displayAmount = tx.currency === "PKR" ? formatPkr(tx.amount) : tx.currency === "USD" ? `$${tx.amount.toFixed(2)}` : tx.type === "withdrawal" || tx.type === "withdrawal_refund" ? `${tx.amount.toLocaleString()} 💎` : `${tx.amount.toLocaleString()} ${tx.currency === "diamonds" ? "💎" : "Coins"}`;
									const subPkr = tx.pkrAmount ?? (tx.currency === "diamonds" ? calculateDiamondValuePkr(tx.amount) : tx.currency === "coins" ? calculateCoinPricePkr(tx.amount) : void 0);
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "p-3.5 rounded-2xl bg-[#140D26] border border-white/10 flex items-center justify-between gap-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-2.5 min-w-0 flex-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: `w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${tx.type === "withdrawal" ? "bg-rose-500/20 text-rose-300" : isPositive ? "bg-emerald-500/20 text-emerald-300" : "bg-white/5 text-zinc-400"}`,
												children: tx.type === "withdrawal" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowDownLeft, { className: "w-4 h-4" }) : isPositive ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { className: "w-4 h-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Coins, { className: "w-4 h-4" })
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "min-w-0 flex-1",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
													className: "text-xs font-bold text-white truncate",
													children: tx.title
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "text-[10px] text-zinc-400 mt-0.5 font-mono truncate",
													children: [
														tx.date,
														" · ",
														tx.status === "pending" ? "Pending Review" : tx.status
													]
												})]
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "text-right shrink-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: `text-xs font-black font-mono tabular-nums whitespace-nowrap ${tx.type === "withdrawal" ? "text-rose-400" : isPositive ? "text-emerald-400" : "text-zinc-300"}`,
												children: [tx.type === "withdrawal" ? "-" : isPositive ? "+" : "-", displayAmount]
											}), subPkr !== void 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "text-[10px] text-zinc-400 font-mono tabular-nums whitespace-nowrap",
												children: formatPkr(subPkr)
											})]
										})]
									}, tx.id);
								})
							}),
							giftTransactions.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "pt-3 space-y-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between gap-2 px-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-xs font-bold text-pink-300",
										children: [
											"60/40 Gift Ledger (",
											giftTransactions.length,
											")"
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[10px] text-zinc-400 whitespace-nowrap",
										children: "60% Host · 40% App"
									})]
								}), giftTransactions.slice(0, 15).map((g) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-3 rounded-2xl bg-[#140D26] border border-pink-500/20 flex items-center justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0 flex-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "text-xs font-bold text-white truncate",
											children: [
												g.giftIcon,
												" ",
												g.giftName,
												" ",
												g.quantity > 1 ? `x${g.quantity}` : "",
												" → ",
												g.recipientName
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "text-[10px] text-zinc-400 font-mono mt-0.5 truncate",
											children: [
												g.totalCoins.toLocaleString(),
												" Coins (",
												formatPkr(calculateCoinPricePkr(g.totalCoins)),
												") ·",
												" ",
												g.context.toUpperCase()
											]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-right shrink-0 font-mono tabular-nums",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "text-[11px] font-black text-pink-300 whitespace-nowrap",
											children: [
												"+",
												g.hostDiamonds.toLocaleString(),
												" 💎"
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-[10px] text-emerald-400 whitespace-nowrap",
											children: formatPkr(calculateDiamondValuePkr(g.hostDiamonds))
										})]
									})]
								}, g.id))]
							})
						]
					})
				]
			}),
			showCheckoutModal && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				onClick: () => !isSubmittingPurchase && setShowCheckoutModal(false),
				className: "fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					onClick: (e) => e.stopPropagation(),
					className: "w-full max-w-sm max-h-[90vh] overflow-y-auto rounded-3xl bg-gradient-to-b from-[#1C0D34] via-[#120822] to-[#0A0414] border border-amber-400/40 shadow-2xl p-5 space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-[11px] font-mono font-bold text-amber-300",
										children: [
											"Rate: Rs. ",
											2.5.toFixed(2),
											" / Coin"
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
										className: "text-base font-black text-white mt-0.5 truncate",
										children: ["Buy Coins via ", paymentMethod]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-[11px] text-zinc-400 mt-0.5",
										children: [
											"Enter your ",
											paymentMethod,
											" details to place your order."
										]
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								disabled: isSubmittingPurchase,
								onClick: () => setShowCheckoutModal(false),
								className: "w-10 h-10 rounded-full bg-white/10 hover:bg-white/15 flex items-center justify-center text-zinc-300 cursor-pointer shrink-0",
								"aria-label": "Close modal",
								children: "✕"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-3.5 rounded-2xl bg-[#1A1033] border border-[#A855F7]/30 flex items-center justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-[10px] text-zinc-400 font-bold",
									children: "Total Coins"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "text-base font-black font-mono tabular-nums text-amber-300 flex items-center gap-1 flex-wrap",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Coins, { className: "w-4 h-4 text-amber-400 shrink-0" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: formatGiftNumber(effectivePurchaseCoins) }),
										effectivePurchaseBonus > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-[10px] font-bold text-emerald-300",
											children: ["+", formatGiftNumber(effectivePurchaseBonus)]
										})
									]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-right shrink-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-[10px] text-zinc-400 font-bold",
									children: "Payable"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-base font-black font-mono tabular-nums text-emerald-300 whitespace-nowrap",
									children: formatPkr(effectivePurchasePkr)
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid grid-cols-3 gap-2",
							children: [
								{
									id: "EasyPaisa",
									label: "EasyPaisa"
								},
								{
									id: "JazzCash",
									label: "JazzCash"
								},
								{
									id: "Bank Transfer",
									label: "Bank"
								}
							].map((method) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setPaymentMethod(method.id),
								className: `min-h-[42px] px-2 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer flex items-center justify-center whitespace-nowrap ${paymentMethod === method.id ? "bg-[#7928CA] border-[#C084FC] text-white shadow-md" : "bg-white/5 border-white/10 text-zinc-300 hover:bg-white/10"}`,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "truncate",
									children: method.label
								})
							}, method.id))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
							onSubmit: handleSubmitCoinPurchase,
							className: "space-y-3",
							children: [
								paymentMethod === "Bank Transfer" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "text-[11px] font-bold text-zinc-300 block mb-1",
									children: "Select Bank"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
									value: payerBankName,
									onChange: (e) => setPayerBankName(e.target.value),
									className: "w-full h-11 rounded-xl bg-[#0F091F] border border-white/15 px-3 text-xs text-white focus:outline-none focus:border-amber-400",
									children: PAKISTANI_BANKS.map((bank) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: bank,
										className: "bg-[#120822] text-white",
										children: bank
									}, bank))
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "text-[11px] font-bold text-zinc-300 block mb-1",
									children: paymentMethod === "Bank Transfer" ? "Bank Account / IBAN Number" : `${paymentMethod} Mobile Number`
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									required: true,
									value: payerNumber,
									onChange: (e) => setPayerNumber(e.target.value),
									placeholder: paymentMethod === "Bank Transfer" ? "PK00 MEZN 0000 0000 0000 0000" : "03XX-XXXXXXX",
									className: "w-full h-11 rounded-xl bg-[#0F091F] border border-white/15 px-3 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-amber-400"
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "text-[11px] font-bold text-zinc-300 block mb-1",
									children: "Account Holder Name"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									required: true,
									value: payerName,
									onChange: (e) => setPayerName(e.target.value),
									placeholder: "Full account holder name",
									className: "w-full h-11 rounded-xl bg-[#0F091F] border border-white/15 px-3 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-amber-400"
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "text-[11px] font-bold text-zinc-300 block mb-1",
									children: "Transaction ID / Reference (Optional)"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									value: payerTrxId,
									onChange: (e) => setPayerTrxId(e.target.value),
									placeholder: "e.g. TID123456789",
									className: "w-full h-11 rounded-xl bg-[#0F091F] border border-white/15 px-3 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-amber-400"
								})] }),
								purchaseError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "p-2.5 rounded-xl bg-red-500/15 border border-red-500/40 text-xs text-red-200",
									children: purchaseError
								}),
								purchaseSuccess && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "p-2.5 rounded-xl bg-emerald-500/15 border border-emerald-500/40 text-xs text-emerald-200",
									children: purchaseSuccess
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid grid-cols-[1fr_1.6fr] gap-2 pt-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										disabled: isSubmittingPurchase,
										onClick: () => setShowCheckoutModal(false),
										className: "min-h-[44px] px-3 rounded-xl bg-white/10 hover:bg-white/15 text-xs font-bold text-white cursor-pointer whitespace-nowrap",
										children: "Close"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "submit",
										disabled: isSubmittingPurchase,
										className: "min-h-[44px] px-3 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-black text-xs font-black cursor-pointer disabled:opacity-60 whitespace-nowrap truncate",
										children: isSubmittingPurchase ? "Submitting..." : `Submit · ${formatPkr(effectivePurchasePkr)}`
									})]
								})
							]
						})
					]
				})
			})
		]
	});
};
export { WalletScreen };
