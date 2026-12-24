import { a as __toESM } from "./rolldown-runtime-DQp2zzRu.js";
import { i as require_react, t as require_jsx_runtime } from "./vendor-react-D5Zd01UL.js";
import { Bt as normalizeWhatsAppNumber, Gt as WITHDRAWAL_METHOD_LABELS, Kt as cancelMyPendingWithdrawal, Vt as openExternalWhatsApp, Wt as KYC_REQUIRED_WITHDRAWAL_MESSAGE, Xt as submitWithdrawalRequest, _ as useApp, an as calculateDiamondsFromPkr, cn as formatPkr, dn as getKycStatusMeta, en as COIN_RATE_PKR, h as RefreshScopeButton, in as calculateDiamondValuePkr, m as PullToRefresh, nn as MIN_WITHDRAWAL_PKR, on as formatGiftNumber, qt as getWithdrawalStatusMeta, rn as calculateCoinPricePkr, zt as buildWhatsAppUrl } from "./index-CVvnlJa1.js";
import { Ut as subscribeToRechargeWhatsAppConfig, t as DEFAULT_RECHARGE_WHATSAPP_NUMBER, xt as submitCoinPurchaseOrderFirestore, zt as subscribeToMyCoinPurchaseOrders } from "./firebase-DlDK1w4m.js";
import { Bt as Lock, Cn as ExternalLink, Fn as Coins, Jn as ChevronRight, K as ShieldCheck, Kn as CircleAlert, Mt as MessageCircle, Rn as Clock, Wn as CircleCheck, Zn as Check, en as History, gr as ArrowUpRight, r as X, rr as Building2, st as Repeat, vr as ArrowLeft, xr as ArrowDownLeft } from "./vendor-icons-B3JCwiKM.js";
// src/screens/WalletScreen.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var SectionLabel = ({ title, rightText }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
	className: "px-4 pt-5 pb-2 flex items-center justify-between gap-2",
	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
		className: "text-[11px] font-semibold uppercase tracking-wider text-zinc-500",
		children: title
	}), rightText && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: "text-[11px] text-zinc-400 tabular-nums",
		children: rightText
	})]
});
var WalletScreen = () => {
	const { coins, diamonds, heldDiamonds, transactions, syncWalletHoldState, exchangeDiamondsToCoins, navigateBack, setCurrentScreen, officialCoinSellerProfiles, currentUser, userKyc, myWithdrawals, walletInitialTab, refreshScope } = useApp();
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
	const [rechargeWaConfig, setRechargeWaConfig] = (0, import_react.useState)({
		whatsAppNumber: DEFAULT_RECHARGE_WHATSAPP_NUMBER,
		label: "Alpha Mate Official Coin Desk",
		note: "Pay to the official account shared on WhatsApp and send your payment screenshot to receive your coins."
	});
	(0, import_react.useEffect)(() => {
		const unsub = subscribeToRechargeWhatsAppConfig(setRechargeWaConfig);
		return () => unsub();
	}, []);
	const parsedWaContact = normalizeWhatsAppNumber(rechargeWaConfig.whatsAppNumber);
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
			tag: "Popular"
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
			tag: "Best Value"
		},
		{
			coins: 1e4,
			pricePkr: calculateCoinPricePkr(1e4),
			bonus: 1e3
		}
	];
	const [selectedPackage, setSelectedPackage] = (0, import_react.useState)(coinPackages[2]);
	const [customCoinsInput, setCustomCoinsInput] = (0, import_react.useState)("");
	const [isSubmittingPurchase, setIsSubmittingPurchase] = (0, import_react.useState)(false);
	const [purchaseError, setPurchaseError] = (0, import_react.useState)(null);
	const [purchaseSuccess, setPurchaseSuccess] = (0, import_react.useState)(null);
	const [myPurchaseOrders, setMyPurchaseOrders] = (0, import_react.useState)([]);
	const [showWhatsAppSheet, setShowWhatsAppSheet] = (0, import_react.useState)(false);
	const [lastCreatedOrder, setLastCreatedOrder] = (0, import_react.useState)(null);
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
	const parsedCustomCoins = Math.floor(Number(customCoinsInput) || 0);
	const effectivePurchaseCoins = parsedCustomCoins >= 10 ? parsedCustomCoins : selectedPackage.coins;
	const effectivePurchaseBonus = parsedCustomCoins >= 10 ? 0 : selectedPackage.bonus;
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
	const isEligibleForWithdraw = diamonds >= 400;
	const safeWithdrawDiamonds = Math.max(0, Math.floor(Number(withdrawDiamondsAmount) || 0));
	const estimatedPkrPayout = calculateDiamondValuePkr(safeWithdrawDiamonds);
	const safeExchangeAmount = Math.max(0, Math.floor(Number(exchangeAmount) || 0));
	const exchangePkrValue = calculateDiamondValuePkr(safeExchangeAmount);
	const hasApprovedCoinSellers = officialCoinSellerProfiles.length > 0;
	const buildOrderWhatsAppMessage = (orderId) => {
		const totalCreditCoins = effectivePurchaseCoins + effectivePurchaseBonus;
		const bonusLine = effectivePurchaseBonus > 0 ? `Bonus Coins: +${effectivePurchaseBonus.toLocaleString()} Coins` : null;
		const orderTime = (/* @__PURE__ */ new Date()).toLocaleString();
		return [
			"Assalam-o-Alaikum! Alpha Mate Coin Purchase Order",
			"--------------------------------",
			`Order ID: #${orderId.slice(-6).toUpperCase()}`,
			`Full Order Ref: ${orderId}`,
			`User Name: ${currentUser.displayName}`,
			`User ID: ${currentUser.uniqueId}`,
			`Coins Package: ${effectivePurchaseCoins.toLocaleString()} Coins`,
			...bonusLine ? [bonusLine] : [],
			`Total Coins to Credit: ${totalCreditCoins.toLocaleString()} Coins`,
			`Rate: Rs. ${COIN_RATE_PKR.toFixed(2)} / Coin`,
			`Total Payable Amount: ${formatPkr(effectivePurchasePkr)}`,
			`Date & Time: ${orderTime}`,
			"--------------------------------",
			"Please share payment account details so I can pay and send the payment slip for coin approval."
		].join("\n");
	};
	const handleOpenBuyNow = () => {
		setPurchaseError(null);
		setPurchaseSuccess(null);
		setLastCreatedOrder(null);
		if (effectivePurchaseCoins < 10) {
			setPurchaseError("Minimum purchase is 10 Coins (Rs. 25).");
			return;
		}
		setShowWhatsAppSheet(true);
	};
	const handleContinueOnWhatsApp = async () => {
		setPurchaseError(null);
		setPurchaseSuccess(null);
		if (!parsedWaContact.isValid || !rechargeWaConfig.whatsAppNumber) {
			setPurchaseError("Official WhatsApp coin desk number has not been set yet by Admin. Please try again shortly.");
			return;
		}
		setIsSubmittingPurchase(true);
		try {
			const order = await submitCoinPurchaseOrderFirestore({
				coins: effectivePurchaseCoins,
				bonusCoins: effectivePurchaseBonus,
				ratePerCoinPkr: COIN_RATE_PKR,
				totalPkr: effectivePurchasePkr,
				paymentMethod: "whatsapp_manual",
				paymentNumber: parsedWaContact.display || rechargeWaConfig.whatsAppNumber,
				accountHolderName: currentUser.displayName || "Alpha Mate User",
				whatsappNumber: parsedWaContact.display || rechargeWaConfig.whatsAppNumber,
				userDisplayName: currentUser.displayName,
				userUniqueId: currentUser.uniqueId
			});
			setMyPurchaseOrders((prev) => [order, ...prev.filter((x) => x.id !== order.id)]);
			setLastCreatedOrder(order);
			const waUrl = buildWhatsAppUrl(rechargeWaConfig.whatsAppNumber, buildOrderWhatsAppMessage(order.id));
			if (waUrl) openExternalWhatsApp(waUrl);
			setPurchaseSuccess(`Order #${order.id.slice(-6).toUpperCase()} created! Send your payment slip on WhatsApp — Admin will approve and credit ${formatGiftNumber(effectivePurchaseCoins + effectivePurchaseBonus)} Coins to your wallet.`);
			showToast(`Order #${order.id.slice(-6).toUpperCase()} opened on WhatsApp!`);
		} catch (err) {
			const msg = err instanceof Error ? err.message : "Could not create coin purchase order.";
			setPurchaseError(msg);
		} finally {
			setIsSubmittingPurchase(false);
		}
	};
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
			setWithdrawSuccess(`Cancelled request — ${res.refundedDiamonds.toLocaleString()} 💎 (${formatPkr(calculateDiamondValuePkr(res.refundedDiamonds))}) returned to your Available balance.`);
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
				message: effectiveHeldDiamonds > 0 ? `Cannot exchange locked withdrawal diamonds. Available for exchange: ${diamonds.toLocaleString()} 💎 (${effectiveHeldDiamonds.toLocaleString()} 💎 on hold).` : `Insufficient diamonds balance. Available: ${diamonds.toLocaleString()} 💎.`,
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
			value: 400
		},
		{
			label: "1,000 💎",
			value: 1e3
		},
		{
			label: "2,000 💎",
			value: 2e3
		},
		{
			label: "4,000 💎",
			value: 4e3
		},
		{
			label: "All",
			value: diamonds
		}
	];
	const exchangePresets = [
		{
			label: "50 💎",
			value: 50
		},
		{
			label: "100 💎",
			value: 100
		},
		{
			label: "500 💎",
			value: 500
		},
		{
			label: "All",
			value: diamonds
		}
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		ref: scrollContainerRef,
		className: "relative w-full h-full min-h-screen pb-28 bg-[#0B0914] text-white overflow-y-auto select-none",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PullToRefresh, {
				scrollContainerRef,
				label: "Refreshing wallet...",
				onRefresh: () => refreshScope("wallet")
			}),
			toastMessage && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "fixed top-14 left-1/2 -translate-x-1/2 z-50 max-w-[92vw] px-4 py-2.5 rounded-xl bg-[#18142B]/95 border border-white/15 text-white text-xs font-semibold shadow-2xl backdrop-blur-md flex items-center gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-4 h-4 text-emerald-400 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "truncate",
					children: toastMessage
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "sticky top-0 z-30 h-14 px-4 flex items-center justify-between border-b border-white/[0.06] bg-[#0B0914]/95 backdrop-blur-xl",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-3 min-w-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: navigateBack,
						className: "w-9 h-9 rounded-full flex items-center justify-center text-zinc-300 hover:text-white active:bg-white/[0.06] transition-colors cursor-pointer shrink-0",
						"aria-label": "Go back",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "w-5 h-5" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "min-w-0",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "text-base font-bold tracking-tight text-white truncate",
							children: "Alpha Wallet"
						})
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2 shrink-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "text-[11px] text-zinc-400 tabular-nums hidden sm:inline",
						children: ["1 Coin = 1 💎 = Rs. ", COIN_RATE_PKR.toFixed(2)]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshScopeButton, {
						scope: "wallet",
						compact: true,
						title: "Refresh wallet balances"
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "w-full max-w-2xl mx-auto",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "grid grid-cols-2 border-b border-white/[0.06]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "px-4 py-4 border-r border-white/[0.06] min-w-0",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-1.5 text-[11px] font-medium text-zinc-400",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Coins, { className: "w-3.5 h-3.5 text-amber-400 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "truncate",
										children: "Gifting Coins"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1.5 text-2xl font-bold text-white tabular-nums tracking-tight truncate",
									children: formatGiftNumber(coins)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "mt-0.5 text-[11px] text-amber-300/90 font-medium tabular-nums truncate",
									children: ["≈ ", formatPkr(coinsPkrValue)]
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "px-4 py-4 min-w-0",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-1.5 text-[11px] font-medium text-zinc-400",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-xs leading-none",
										children: "💎"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "truncate",
										children: "Available Diamonds"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1.5 text-2xl font-bold text-white tabular-nums tracking-tight truncate",
									children: formatGiftNumber(diamonds)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "mt-0.5 text-[11px] text-cyan-300/90 font-medium tabular-nums truncate",
									children: ["≈ ", formatPkr(diamondsPkrValue)]
								}),
								effectiveHeldDiamonds > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "mt-1 text-[10px] text-amber-300 font-medium flex items-center gap-1 tabular-nums",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "w-3 h-3 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "truncate",
										children: [
											effectiveHeldDiamonds.toLocaleString(),
											" 💎 on hold (",
											formatPkr(heldDiamondsPkrValue),
											")"
										]
									})]
								})
							]
						})]
					}),
					hasApprovedCoinSellers && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => setCurrentScreen("agency_management"),
						className: "w-full px-4 py-3 flex items-center justify-between gap-3 border-b border-white/[0.06] active:bg-white/[0.03] transition-colors cursor-pointer text-left",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-3 min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Building2, { className: "w-4 h-4 text-amber-400 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[13px] font-medium text-zinc-100 truncate",
									children: "Official Coin Seller Agencies"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-[11px] text-zinc-500 truncate",
									children: [
										officialCoinSellerProfiles.length,
										" verified agency seller",
										officialCoinSellerProfiles.length === 1 ? "" : "s",
										" available"
									]
								})]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "w-4 h-4 text-zinc-500 shrink-0" })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
						className: "grid grid-cols-4 border-b border-white/[0.06] sticky top-14 z-20 bg-[#0B0914]/95 backdrop-blur-xl",
						children: [
							{
								id: "recharge",
								label: "Top Up"
							},
							{
								id: "withdraw",
								label: "Withdraw"
							},
							{
								id: "exchange",
								label: "Exchange"
							},
							{
								id: "history",
								label: "Records"
							}
						].map((tab) => {
							const active = activeTab === tab.id;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setActiveTab(tab.id),
								className: `relative h-11 text-[13px] font-semibold transition-colors cursor-pointer ${active ? "text-white" : "text-zinc-500 hover:text-zinc-300"}`,
								children: [tab.label, active && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute bottom-0 left-3 right-3 h-0.5 rounded-full bg-amber-400" })]
							}, tab.id);
						})
					}),
					activeTab === "recharge" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionLabel, {
							title: "Coin Packages",
							rightText: `Rs. ${2.5.toFixed(2)} / Coin`
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "px-4 pb-3 border-b border-white/[0.06]",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid grid-cols-2 sm:grid-cols-3 gap-2.5",
								children: coinPackages.map((pkg) => {
									const isSelected = parsedCustomCoins < 10 && selectedPackage.coins === pkg.coins;
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => {
											setSelectedPackage(pkg);
											setCustomCoinsInput("");
											setPurchaseError(null);
										},
										className: `relative rounded-2xl p-3.5 text-left transition-all cursor-pointer active:scale-[0.98] border ${isSelected ? "bg-gradient-to-b from-amber-500/[0.16] to-amber-500/[0.05] border-amber-400 shadow-[0_0_0_1px_rgba(251,191,36,0.35)]" : "bg-[#141124] border-white/[0.08] hover:border-white/[0.18]"}`,
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center justify-between gap-1 min-h-[18px] mb-2",
												children: [pkg.tag ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: `text-[10px] font-bold uppercase tracking-wide ${isSelected ? "text-amber-300" : "text-amber-400/90"}`,
													children: pkg.tag
												}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: `w-4 h-4 rounded-full border flex items-center justify-center shrink-0 transition-colors ${isSelected ? "border-amber-400 bg-amber-400 text-black" : "border-white/20 bg-transparent"}`,
													children: isSelected && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-2.5 h-2.5 stroke-[3]" })
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-1.5",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Coins, { className: "w-4 h-4 text-amber-400 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-[17px] font-extrabold text-white tabular-nums tracking-tight",
													children: pkg.coins.toLocaleString()
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "mt-0.5 text-[11px] font-semibold tabular-nums min-h-[16px]",
												children: pkg.bonus > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "text-emerald-400",
													children: [
														"+",
														pkg.bonus.toLocaleString(),
														" Bonus Coins"
													]
												}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-zinc-500",
													children: "Standard Pack"
												})
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: `mt-3 pt-2 border-t flex items-center justify-between ${isSelected ? "border-amber-400/25" : "border-white/[0.06]"}`,
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-[10px] uppercase tracking-wider text-zinc-500 font-semibold",
													children: "Price"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: `text-[13px] font-bold tabular-nums ${isSelected ? "text-amber-300" : "text-zinc-100"}`,
													children: formatPkr(pkg.pricePkr)
												})]
											})
										]
									}, pkg.coins);
								})
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "px-4 py-3.5 flex items-center justify-between gap-3 border-b border-white/[0.06]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0 flex-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									htmlFor: "custom-coins-input",
									className: "block text-[13px] font-medium text-zinc-200",
									children: "Custom Amount"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[11px] text-zinc-500",
									children: "Minimum 10 Coins (Rs. 25)"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2.5 shrink-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									id: "custom-coins-input",
									type: "number",
									min: 10,
									inputMode: "numeric",
									value: customCoinsInput,
									onChange: (e) => {
										setCustomCoinsInput(e.target.value);
										setPurchaseError(null);
									},
									placeholder: "e.g. 750",
									className: "w-28 h-9 px-3 rounded-lg bg-white/[0.05] border border-white/[0.1] text-right text-sm font-semibold text-white placeholder:text-zinc-600 focus:outline-none focus:border-amber-400/60 tabular-nums"
								}), parsedCustomCoins >= 10 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs font-bold text-amber-300 tabular-nums whitespace-nowrap",
									children: formatPkr(calculateCoinPricePkr(parsedCustomCoins))
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionLabel, { title: "Payment Methods" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "border-t border-white/[0.06]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "px-4 py-3.5 flex items-center justify-between gap-3 border-b border-white/[0.06] bg-emerald-500/[0.05]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-3 min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "w-5 h-5 text-emerald-400 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[14px] font-semibold text-white truncate",
											children: rechargeWaConfig.label || "WhatsApp Official Recharge"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[11px] text-zinc-400 truncate",
											children: parsedWaContact.isValid ? `${parsedWaContact.display} · Pay & send slip on WhatsApp` : "Manual coin recharge via Official WhatsApp Desk"
										})]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[11px] font-semibold text-emerald-400 shrink-0",
									children: "Active"
								})]
							}), [
								{
									id: "easypaisa",
									name: "EasyPaisa",
									subtitle: "Automated online checkout"
								},
								{
									id: "jazzcash",
									name: "JazzCash",
									subtitle: "Automated online checkout"
								},
								{
									id: "bank",
									name: "Bank Transfer",
									subtitle: "Automated online checkout"
								}
							].map((method) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								disabled: true,
								"aria-disabled": "true",
								className: "w-full px-4 py-3 flex items-center justify-between gap-3 border-b border-white/[0.06] opacity-45 cursor-not-allowed text-left",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-3 min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "w-4 h-4 text-zinc-500 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[13px] font-medium text-zinc-300 truncate",
											children: method.name
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[11px] text-zinc-500 truncate",
											children: method.subtitle
										})]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[11px] font-medium text-zinc-500 shrink-0",
									children: "Unavailable"
								})]
							}, method.id))]
						}),
						purchaseError && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "px-4 py-3 border-b border-white/[0.06] bg-rose-500/10 flex items-start gap-2 text-xs text-rose-300",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, { className: "w-4 h-4 shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: purchaseError })]
						}),
						purchaseSuccess && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "px-4 py-3 border-b border-white/[0.06] bg-emerald-500/10 flex items-start gap-2 text-xs text-emerald-300",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-4 h-4 shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: purchaseSuccess })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "px-4 py-4 border-b border-white/[0.06]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between text-xs text-zinc-400 mb-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
									"Selected:",
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
										className: "text-white tabular-nums",
										children: [
											effectivePurchaseCoins.toLocaleString(),
											" Coins",
											effectivePurchaseBonus > 0 ? ` + ${effectivePurchaseBonus.toLocaleString()} bonus` : ""
										]
									})
								] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-white font-bold tabular-nums",
									children: formatPkr(effectivePurchasePkr)
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: handleOpenBuyNow,
								className: "w-full h-12 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm flex items-center justify-center gap-2 active:scale-[0.99] transition cursor-pointer",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Buy Now · ", formatPkr(effectivePurchasePkr)] })]
							})]
						}),
						myPurchaseOrders.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionLabel, {
							title: "My Coin Orders",
							rightText: `${myPurchaseOrders.length} total`
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "border-t border-white/[0.06]",
							children: myPurchaseOrders.slice(0, 12).map((order) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "px-4 py-3.5 flex items-center justify-between gap-3 border-b border-white/[0.06]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-[13px] font-semibold text-white tabular-nums truncate",
											children: [
												Number(order.coins || 0).toLocaleString(),
												" Coins",
												Number(order.bonusCoins || 0) > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "text-emerald-400 font-medium",
													children: [
														" ",
														"+",
														Number(order.bonusCoins).toLocaleString()
													]
												})
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-[11px] text-zinc-500 tabular-nums mt-0.5 truncate",
											children: [
												"#",
												order.id.slice(-6).toUpperCase(),
												" · ",
												formatPkr(Number(order.totalPkr || 0)),
												" ·",
												" ",
												order.createdAt ? new Date(order.createdAt).toLocaleDateString() : ""
											]
										}),
										order.status === "rejected" && order.rejectedReason && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[11px] text-rose-400 mt-0.5 truncate",
											children: order.rejectedReason
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: `text-[11px] font-semibold shrink-0 capitalize ${order.status === "approved" ? "text-emerald-400" : order.status === "rejected" ? "text-rose-400" : "text-amber-400"}`,
									children: order.status === "pending" ? "Pending Approval" : order.status
								})]
							}, order.id))
						})] })
					] }),
					activeTab === "withdraw" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setCurrentScreen("kyc_verification"),
							className: "w-full px-4 py-3.5 flex items-center justify-between gap-3 border-b border-white/[0.06] active:bg-white/[0.03] transition-colors cursor-pointer text-left",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-3 min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: `w-5 h-5 shrink-0 ${isKycApproved ? "text-emerald-400" : "text-amber-400"}` }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-[13px] font-semibold text-white",
										children: ["KYC Verification · ", kycStatusMeta.label]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] text-zinc-400 truncate",
										children: isKycApproved ? "Verified account — withdrawals enabled." : "Complete KYC verification to unlock PKR payouts."
									})]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "w-4 h-4 text-zinc-500 shrink-0" })]
						}),
						activePendingWithdrawals.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionLabel, {
							title: "Locked On Hold",
							rightText: `${effectiveHeldDiamonds.toLocaleString()} 💎 (${formatPkr(heldDiamondsPkrValue)})`
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "border-t border-white/[0.06]",
							children: activePendingWithdrawals.map((req) => {
								const meta = getWithdrawalStatusMeta(req.status);
								const isCancelling = cancellingWithdrawId === req.id;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "px-4 py-3.5 flex items-center justify-between gap-3 border-b border-white/[0.06]",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-[13px] font-semibold text-white tabular-nums",
											children: [
												Number(req.amountDiamonds || 0).toLocaleString(),
												" 💎 ·",
												" ",
												formatPkr(Number(req.amountPkr || 0))
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-[11px] text-zinc-500 mt-0.5 truncate",
											children: [
												WITHDRAWAL_METHOD_LABELS[req.paymentMethod] || req.paymentMethod,
												" ·",
												" ",
												meta.label
											]
										})]
									}), req.status === "pending" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										disabled: isCancelling,
										onClick: () => handleCancelPendingFromWallet(req.id),
										className: "h-8 px-3 rounded-lg bg-white/[0.07] hover:bg-white/[0.12] text-xs font-semibold text-amber-300 disabled:opacity-50 shrink-0 cursor-pointer",
										children: isCancelling ? "Releasing..." : "Cancel & Release"
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[11px] font-semibold text-amber-400 shrink-0",
										children: meta.label
									})]
								}, req.id);
							})
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
							onSubmit: handleSubmitWithdrawal,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionLabel, {
									title: "Withdraw Diamonds to PKR",
									rightText: `Min ${400 .toLocaleString()} 💎 = ${formatPkr(1e3)}`
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "border-t border-white/[0.06]",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "px-4 py-4 border-b border-white/[0.06] space-y-3",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "grid grid-cols-2 gap-3",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
													className: "block text-[11px] text-zinc-400 mb-1",
													children: "Diamonds (💎)"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "number",
													min: 0,
													inputMode: "numeric",
													value: withdrawDiamondsAmount || "",
													onChange: (e) => {
														setWithdrawDiamondsAmount(Math.max(0, Math.floor(Number(e.target.value) || 0)));
														setWithdrawError(null);
													},
													className: "w-full h-11 px-3 rounded-xl bg-white/[0.05] border border-white/[0.1] text-sm font-bold text-white tabular-nums focus:outline-none focus:border-cyan-400/60"
												})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
													className: "block text-[11px] text-zinc-400 mb-1",
													children: "Payout (PKR)"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "number",
													min: 0,
													inputMode: "decimal",
													value: estimatedPkrPayout || "",
													onChange: (e) => {
														const pkr = Math.max(0, Number(e.target.value) || 0);
														setWithdrawDiamondsAmount(calculateDiamondsFromPkr(pkr));
														setWithdrawError(null);
													},
													className: "w-full h-11 px-3 rounded-xl bg-white/[0.05] border border-white/[0.1] text-sm font-bold text-emerald-300 tabular-nums focus:outline-none focus:border-emerald-400/60"
												})] })]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "flex items-center gap-1.5 overflow-x-auto no-scrollbar",
												children: withdrawPresets.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													onClick: () => {
														setWithdrawDiamondsAmount(p.value);
														setWithdrawError(null);
													},
													className: `h-8 px-3 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition cursor-pointer ${safeWithdrawDiamonds === p.value && p.value > 0 ? "bg-cyan-500 text-slate-950" : "bg-white/[0.06] text-zinc-300"}`,
													children: p.label
												}, p.label))
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "px-4 py-3.5 border-b border-white/[0.06] space-y-2.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "block text-[11px] font-medium text-zinc-400",
												children: "Payout Channel"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "grid grid-cols-3 gap-2",
												children: [
													"JazzCash",
													"EasyPaisa",
													"Bank"
												].map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													onClick: () => setWithdrawMethod(m),
													className: `h-10 rounded-xl text-xs font-semibold transition cursor-pointer ${withdrawMethod === m ? "bg-white text-black" : "bg-white/[0.05] text-zinc-300 border border-white/[0.08]"}`,
													children: m
												}, m))
											})]
										}),
										withdrawMethod === "Bank" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "px-4 py-3.5 border-b border-white/[0.06] space-y-2.5",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
													className: "block text-[11px] text-zinc-400 mb-1",
													children: "Bank Name"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
													value: bankName,
													onChange: (e) => setBankName(e.target.value),
													className: "w-full h-11 px-3 rounded-xl bg-[#151226] border border-white/[0.1] text-sm text-white focus:outline-none focus:border-cyan-400/60",
													children: PAKISTANI_BANKS.map((bank) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
														value: bank,
														children: bank
													}, bank))
												})] }),
												bankName === "Other / Custom Bank" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "text",
													value: customBankName,
													onChange: (e) => setCustomBankName(e.target.value),
													placeholder: "Enter bank name",
													className: "w-full h-11 px-3 rounded-xl bg-white/[0.05] border border-white/[0.1] text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-cyan-400/60"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "text",
													value: branchCity,
													onChange: (e) => setBranchCity(e.target.value),
													placeholder: "Branch / City (optional)",
													className: "w-full h-11 px-3 rounded-xl bg-white/[0.05] border border-white/[0.1] text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-cyan-400/60"
												})
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "px-4 py-3.5 border-b border-white/[0.06] space-y-2.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
												className: "block text-[11px] text-zinc-400 mb-1",
												children: "Account Holder Name"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "text",
												value: accountTitle,
												onChange: (e) => setAccountTitle(e.target.value),
												placeholder: "Full name as on account",
												className: "w-full h-11 px-3 rounded-xl bg-white/[0.05] border border-white/[0.1] text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-cyan-400/60"
											})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
												className: "block text-[11px] text-zinc-400 mb-1",
												children: withdrawMethod === "Bank" ? "Bank Account Number / IBAN" : `${withdrawMethod} Mobile Number`
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "text",
												value: accountNumber,
												onChange: (e) => setAccountNumber(e.target.value),
												placeholder: withdrawMethod === "Bank" ? "PK00XXXX0000000000000000" : "03001234567",
												className: "w-full h-11 px-3 rounded-xl bg-white/[0.05] border border-white/[0.1] text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-cyan-400/60"
											})] })]
										})
									]
								}),
								withdrawError && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "px-4 py-3 border-b border-white/[0.06] bg-rose-500/10 flex items-start gap-2 text-xs text-rose-300",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, { className: "w-4 h-4 shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: withdrawError })]
								}),
								withdrawSuccess && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "px-4 py-3 border-b border-white/[0.06] bg-emerald-500/10 flex items-start gap-2 text-xs text-emerald-300",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-4 h-4 shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: withdrawSuccess })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "px-4 py-4 border-b border-white/[0.06]",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "submit",
										disabled: isProcessingWithdraw || !isKycApproved || !isEligibleForWithdraw,
										className: "w-full h-12 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-sm disabled:opacity-40 transition cursor-pointer",
										children: isProcessingWithdraw ? "Submitting Withdrawal..." : `Withdraw ${formatPkr(estimatedPkrPayout)}`
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "mt-2 text-[11px] text-zinc-500 text-center",
										children: [
											"1 💎 = Rs. ",
											2.5.toFixed(2),
											" PKR · Requested diamonds lock on hold until paid or rejected."
										]
									})]
								})
							]
						}),
						myWithdrawals.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionLabel, {
							title: "Withdrawal History",
							rightText: `${myWithdrawals.length} requests`
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "border-t border-white/[0.06]",
							children: myWithdrawals.slice(0, 10).map((w) => {
								const meta = getWithdrawalStatusMeta(w.status);
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "px-4 py-3.5 flex items-center justify-between gap-3 border-b border-white/[0.06]",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-[13px] font-semibold text-white tabular-nums",
											children: [
												formatPkr(Number(w.amountPkr || 0)),
												" ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "text-zinc-400 font-normal",
													children: [
														"(",
														Number(w.amountDiamonds || 0).toLocaleString(),
														" 💎)"
													]
												})
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-[11px] text-zinc-500 mt-0.5 truncate",
											children: [
												WITHDRAWAL_METHOD_LABELS[w.paymentMethod] || w.paymentMethod,
												" ·",
												" ",
												w.createdAt ? new Date(w.createdAt).toLocaleDateString() : ""
											]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: `text-[11px] font-semibold shrink-0 ${w.status === "paid" ? "text-emerald-400" : w.status === "rejected" || w.status === "cancelled" ? "text-rose-400" : "text-amber-400"}`,
										children: meta.label
									})]
								}, w.id);
							})
						})] })
					] }),
					activeTab === "exchange" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionLabel, {
							title: "Convert Diamonds to Coins",
							rightText: "1 💎 = 1 Coin"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "border-t border-white/[0.06]",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "px-4 py-3.5 flex items-center justify-between border-b border-white/[0.06]",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[13px] text-zinc-400",
										children: "Available for Exchange"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-[14px] font-bold text-white tabular-nums",
										children: [
											diamonds.toLocaleString(),
											" 💎 (",
											formatPkr(diamondsPkrValue),
											")"
										]
									})]
								}),
								effectiveHeldDiamonds > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "px-4 py-3 flex items-center justify-between border-b border-white/[0.06] bg-amber-500/[0.05]",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-[12px] text-amber-300 flex items-center gap-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "w-3.5 h-3.5 shrink-0" }), "Held for Pending Withdrawal (Locked)"]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-[12px] font-semibold text-amber-300 tabular-nums",
										children: [effectiveHeldDiamonds.toLocaleString(), " 💎"]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "px-4 py-4 border-b border-white/[0.06] space-y-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: "block text-[11px] text-zinc-400 mb-1",
										children: [
											"Diamonds to Convert (Min ",
											10,
											" 💎)"
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "number",
										min: 0,
										inputMode: "numeric",
										value: exchangeAmount || "",
										onChange: (e) => {
											setExchangeAmount(Math.max(0, Math.floor(Number(e.target.value) || 0)));
											setExchangeFeedback(null);
										},
										className: "w-full h-11 px-3 rounded-xl bg-white/[0.05] border border-white/[0.1] text-sm font-bold text-white tabular-nums focus:outline-none focus:border-amber-400/60"
									})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "flex items-center gap-1.5 overflow-x-auto no-scrollbar",
										children: exchangePresets.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => {
												setExchangeAmount(p.value);
												setExchangeFeedback(null);
											},
											className: `h-8 px-3 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition cursor-pointer ${safeExchangeAmount === p.value && p.value > 0 ? "bg-amber-400 text-black" : "bg-white/[0.06] text-zinc-300"}`,
											children: p.label
										}, p.label))
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "px-4 py-3.5 flex items-center justify-between border-b border-white/[0.06]",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[13px] text-zinc-400",
										children: "You Will Receive"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-[15px] font-bold text-amber-400 tabular-nums",
										children: [
											safeExchangeAmount.toLocaleString(),
											" Coins · ",
											formatPkr(exchangePkrValue)
										]
									})]
								})
							]
						}),
						exchangeFeedback && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: `px-4 py-3 border-b border-white/[0.06] flex items-start gap-2 text-xs ${exchangeFeedback.isError ? "bg-rose-500/10 text-rose-300" : "bg-emerald-500/10 text-emerald-300"}`,
							children: [exchangeFeedback.isError ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, { className: "w-4 h-4 shrink-0 mt-0.5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-4 h-4 shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: exchangeFeedback.message })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "px-4 py-4 border-b border-white/[0.06]",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								disabled: isProcessingExchange || safeExchangeAmount < 10 || diamonds < safeExchangeAmount,
								onClick: handleExecuteExchange,
								className: "w-full h-12 rounded-xl bg-amber-400 hover:bg-amber-300 text-black font-bold text-sm flex items-center justify-center gap-2 disabled:opacity-40 transition cursor-pointer",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Repeat, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isProcessingExchange ? "Converting..." : `Convert ${safeExchangeAmount.toLocaleString()} 💎 → ${safeExchangeAmount.toLocaleString()} Coins` })]
							})
						})
					] }),
					activeTab === "history" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "px-4 py-3 flex items-center gap-1.5 overflow-x-auto no-scrollbar border-b border-white/[0.06]",
						children: [
							{
								id: "all",
								label: "All"
							},
							{
								id: "recharge",
								label: "Top Up"
							},
							{
								id: "withdrawal",
								label: "Withdrawals"
							},
							{
								id: "gift_received",
								label: "Gifts"
							},
							{
								id: "reward",
								label: "Rewards"
							}
						].map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setHistoryFilter(f.id),
							className: `h-8 px-3 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition cursor-pointer ${historyFilter === f.id ? "bg-white text-black" : "bg-white/[0.06] text-zinc-400"}`,
							children: f.label
						}, f.id))
					}), filteredTransactions.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "px-4 py-14 text-center",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(History, { className: "w-7 h-7 text-zinc-600 mx-auto mb-2" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm font-medium text-zinc-400",
								children: "No wallet records yet"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-zinc-600 mt-1",
								children: "Your coin top-ups, gifts, exchanges, and payouts appear here."
							})
						]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: filteredTransactions.map((tx) => {
						const isCredit = tx.amount > 0;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "px-4 py-3.5 flex items-center justify-between gap-3 border-b border-white/[0.06]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-3 min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: `w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${isCredit ? "bg-emerald-500/15 text-emerald-400" : "bg-rose-500/15 text-rose-400"}`,
									children: isCredit ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowDownLeft, { className: "w-4 h-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { className: "w-4 h-4" })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[13px] font-medium text-zinc-100 truncate",
										children: tx.title
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-[11px] text-zinc-500 mt-0.5 flex items-center gap-1.5",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "w-3 h-3 shrink-0" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: tx.date }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "·" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "capitalize",
												children: tx.status
											})
										]
									})]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: `text-[13px] font-bold tabular-nums shrink-0 ${isCredit ? "text-emerald-400" : "text-zinc-200"}`,
								children: [
									isCredit ? "+" : "",
									tx.amount.toLocaleString(),
									" ",
									tx.currency === "diamonds" ? "💎" : "Coins"
								]
							})]
						}, tx.id);
					}) })] })
				]
			}),
			showWhatsAppSheet && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-end sm:items-center justify-center",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "w-full max-w-md bg-[#120E20] border-t sm:border border-white/10 sm:rounded-2xl rounded-t-2xl overflow-hidden",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "px-4 py-3.5 border-b border-white/[0.08] flex items-center justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "w-5 h-5 text-emerald-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "text-sm font-bold text-white",
									children: "WhatsApp Coin Purchase"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setShowWhatsAppSheet(false),
								className: "w-8 h-8 rounded-full flex items-center justify-center text-zinc-400 hover:text-white cursor-pointer",
								"aria-label": "Close",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "divide-y divide-white/[0.06] text-xs",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "px-4 py-3 flex items-center justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-zinc-400",
										children: "Package"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "font-bold text-white tabular-nums",
										children: [
											effectivePurchaseCoins.toLocaleString(),
											" Coins",
											effectivePurchaseBonus > 0 ? ` + ${effectivePurchaseBonus.toLocaleString()} bonus` : ""
										]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "px-4 py-3 flex items-center justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-zinc-400",
										children: "Total Payable"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-bold text-emerald-400 tabular-nums text-sm",
										children: formatPkr(effectivePurchasePkr)
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "px-4 py-3 flex items-center justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-zinc-400",
										children: "Your User ID"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-semibold text-amber-300 tabular-nums",
										children: currentUser.uniqueId
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "px-4 py-3 flex items-center justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-zinc-400",
										children: "Official WhatsApp"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-semibold text-white tabular-nums",
										children: parsedWaContact.isValid ? parsedWaContact.display : "Not configured yet"
									})]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "px-4 py-3.5 border-t border-white/[0.06] bg-white/[0.02] space-y-1.5 text-[11px] text-zinc-300",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-semibold text-white",
									children: "How to complete your top-up:"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "1. Tap Continue on WhatsApp — your order & User ID will be pre-filled." }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: ["2. ", rechargeWaConfig.note] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "3. Once Admin approves your payment slip, coins are credited instantly." })
							]
						}),
						purchaseError && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "px-4 py-2.5 bg-rose-500/10 border-t border-rose-500/20 text-xs text-rose-300 flex items-start gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, { className: "w-4 h-4 shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: purchaseError })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "p-4 border-t border-white/[0.08] space-y-2",
							children: lastCreatedOrder ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => {
									const url = buildWhatsAppUrl(rechargeWaConfig.whatsAppNumber, buildOrderWhatsAppMessage(lastCreatedOrder.id));
									if (url) openExternalWhatsApp(url);
								},
								className: "w-full h-11 rounded-xl bg-emerald-500 text-slate-950 font-bold text-sm flex items-center justify-center gap-2 cursor-pointer",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
									"Open WhatsApp Again (#",
									lastCreatedOrder.id.slice(-6).toUpperCase(),
									")"
								] })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setShowWhatsAppSheet(false),
								className: "w-full h-10 rounded-xl bg-white/[0.06] text-zinc-200 text-xs font-semibold cursor-pointer",
								children: "Done"
							})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								disabled: isSubmittingPurchase || !parsedWaContact.isValid,
								onClick: handleContinueOnWhatsApp,
								className: "w-full h-12 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm flex items-center justify-center gap-2 disabled:opacity-45 transition cursor-pointer",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isSubmittingPurchase ? "Creating Order..." : parsedWaContact.isValid ? "Continue on WhatsApp" : "WhatsApp Number Pending Setup" })]
							})
						})
					]
				})
			})
		]
	});
};
export { WalletScreen };
