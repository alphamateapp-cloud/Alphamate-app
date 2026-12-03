import { a as __toESM } from "./rolldown-runtime-DQp2zzRu.js";
import { $ as Repeat, $n as ArrowDownLeft, Dn as CircleAlert, It as Info, Ot as Lock, Rn as Building2, Tn as CircleCheck, V as ShieldCheck, Yn as ArrowUpRight, Zn as ArrowLeft, gn as Coins, j as Sparkles, kn as ChevronRight, pn as CreditCard, s as Wallet, sn as DollarSign, t as Zap, tr as require_react, yn as Clock, zt as History } from "./vendor-icons-BeYzoRZh.js";
import { n as useApp } from "./AppContext-bGktn-Xc.js";
import { I as PullToRefresh, L as RefreshScopeButton, a as COIN_RATE_PKR, c as formatPkr, o as calculateCoinPricePkr, s as formatGiftNumber } from "./index-TAMW9-FZ.js";
import { Et as submitCoinPurchaseOrderFirestore, Ht as subscribeToMyCoinPurchaseOrders } from "./leaderboardService-DTGG2FZ3.js";
import { r as require_jsx_runtime } from "./vendor-motion-CE_GN-yv.js";
// src/screens/WalletScreen.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var WalletScreen = () => {
	const { coins, diamonds, heldDiamonds, transactions, withdrawDiamonds, exchangeDiamondsToCoins, navigateBack, setCurrentScreen, officialCoinSellerProfiles, currentUser, giftTransactions, simulateDemoHostGift, refreshScope } = useApp();
	const scrollContainerRef = (0, import_react.useRef)(null);
	const [activeTab, setActiveTab] = (0, import_react.useState)("recharge");
	const [historyFilter, setHistoryFilter] = (0, import_react.useState)("all");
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
	const USD_TO_PKR_RATE = 280;
	const [withdrawAmountUSD, setWithdrawAmountUSD] = (0, import_react.useState)(10);
	const [withdrawMethod, setWithdrawMethod] = (0, import_react.useState)("JazzCash");
	const [accountTitle, setAccountTitle] = (0, import_react.useState)("");
	const [accountNumber, setAccountNumber] = (0, import_react.useState)("");
	const [bankName, setBankName] = (0, import_react.useState)("Meezan Bank Limited");
	const [customBankName, setCustomBankName] = (0, import_react.useState)("");
	const [branchCity, setBranchCity] = (0, import_react.useState)("");
	const [isProcessingWithdraw, setIsProcessingWithdraw] = (0, import_react.useState)(false);
	const [withdrawError, setWithdrawError] = (0, import_react.useState)(null);
	const [withdrawSuccess, setWithdrawSuccess] = (0, import_react.useState)(null);
	const [exchangeAmount, setExchangeAmount] = (0, import_react.useState)(1e4);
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
	const diamondsUSDValue = (diamonds / 1e4).toFixed(2);
	((heldDiamonds || 0) / 1e4).toFixed(2);
	diamonds + (heldDiamonds || 0);
	const isEligibleForWithdraw = diamonds >= 1e5;
	const diamondsNeededForChosenUSD = Math.round(withdrawAmountUSD * 1e4);
	const estimatedPKRPayout = Math.round(withdrawAmountUSD * USD_TO_PKR_RATE);
	const pendingWithdrawals = transactions.filter((tx) => tx.type === "withdrawal" && tx.status === "pending");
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
			showToast(`Coin purchase order submitted (${formatPkr(effectivePurchasePkr)})!`);
		} catch (err) {
			const msg = err instanceof Error ? err.message : "Could not submit coin purchase order.";
			setPurchaseError(msg);
		} finally {
			setIsSubmittingPurchase(false);
		}
	};
	const approvedCoinSellerStock = officialCoinSellerProfiles.reduce((sum, a) => sum + (a.agencyBalance || 0), 0);
	const hasApprovedCoinSellers = officialCoinSellerProfiles.length > 0;
	const handleSubmitWithdrawal = (e) => {
		e.preventDefault();
		setWithdrawError(null);
		setWithdrawSuccess(null);
		if (withdrawAmountUSD < 10) {
			setWithdrawError("Minimum withdrawal amount is $10.00 USD (100,000 Diamonds).");
			return;
		}
		if (diamonds < diamondsNeededForChosenUSD) {
			setWithdrawError(`Insufficient diamonds! You need ${diamondsNeededForChosenUSD.toLocaleString()} Diamonds for a $${withdrawAmountUSD.toFixed(2)} USD withdrawal.`);
			return;
		}
		if (!accountTitle.trim()) {
			setWithdrawError("Please enter your Account Title / Beneficiary Name.");
			return;
		}
		if (!accountNumber.trim()) {
			setWithdrawError("Please enter your Account Number / IBAN / Wallet Address.");
			return;
		}
		const finalBank = withdrawMethod === "Bank" ? bankName === "Other / Custom Bank" ? customBankName.trim() || "Custom Bank" : bankName : void 0;
		setIsProcessingWithdraw(true);
		setTimeout(() => {
			const res = withdrawDiamonds(withdrawAmountUSD, withdrawMethod, {
				title: accountTitle.trim(),
				number: accountNumber.trim(),
				bankName: finalBank ? `${finalBank}${branchCity ? ` (${branchCity.trim()})` : ""}` : void 0
			});
			setIsProcessingWithdraw(false);
			if (res.success) {
				setWithdrawSuccess(res.message);
				setAccountTitle("");
				setAccountNumber("");
				setCustomBankName("");
				setBranchCity("");
				showToast(`Withdrawal of $${withdrawAmountUSD.toFixed(2)} (PKR ${estimatedPKRPayout.toLocaleString()}) submitted! Status: Pending.`);
			} else setWithdrawError(res.message);
		}, 600);
	};
	const handleExecuteExchange = () => {
		setExchangeFeedback(null);
		if (exchangeAmount <= 0) {
			setExchangeFeedback({
				message: "Please enter a valid amount of diamonds",
				isError: true
			});
			return;
		}
		if (diamonds < exchangeAmount) {
			setExchangeFeedback({
				message: "Insufficient diamonds balance for this exchange",
				isError: true
			});
			return;
		}
		setIsProcessingExchange(true);
		setTimeout(() => {
			const res = exchangeDiamondsToCoins(exchangeAmount);
			setIsProcessingExchange(false);
			if (res.success) {
				setExchangeFeedback({
					message: res.message,
					isError: false
				});
				showToast(`Successfully converted ${exchangeAmount.toLocaleString()} Diamonds to Coins!`);
			} else setExchangeFeedback({
				message: res.message,
				isError: true
			});
		}, 400);
	};
	const filteredTransactions = transactions.filter((tx) => {
		if (historyFilter === "all") return true;
		if (historyFilter === "recharge") return tx.type === "recharge";
		if (historyFilter === "withdrawal") return tx.type === "withdrawal";
		if (historyFilter === "reward") return tx.type === "reward";
		if (historyFilter === "gift_received") return tx.type === "gift_received";
		return true;
	});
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
				className: "fixed top-14 left-1/2 -translate-x-1/2 z-50 px-4 py-2 rounded-2xl bg-[#1E0F36]/95 border border-[#A855F7]/40 text-white text-xs font-bold shadow-2xl backdrop-blur-md flex items-center gap-2 animate-bounce",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-4 h-4 text-emerald-400 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: toastMessage })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "sticky top-0 z-30 w-full bg-[#0E061B]/90 backdrop-blur-xl border-b border-[#A855F7]/20 px-4 py-3 flex items-center justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: navigateBack,
						className: "w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-zinc-300 hover:text-white transition-colors cursor-pointer shrink-0",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "w-4 h-4" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "text-sm sm:text-base font-black text-white",
						children: "Alpha Wallet"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-[10px] text-zinc-400",
						children: "Coins & Diamonds Treasury"
					})] })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-1.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshScopeButton, {
						scope: "wallet",
						compact: true,
						title: "Refresh wallet balances"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-[10px] text-emerald-300 font-bold",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "256-Bit SSL" })]
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "p-4 space-y-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative rounded-3xl p-5 overflow-hidden bg-gradient-to-b from-[#230D42] via-[#16082C] to-[#0D041A] border border-[#A855F7]/40 shadow-2xl shadow-[#7928CA]/20",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute -top-12 -right-12 w-36 h-36 rounded-full bg-[#EC4899]/20 blur-3xl pointer-events-none" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute -bottom-12 -left-12 w-36 h-36 rounded-full bg-[#7928CA]/30 blur-3xl pointer-events-none" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "relative z-10 flex items-center justify-between mb-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-[11px] font-black uppercase tracking-wider text-purple-300 flex items-center gap-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wallet, { className: "w-3.5 h-3.5 text-amber-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Available Treasury Balances" })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "px-2 py-0.5 rounded-full bg-amber-400/20 text-amber-300 text-[9px] font-black border border-amber-400/30 font-mono",
									children: "10,000 💎 = $1.00 USD"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "relative z-10 grid grid-cols-2 gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-3.5 rounded-2xl bg-black/40 border border-amber-400/30 backdrop-blur-md flex flex-col justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between mb-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-1.5",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "w-6 h-6 rounded-full bg-amber-400 flex items-center justify-center text-black shadow",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Coins, { className: "w-3.5 h-3.5 fill-current text-black" })
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-[10.5px] font-black uppercase text-amber-300",
													children: "Coins"
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[9px] px-1.5 py-0.2 rounded bg-amber-400/20 text-amber-200 font-bold",
												children: "Spending"
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-xl sm:text-2xl font-black font-mono text-white tracking-tight mt-1 truncate",
											children: formatGiftNumber(coins)
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-[9.5px] text-zinc-400 mt-0.5 leading-tight",
											children: [
												"Rate: Rs. ",
												COIN_RATE_PKR.toFixed(2),
												" / Coin"
											]
										})
									] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => setActiveTab("recharge"),
										className: "mt-3 w-full py-2 rounded-xl bg-gradient-to-r from-amber-400 to-amber-600 text-black font-black text-[10.5px] uppercase tracking-wider shadow cursor-pointer hover:brightness-110 active:scale-95 transition-all text-center flex items-center justify-center gap-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Zap, { className: "w-3 h-3 fill-current" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Buy Coins ⚡" })]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-3.5 rounded-2xl bg-black/40 border border-[#EC4899]/30 backdrop-blur-md flex flex-col justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between mb-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-1.5",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "w-6 h-6 rounded-full bg-gradient-to-r from-[#7928CA] to-[#EC4899] flex items-center justify-center text-white shadow",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-xs",
														children: "💎"
													})
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-[10.5px] font-black uppercase text-pink-300",
													children: "Earnings"
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[9px] px-1.5 py-0.2 rounded bg-pink-500/20 text-pink-200 font-bold",
												children: "Gifts"
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-xl sm:text-2xl font-black font-mono text-[#EC4899] tracking-tight mt-1 truncate",
											children: formatGiftNumber(diamonds)
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "flex items-center gap-1 text-[10px] font-mono text-emerald-400 font-bold mt-0.5",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
												"≈ $",
												diamondsUSDValue,
												" USD"
											] })
										}),
										(heldDiamonds || 0) > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "mt-1 flex items-center gap-1 text-[9px] font-mono text-amber-300 font-bold bg-amber-400/10 px-1.5 py-0.5 rounded border border-amber-400/20",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "w-2.5 h-2.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [formatGiftNumber(heldDiamonds), " 💎 Held"] })]
										})
									] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "mt-3 grid grid-cols-2 gap-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => setActiveTab("exchange"),
											className: "py-2 px-1.5 rounded-xl bg-gradient-to-r from-[#7928CA] to-[#EC4899] text-white font-black text-[10px] uppercase tracking-wide shadow cursor-pointer hover:brightness-110 active:scale-95 transition-all flex items-center justify-center gap-1",
											title: "Exchange Earnings Diamonds to Coins",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Repeat, { className: "w-3 h-3 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Exchange" })]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => setActiveTab("withdraw"),
											className: "py-2 px-1.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-black text-[10px] uppercase tracking-wide shadow cursor-pointer hover:brightness-110 active:scale-95 transition-all flex items-center justify-center gap-1",
											title: "Withdraw Earnings",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowDownLeft, { className: "w-3 h-3 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Withdraw" })]
										})]
									})]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setActiveTab("exchange"),
								className: "relative z-10 mt-3 w-full p-3 rounded-2xl bg-gradient-to-r from-[#7928CA]/35 via-[#A855F7]/25 to-[#EC4899]/35 border border-[#EC4899]/45 hover:border-amber-300/70 flex items-center justify-between gap-3 cursor-pointer active:scale-[0.99] transition-all",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2.5 min-w-0 text-left",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "w-9 h-9 rounded-xl bg-gradient-to-tr from-amber-400 to-pink-500 text-black flex items-center justify-center shrink-0 shadow",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Repeat, { className: "w-4 h-4 stroke-[2.5]" })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-xs font-black text-white",
											children: "Coin Exchange (1 💎 = 1 Coin)"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-[10px] text-purple-200 truncate",
											children: [
												"Convert your ",
												formatGiftNumber(diamonds),
												" Earnings Diamonds into Gifting Coins instantly"
											]
										})]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "px-2.5 py-1 rounded-xl bg-amber-400 text-black text-[10px] font-black uppercase shrink-0",
									children: "Exchange"
								})]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						onClick: () => setCurrentScreen("agency_management"),
						className: "p-3 rounded-2xl bg-gradient-to-r from-[#2B1405] via-[#1B0A2E] to-[#120524] border border-amber-400/40 hover:border-amber-400 transition-all flex items-center justify-between gap-3 shadow-md cursor-pointer group active:scale-[0.99]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2.5 min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "w-9 h-9 rounded-xl bg-amber-400/20 text-amber-300 flex items-center justify-center shrink-0 border border-amber-400/30",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Building2, { className: "w-4 h-4" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-1.5 flex-wrap",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-xs font-black text-white group-hover:text-amber-300 transition-colors",
										children: hasApprovedCoinSellers ? "Get Coins Direct from Official Agency" : "Official Agency Center • Apply for Agency"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[8.5px] px-1.5 py-0.2 rounded bg-amber-500/20 text-amber-300 font-black",
										children: hasApprovedCoinSellers ? `${officialCoinSellerProfiles.length} VERIFIED` : "ADMIN APPROVAL"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[10px] text-zinc-400 truncate",
									children: hasApprovedCoinSellers ? `Verified Admin-Approved Agencies • Total Stock: ${approvedCoinSellerStock.toLocaleString()} Coins` : "Apply for Coin Seller or Host Agency (Official Admin Review Required)"
								})]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "w-4 h-4 text-zinc-400 group-hover:text-white shrink-0" })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-3.5 rounded-2xl bg-[#140929] border border-pink-500/25 space-y-2.5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
									className: "text-xs font-black text-white flex items-center gap-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-3.5 h-3.5 text-pink-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "60/40 Gift Split Economy" })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-[10px] text-zinc-400",
									children: [
										"Every gift credits ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-pink-300 font-bold",
											children: "60% Host Diamonds 💎"
										}),
										" &",
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-amber-300 font-bold",
											children: "40% App Share"
										})
									]
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "px-2 py-0.5 rounded-full bg-pink-500/15 border border-pink-500/30 text-[9.5px] font-mono font-black text-pink-300",
									children: "60% / 40%"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-3 gap-2 text-center",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "p-2 rounded-xl bg-black/35 border border-white/5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-[9px] text-zinc-400 uppercase",
											children: "Total Gifts"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "text-xs font-mono font-black text-white",
											children: [formatGiftNumber(giftTransactions.reduce((acc, g) => acc + (g.totalCoins || 0), 0)), " 💰"]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "p-2 rounded-xl bg-black/35 border border-pink-500/20",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-[9px] text-pink-300 uppercase",
											children: "Host 60%"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "text-xs font-mono font-black text-pink-300",
											children: [
												"+",
												formatGiftNumber(giftTransactions.reduce((acc, g) => acc + (g.hostDiamonds || 0), 0)),
												" 💎"
											]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "p-2 rounded-xl bg-black/35 border border-amber-400/20",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-[9px] text-amber-300 uppercase",
											children: "App 40%"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "text-xs font-mono font-black text-amber-300",
											children: [formatGiftNumber(giftTransactions.reduce((acc, g) => acc + (g.appShareCoins || 0), 0)), " 💰"]
										})]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between gap-2 pt-1 border-t border-white/5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[10px] text-zinc-300 font-medium",
									children: "Test Demo Host Gift:"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex items-center gap-1.5",
									children: [
										100,
										500,
										1e3
									].map((amt) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => {
											const res = simulateDemoHostGift(amt, `Demo ${amt} Gift`);
											showToast(res.message);
										},
										className: "px-2 py-1 rounded-lg bg-gradient-to-r from-[#7928CA] to-[#EC4899] hover:brightness-110 text-white text-[10px] font-black cursor-pointer active:scale-95 transition-all",
										children: [
											amt,
											" → +",
											Math.round(amt * .6),
											" 💎"
										]
									}, amt))
								})]
							})
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "px-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex items-center gap-1 p-1 rounded-2xl bg-[#140929] border border-white/10 text-[11px] font-bold",
					children: [
						{
							id: "recharge",
							label: "Top Up Coins",
							icon: Coins
						},
						{
							id: "withdraw",
							label: "Cash Out 💸",
							icon: ArrowDownLeft
						},
						{
							id: "exchange",
							label: "Convert 💎",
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
							onClick: () => setActiveTab(tab.id),
							className: `flex-1 py-2 rounded-xl transition-all flex items-center justify-center gap-1 cursor-pointer ${isActive ? "bg-gradient-to-r from-[#7928CA] to-[#EC4899] text-white shadow-md font-black" : "text-zinc-400 hover:text-white"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabIcon, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: tab.label })]
						}, tab.id);
					})
				})
			}),
			activeTab === "recharge" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "p-4 space-y-4 animate-fade-in",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-3.5 rounded-2xl bg-gradient-to-r from-emerald-500/15 via-purple-500/15 to-amber-500/15 border border-emerald-400/40 flex items-center justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2.5 min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "w-9 h-9 rounded-xl bg-amber-400/20 border border-amber-400/40 flex items-center justify-center text-amber-300 shrink-0",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Coins, { className: "w-4 h-4" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-xs font-black text-white",
									children: "Official Coin Rate: Rs. 2.50 / Coin"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[10.5px] text-zinc-300 mt-0.5",
									children: "Fast purchase via EasyPaisa, JazzCash & Bank Transfer"
								})]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "px-2.5 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 text-[10px] font-mono font-black shrink-0",
							children: "₨2.50"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between mb-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "text-xs font-black uppercase tracking-wider text-zinc-300",
							children: "Select Coin Package"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-[10px] text-emerald-300 font-bold",
							children: "1 Coin = Rs. 2.50 PKR"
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
								className: `relative p-3.5 rounded-2xl border text-left transition-all cursor-pointer flex flex-col justify-between ${isSelected ? "bg-[#2A114D] border-amber-400 shadow-lg shadow-amber-500/20 scale-[1.02]" : "bg-white/5 border-white/10 hover:border-white/25"}`,
								children: [
									pkg.popular && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "absolute -top-2 right-2 px-2 py-0.2 rounded-full bg-gradient-to-r from-amber-400 to-rose-500 text-black text-[9px] font-black uppercase shadow",
										children: "Popular"
									}),
									pkg.bestValue && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "absolute -top-2 right-2 px-2 py-0.2 rounded-full bg-gradient-to-r from-emerald-400 to-teal-500 text-black text-[9px] font-black uppercase shadow",
										children: "Best Value"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2 mb-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "w-7 h-7 rounded-full bg-amber-400/20 text-amber-300 flex items-center justify-center shrink-0",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Coins, { className: "w-4 h-4 fill-current" })
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-base font-black font-mono text-white",
											children: formatGiftNumber(pkg.coins)
										}), pkg.bonus > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "text-[9.5px] font-bold text-emerald-400 font-mono",
											children: [
												"+",
												pkg.bonus,
												" Bonus"
											]
										})] })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "pt-2 border-t border-white/10 flex items-center justify-between",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-xs font-black text-amber-300 font-mono",
											children: formatPkr(pkg.pricePkr)
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[9px] font-bold text-emerald-300",
											children: "PKR"
										})]
									})
								]
							}, idx);
						})
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-3.5 rounded-2xl bg-[#140929] border border-white/10 space-y-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "text-[11px] font-black uppercase tracking-wider text-zinc-300",
								children: "Or Enter Custom Coins"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-xs font-mono font-black text-amber-300",
								children: ["Total: ", formatPkr(effectivePurchasePkr)]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "number",
							min: 10,
							step: 10,
							value: customCoinsInput,
							onChange: (e) => setCustomCoinsInput(e.target.value),
							placeholder: "e.g. 200, 1500, 20000...",
							className: "w-full h-10 px-3.5 rounded-xl bg-black/40 border border-white/15 focus:border-amber-400 focus:outline-none text-sm font-mono font-bold text-white"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "text-xs font-black uppercase tracking-wider text-zinc-300 mb-2",
						children: "Choose Payment Method"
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
								label: "Bank Transfer",
								accent: "from-blue-600 to-indigo-500"
							}
						].map((m) => {
							const isSelected = paymentMethod === m.id;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setPaymentMethod(m.id),
								className: `py-3 px-2 rounded-2xl text-center text-xs font-black border transition-all cursor-pointer active:scale-95 ${isSelected ? `bg-gradient-to-r ${m.accent} text-white border-white/40 shadow-lg` : "bg-white/5 border-white/10 text-zinc-300 hover:text-white"}`,
								children: m.label
							}, m.id);
						})
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: handleCheckout,
						className: "w-full h-12 rounded-2xl bg-gradient-to-r from-amber-400 via-pink-500 to-[#7928CA] hover:brightness-110 text-white font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg shadow-pink-500/25 transition-all cursor-pointer active:scale-95",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CreditCard, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
							"Buy ",
							formatGiftNumber(effectivePurchaseCoins),
							" Coins — ",
							formatPkr(effectivePurchasePkr),
							" (",
							paymentMethod,
							")"
						] })]
					}),
					myPurchaseOrders.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "pt-3 border-t border-white/10 space-y-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex items-center justify-between",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-[11px] font-black uppercase tracking-wider text-amber-300",
								children: [
									"My Coin Purchase Orders (",
									myPurchaseOrders.length,
									")"
								]
							})
						}), myPurchaseOrders.slice(0, 6).map((ord) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-3 rounded-2xl bg-[#150C28] border border-white/10 flex items-center justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "text-xs font-black text-white truncate",
									children: [
										formatGiftNumber(ord.coins),
										" Coins",
										ord.bonusCoins ? ` (+${ord.bonusCoins} bonus)` : "",
										" • ",
										ord.paymentMethod
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "text-[10px] text-zinc-400 font-mono truncate",
									children: [
										ord.paymentNumber,
										" • ",
										ord.accountHolderName
									]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-right shrink-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-xs font-mono font-black text-amber-300",
									children: formatPkr(ord.totalPkr)
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: `text-[9px] px-2 py-0.5 rounded-full font-black uppercase ${ord.status === "approved" ? "bg-emerald-500/20 text-emerald-300" : ord.status === "rejected" ? "bg-rose-500/20 text-rose-300" : "bg-amber-400/20 text-amber-300"}`,
									children: ord.status
								})]
							})]
						}, ord.id))]
					})
				]
			}),
			activeTab === "withdraw" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				onSubmit: handleSubmitWithdrawal,
				className: "p-4 space-y-4 animate-fade-in",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-4 rounded-3xl bg-gradient-to-r from-[#170B28] via-[#100720] to-[#0A0314] border border-[#EC4899]/30 space-y-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-xs font-black text-white flex items-center gap-1.5 uppercase tracking-wider",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-base",
										children: "💎"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Diamond Cash Out Service" })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-[10px] font-mono text-emerald-400 font-bold",
									children: [
										"1 USD ≈ ",
										USD_TO_PKR_RATE,
										" PKR"
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-[11px] text-zinc-300 leading-relaxed",
								children: [
									"International cash out limits are calculated in ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "USD ($)" }),
									" for universal clarity. For Pakistani hosts, your payout in ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "PKR (Pakistani Rupee)" }),
									" is shown in real-time and transferred directly to your attached JazzCash, EasyPaisa, or Bank Account."
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: `p-2.5 rounded-xl border text-[11px] flex items-center gap-2 ${isEligibleForWithdraw ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-200" : "bg-rose-500/15 border-rose-500/30 text-rose-200"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, { className: "w-4 h-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isEligibleForWithdraw ? "Eligible! You meet the minimum threshold ($10.00 USD / 100,000 Diamonds)." : `Minimum withdrawal is $10.00 USD (100,000 Diamonds). You need ${(1e5 - diamonds).toLocaleString()} more Diamonds.` })]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between mb-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "text-[11px] font-black uppercase tracking-wider text-zinc-300",
								children: "Withdrawal Amount ($ USD)"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-xs font-mono font-bold text-pink-300",
								children: [
									"Requires: ",
									diamondsNeededForChosenUSD.toLocaleString(),
									" 💎"
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DollarSign, { className: "w-4 h-4 text-emerald-400 absolute left-3 top-1/2 -translate-y-1/2" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "number",
								min: 10,
								max: Math.max(10, Math.floor(diamonds / 1e4)),
								step: 1,
								value: withdrawAmountUSD,
								onChange: (e) => setWithdrawAmountUSD(parseFloat(e.target.value) || 0),
								placeholder: "10",
								className: "w-full h-11 pl-9 pr-3.5 rounded-xl bg-white/5 border border-white/15 focus:border-emerald-400 focus:outline-none text-sm font-mono font-bold text-white"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid grid-cols-5 gap-1.5 mt-2",
							children: [
								10,
								25,
								50,
								100,
								250
							].map((amt) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setWithdrawAmountUSD(amt),
								className: `py-1 rounded-xl text-[10px] font-mono font-bold transition-all cursor-pointer ${withdrawAmountUSD === amt ? "bg-emerald-500 text-black shadow font-black" : "bg-white/5 hover:bg-white/10 text-zinc-300 border border-white/5"}`,
								children: ["$", amt]
							}, amt))
						})
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-3.5 rounded-2xl bg-[#140A28] border border-amber-400/30 space-y-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between text-xs",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-bold text-zinc-300",
									children: "Net Estimated Payout (PKR)"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-sm font-mono font-black text-amber-300",
									children: [
										"₨ ",
										estimatedPKRPayout.toLocaleString(),
										" PKR"
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-2 gap-2 text-[10px] text-zinc-400 font-mono pt-2 border-t border-white/10",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "USD Amount: " }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
										className: "text-white",
										children: ["$", withdrawAmountUSD.toFixed(2)]
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-right",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Rate: " }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
											className: "text-white",
											children: [
												"1 USD = ",
												USD_TO_PKR_RATE,
												" PKR"
											]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Held Diamonds: " }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
										className: "text-pink-300",
										children: [diamondsNeededForChosenUSD.toLocaleString(), " 💎"]
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-right",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Hold State: " }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
											className: "text-amber-400",
											children: "Locked on Submit"
										})]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-[9.5px] text-zinc-400 pt-1 leading-tight",
								children: [
									"⚡ Upon submission, ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", { children: [diamondsNeededForChosenUSD.toLocaleString(), " Diamonds"] }),
									" will be securely held in your account. They cannot be spent or traded while pending admin approval."
								]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "text-[11px] font-black uppercase tracking-wider text-zinc-300 block",
							children: "Withdrawal Channel (Attach Account)"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid grid-cols-4 gap-2",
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
									label: "All Banks 🏦"
								},
								{
									id: "USDT",
									label: "USDT TRC20"
								}
							].map((m) => {
								const isSelected = withdrawMethod === m.id;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setWithdrawMethod(m.id),
									className: `py-2 rounded-xl text-[10.5px] font-bold border transition-all cursor-pointer ${isSelected ? "bg-gradient-to-r from-emerald-600 to-teal-600 border-emerald-400 text-white shadow font-black" : "bg-white/5 border-white/5 text-zinc-400 hover:text-white"}`,
									children: m.label
								}, m.id);
							})
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-3.5 rounded-2xl bg-white/5 border border-white/10 space-y-3",
						children: [
							withdrawMethod === "Bank" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "text-[10.5px] font-bold text-zinc-300 block mb-1",
									children: "Select Pakistani Bank (All Banks Supported)"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
									value: bankName,
									onChange: (e) => setBankName(e.target.value),
									className: "w-full h-10 px-3 rounded-xl bg-[#140929] border border-white/15 focus:border-emerald-400 text-xs text-white",
									children: PAKISTANI_BANKS.map((bank, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: bank,
										children: bank
									}, idx))
								})] }),
								bankName === "Other / Custom Bank" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "text-[10.5px] font-bold text-zinc-300 block mb-1",
									children: "Bank Name"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									value: customBankName,
									onChange: (e) => setCustomBankName(e.target.value),
									placeholder: "e.g. Dubai Islamic Bank Pakistan",
									className: "w-full h-10 px-3 rounded-xl bg-white/5 border border-white/15 focus:border-emerald-400 focus:outline-none text-xs text-white"
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "text-[10.5px] font-bold text-zinc-300 block mb-1",
									children: "Branch Name / City (Optional)"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									value: branchCity,
									onChange: (e) => setBranchCity(e.target.value),
									placeholder: "e.g. Main Boulevard Lahore",
									className: "w-full h-10 px-3 rounded-xl bg-white/5 border border-white/15 focus:border-emerald-400 focus:outline-none text-xs text-white"
								})] })
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "text-[10.5px] font-bold text-zinc-300 block mb-1",
								children: "Account Title (Beneficiary Name on CNIC / Bank)"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "text",
								value: accountTitle,
								onChange: (e) => setAccountTitle(e.target.value),
								placeholder: "e.g. Muhammad Ali Khan",
								className: "w-full h-10 px-3 rounded-xl bg-white/5 border border-white/15 focus:border-emerald-400 focus:outline-none text-xs text-white"
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "text-[10.5px] font-bold text-zinc-300 block mb-1",
								children: withdrawMethod === "Bank" ? "Account Number / IBAN (PKxx...)" : withdrawMethod === "USDT" ? "USDT TRC-20 Wallet Address (Starts with T)" : `${withdrawMethod} Mobile Wallet Number`
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "text",
								value: accountNumber,
								onChange: (e) => setAccountNumber(e.target.value),
								placeholder: withdrawMethod === "Bank" ? "PK36MEZN0000123456789012" : withdrawMethod === "USDT" ? "T9yD14Nj9j7xAB4dbGeiX9h8..." : "03001234567",
								className: "w-full h-10 px-3 rounded-xl bg-white/5 border border-white/15 focus:border-emerald-400 focus:outline-none text-xs font-mono text-white"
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
						disabled: !isEligibleForWithdraw || isProcessingWithdraw || withdrawAmountUSD < 10,
						className: `w-full h-12 rounded-2xl font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg transition-all ${!isEligibleForWithdraw || isProcessingWithdraw || withdrawAmountUSD < 10 ? "bg-zinc-800 text-zinc-500 cursor-not-allowed opacity-60" : "bg-gradient-to-r from-emerald-500 via-teal-500 to-emerald-600 text-white shadow-emerald-500/25 hover:brightness-110 active:scale-95 cursor-pointer"}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowDownLeft, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isProcessingWithdraw ? "Locking Diamonds & Submitting..." : `Submit Cash Out $${withdrawAmountUSD.toFixed(2)} USD (PKR ${estimatedPKRPayout.toLocaleString()})` })]
					}),
					pendingWithdrawals.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-4 pt-4 border-t border-white/10 space-y-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-[11px] font-black uppercase tracking-wider text-amber-300 flex items-center gap-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Pending Withdrawal Requests" })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "px-2 py-0.5 rounded-full bg-amber-400/20 text-amber-300 text-[9px] font-black border border-amber-400/30",
								children: [pendingWithdrawals.length, " Pending"]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "space-y-2",
							children: pendingWithdrawals.map((tx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "p-3 rounded-2xl bg-[#170E28] border border-amber-400/30 flex items-center justify-between gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2.5 min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "w-8 h-8 rounded-xl bg-amber-400/20 text-amber-300 flex items-center justify-center shrink-0",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "w-4 h-4 animate-spin-slow" })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-xs font-black text-white truncate",
												children: tx.title
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "px-1.5 py-0.2 rounded bg-amber-400/20 text-amber-300 text-[9px] font-black uppercase",
												children: "Pending"
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-[10px] text-zinc-400 mt-0.5 truncate",
											children: [tx.heldDiamonds ? `${tx.heldDiamonds.toLocaleString()} 💎 Held` : "Diamonds Held", " • Admin Review In Progress"]
										})]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "text-right shrink-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-xs font-black text-amber-300 font-mono",
										children: [
											"$",
											tx.amount.toFixed(2),
											" USD"
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-[10px] text-zinc-400 font-mono",
										children: [
											"₨ ",
											(tx.pkrAmount || tx.amount * 280).toLocaleString(),
											" PKR"
										]
									})]
								})]
							}, tx.id))
						})]
					})
				]
			}),
			activeTab === "exchange" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "p-4 space-y-4 animate-fade-in",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-4 rounded-3xl bg-[#150A2B] border border-purple-400/30 space-y-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
							className: "text-sm font-black text-white flex items-center gap-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Repeat, { className: "w-4 h-4 text-amber-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Convert Diamonds to Coins (One-Way)" })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-[11px] text-zinc-300 leading-relaxed",
							children: [
								"Instantly turn your earned Diamonds into Coins to send gifts to hosts or enter party PK matches.",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: " 1 Diamond = 1 Coin." }),
								" Note: Coins cannot be converted back into Diamonds."
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between mb-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "text-[11px] font-black uppercase tracking-wider text-zinc-300",
								children: "Diamonds to Convert"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-xs font-mono font-bold text-pink-300",
								children: [
									"Available: ",
									diamonds.toLocaleString(),
									" 💎"
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "number",
							min: 1e3,
							max: diamonds,
							step: 1e3,
							value: exchangeAmount,
							onChange: (e) => setExchangeAmount(parseInt(e.target.value, 10) || 0),
							className: "w-full h-11 px-3.5 rounded-xl bg-white/5 border border-white/15 focus:border-amber-400 focus:outline-none text-sm font-mono font-bold text-amber-300"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid grid-cols-4 gap-1.5 mt-2",
							children: [
								1e4,
								5e4,
								1e5,
								diamonds
							].map((val, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setExchangeAmount(val),
								className: "py-1 rounded-xl bg-white/5 hover:bg-white/10 text-[10px] font-mono font-bold text-zinc-300 border border-white/5 cursor-pointer",
								children: val === diamonds ? "All Diamonds" : `${(val / 1e3).toFixed(0)}k 💎`
							}, idx))
						})
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-3.5 rounded-2xl bg-black/40 border border-white/10 flex items-center justify-between",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-center flex-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[10px] text-zinc-400 uppercase block",
									children: "Converting"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-sm font-mono font-black text-[#EC4899]",
									children: [
										"-",
										exchangeAmount.toLocaleString(),
										" 💎"
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Repeat, { className: "w-4 h-4 text-zinc-500" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-center flex-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[10px] text-zinc-400 uppercase block",
									children: "Receiving"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-sm font-mono font-black text-amber-300",
									children: [
										"+",
										exchangeAmount.toLocaleString(),
										" Coins"
									]
								})]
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
						disabled: isProcessingExchange || exchangeAmount <= 0 || diamonds < exchangeAmount,
						className: `w-full h-12 rounded-2xl font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg transition-all ${isProcessingExchange || exchangeAmount <= 0 || diamonds < exchangeAmount ? "bg-zinc-800 text-zinc-500 cursor-not-allowed opacity-60" : "bg-gradient-to-r from-amber-400 via-pink-500 to-[#7928CA] text-white shadow-purple-500/25 hover:brightness-110 active:scale-95 cursor-pointer"}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Repeat, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isProcessingExchange ? "Converting..." : `Instant Convert to ${exchangeAmount.toLocaleString()} Coins` })]
					})
				]
			}),
			activeTab === "history" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "p-4 space-y-3 animate-fade-in",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none text-[10px] font-bold",
						children: [
							{
								id: "all",
								label: "All Records"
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
								className: `px-2.5 py-1 rounded-xl whitespace-nowrap cursor-pointer transition-all ${isSelected ? "bg-purple-600 text-white shadow-sm border border-purple-400" : "bg-white/5 hover:bg-white/10 text-zinc-400 border border-white/5"}`,
								children: f.label
							}, f.id);
						})
					}),
					filteredTransactions.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-8 rounded-3xl bg-[#140929] border border-white/5 text-center space-y-1.5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(History, { className: "w-8 h-8 text-zinc-500 mx-auto" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-bold text-zinc-300",
								children: "No transactions found"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[10px] text-zinc-500",
								children: "Your top-up, rewards, earnings and cashout logs will appear here."
							})
						]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "space-y-2",
						children: filteredTransactions.map((tx) => {
							const isPositive = tx.type === "recharge" || tx.type === "reward" || tx.type === "gift_received";
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "p-3.5 rounded-2xl bg-[#140D26] border border-white/5 flex items-center justify-between gap-3 shadow-xs",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2.5 min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: `w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${tx.type === "withdrawal" ? "bg-rose-500/20 text-rose-300" : isPositive ? "bg-emerald-500/20 text-emerald-300" : "bg-white/5 text-zinc-400"}`,
										children: tx.type === "withdrawal" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowDownLeft, { className: "w-4 h-4" }) : isPositive ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { className: "w-4 h-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Coins, { className: "w-4 h-4" })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
											className: "text-xs font-black text-white truncate",
											children: tx.title
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-2 text-[10px] text-zinc-400 mt-0.5 font-mono",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: tx.date }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "•" }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "uppercase text-[9px] text-zinc-500 font-bold",
													children: tx.type
												})
											]
										})]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "text-right shrink-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: `text-xs font-black font-mono ${tx.type === "withdrawal" ? "text-rose-400" : isPositive ? "text-emerald-400" : "text-zinc-300"}`,
										children: [tx.type === "withdrawal" ? "-" : isPositive ? "+" : "-", tx.currency === "USD" ? `$${tx.amount.toFixed(2)}` : `${tx.amount.toLocaleString()} ${tx.currency}`]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: `text-[8.5px] px-1.5 py-0.2 rounded font-black uppercase inline-block mt-0.5 ${tx.status === "completed" ? "bg-emerald-500/20 text-emerald-300" : "bg-amber-400/20 text-amber-300 animate-pulse"}`,
										children: tx.status === "pending" ? "Pending Review" : tx.status
									})]
								})]
							}, tx.id);
						})
					}),
					giftTransactions.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "pt-3 space-y-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between px-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-[11px] font-black uppercase tracking-wider text-pink-300",
								children: [
									"60/40 Gift Ledger (",
									giftTransactions.length,
									")"
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[10px] text-zinc-400",
								children: "60% Host 💎 • 40% App Coins"
							})]
						}), giftTransactions.slice(0, 15).map((g) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-3 rounded-2xl bg-[#140D26] border border-pink-500/20 flex items-center justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0",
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
									className: "text-[10px] text-zinc-400 font-mono mt-0.5",
									children: [
										"Total: ",
										g.totalCoins.toLocaleString(),
										" Coins • ",
										g.context.toUpperCase()
									]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-right shrink-0 font-mono",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "text-[11px] font-black text-pink-300",
									children: [
										"+",
										g.hostDiamonds.toLocaleString(),
										" 💎 (60%)"
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "text-[10px] text-amber-300",
									children: [g.appShareCoins.toLocaleString(), " App (40%)"]
								})]
							})]
						}, g.id))]
					})
				]
			}),
			showCheckoutModal && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				onClick: () => !isSubmittingPurchase && setShowCheckoutModal(false),
				className: "fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 animate-fade-in",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					onClick: (e) => e.stopPropagation(),
					className: "w-full max-w-sm max-h-[90vh] overflow-y-auto rounded-3xl bg-gradient-to-b from-[#1C0D34] via-[#120822] to-[#0A0414] border border-amber-400/40 shadow-2xl p-5 space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "px-2.5 py-0.5 rounded-full bg-amber-400/20 border border-amber-400/40 text-amber-300 text-[10px] font-black uppercase tracking-wider",
									children: [
										"Rate: Rs. ",
										2.5.toFixed(2),
										" / Coin"
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
									className: "text-base font-black text-white mt-1.5",
									children: ["Buy Coins via ", paymentMethod]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-[11px] text-zinc-400 mt-0.5",
									children: [
										"Enter your ",
										paymentMethod,
										" number to place your coin order."
									]
								})
							] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								disabled: isSubmittingPurchase,
								onClick: () => setShowCheckoutModal(false),
								className: "w-8 h-8 rounded-full bg-white/10 hover:bg-white/15 flex items-center justify-center text-zinc-300 cursor-pointer shrink-0",
								children: "✕"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-3 rounded-2xl bg-[#1A1033] border border-[#A855F7]/30 flex items-center justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-[10px] text-zinc-400 uppercase font-bold",
								children: "Total Coins"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-lg font-black text-amber-300 flex items-center gap-1",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Coins, { className: "w-4 h-4 text-amber-400" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: formatGiftNumber(effectivePurchaseCoins) }),
									effectivePurchaseBonus > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-[10px] font-bold text-emerald-300",
										children: [
											"+",
											formatGiftNumber(effectivePurchaseBonus),
											" Bonus"
										]
									})
								]
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-right",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-[10px] text-zinc-400 uppercase font-bold",
									children: "Total Payable"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-lg font-black text-emerald-300",
									children: formatPkr(effectivePurchasePkr)
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid grid-cols-3 gap-1.5",
							children: [
								"EasyPaisa",
								"JazzCash",
								"Bank Transfer"
							].map((method) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setPaymentMethod(method),
								className: `py-2 px-1.5 rounded-xl text-[10px] font-bold border transition-all cursor-pointer ${paymentMethod === method ? "bg-[#7928CA] border-[#C084FC] text-white shadow-md" : "bg-white/5 border-white/10 text-zinc-300 hover:bg-white/10"}`,
								children: method
							}, method))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
							onSubmit: handleSubmitCoinPurchase,
							className: "space-y-3",
							children: [
								paymentMethod === "Bank Transfer" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "text-[10px] font-bold uppercase tracking-wider text-zinc-400 block mb-1",
									children: "Select Bank"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
									value: payerBankName,
									onChange: (e) => setPayerBankName(e.target.value),
									className: "w-full h-10 rounded-xl bg-[#0F091F] border border-white/15 px-3 text-xs text-white focus:outline-none focus:border-amber-400",
									children: PAKISTANI_BANKS.map((bank) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: bank,
										className: "bg-[#120822] text-white",
										children: bank
									}, bank))
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "text-[10px] font-bold uppercase tracking-wider text-zinc-400 block mb-1",
									children: paymentMethod === "Bank Transfer" ? "Your Bank Account / IBAN Number" : `Your ${paymentMethod} Mobile Number`
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									required: true,
									value: payerNumber,
									onChange: (e) => setPayerNumber(e.target.value),
									placeholder: paymentMethod === "Bank Transfer" ? "PK00 MEZN 0000 0000 0000 0000" : "03XX-XXXXXXX",
									className: "w-full h-10 rounded-xl bg-[#0F091F] border border-white/15 px-3 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-amber-400"
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "text-[10px] font-bold uppercase tracking-wider text-zinc-400 block mb-1",
									children: "Account Holder Name"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									required: true,
									value: payerName,
									onChange: (e) => setPayerName(e.target.value),
									placeholder: "Full account holder name",
									className: "w-full h-10 rounded-xl bg-[#0F091F] border border-white/15 px-3 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-amber-400"
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "text-[10px] font-bold uppercase tracking-wider text-zinc-400 block mb-1",
									children: "Transaction ID / Reference (Optional)"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									value: payerTrxId,
									onChange: (e) => setPayerTrxId(e.target.value),
									placeholder: "e.g. TID123456789 (if already sent)",
									className: "w-full h-10 rounded-xl bg-[#0F091F] border border-white/15 px-3 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-amber-400"
								})] }),
								purchaseError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "p-2.5 rounded-xl bg-red-500/15 border border-red-500/40 text-[11px] text-red-200",
									children: purchaseError
								}),
								purchaseSuccess && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "p-2.5 rounded-xl bg-emerald-500/15 border border-emerald-500/40 text-[11px] text-emerald-200",
									children: purchaseSuccess
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex gap-2 pt-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										disabled: isSubmittingPurchase,
										onClick: () => setShowCheckoutModal(false),
										className: "flex-1 h-10 rounded-xl bg-white/10 hover:bg-white/15 text-xs font-bold text-white cursor-pointer",
										children: "Close"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "submit",
										disabled: isSubmittingPurchase,
										className: "flex-[1.5] h-10 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-black text-xs font-black uppercase tracking-wide cursor-pointer disabled:opacity-60",
										children: isSubmittingPurchase ? "Submitting..." : `Submit Order (${formatPkr(effectivePurchasePkr)})`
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
