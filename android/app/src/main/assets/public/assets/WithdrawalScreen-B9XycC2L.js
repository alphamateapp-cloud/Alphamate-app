import { a as __toESM } from "./rolldown-runtime-DQp2zzRu.js";
import { i as require_react, t as require_jsx_runtime } from "./vendor-react-D5Zd01UL.js";
import { Gt as cancelMyPendingWithdrawal, Kt as getWithdrawalStatusMeta, Ut as KYC_REQUIRED_WITHDRAWAL_MESSAGE, Wt as WITHDRAWAL_METHOD_LABELS, Yt as submitWithdrawalRequest, _ as useApp, en as DIAMOND_RATE_PKR, in as calculateDiamondsFromPkr, rn as calculateDiamondValuePkr, sn as formatPkr, tn as MIN_WITHDRAWAL_PKR, un as getKycStatusMeta } from "./index-CcWP2ids.js";
import { Bt as Lock, Ht as LoaderCircle, K as ShieldCheck, Rn as Clock, S as TriangleAlert, Vn as CircleX, Wn as CircleCheck, yr as ArrowLeft } from "./vendor-icons-DBNWhXIh.js";
// src/screens/WithdrawalScreen.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var WithdrawalScreen = () => {
	const { currentUser, diamonds, heldDiamonds, userKyc, myWithdrawals, syncWalletHoldState, navigateBack, setCurrentScreen } = useApp();
	const effectiveKycStatus = userKyc?.status || currentUser.kycStatus || "not_verified";
	const isKycApproved = effectiveKycStatus === "approved";
	const kycMeta = getKycStatusMeta(effectiveKycStatus);
	const savedMethods = currentUser.savedPaymentMethods || [];
	const defaultSaved = savedMethods.find((m) => m.isDefault) || savedMethods[0] || null;
	const [amountDiamondsInput, setAmountDiamondsInput] = (0, import_react.useState)(String(400));
	const [paymentMethod, setPaymentMethod] = (0, import_react.useState)(defaultSaved?.method || "jazzcash");
	const [accountTitle, setAccountTitle] = (0, import_react.useState)(defaultSaved?.accountTitle || currentUser.displayName || "");
	const [accountNumber, setAccountNumber] = (0, import_react.useState)(defaultSaved?.accountNumber || "");
	const [bankName, setBankName] = (0, import_react.useState)(defaultSaved?.bankName || "");
	const [submitting, setSubmitting] = (0, import_react.useState)(false);
	const [cancellingId, setCancellingId] = (0, import_react.useState)(null);
	const [errorMsg, setErrorMsg] = (0, import_react.useState)(null);
	const [successMsg, setSuccessMsg] = (0, import_react.useState)(null);
	const pendingDiamondsFromRequests = (0, import_react.useMemo)(() => myWithdrawals.filter((w) => [
		"pending",
		"approved",
		"processing"
	].includes(w.status)).reduce((sum, w) => sum + Math.max(0, Math.floor(Number(w.amountDiamonds || 0))), 0), [myWithdrawals]);
	const effectiveHeldDiamonds = Math.max(Math.max(0, Math.floor(Number(heldDiamonds || 0))), pendingDiamondsFromRequests);
	const totalDiamondsBalance = Math.max(0, diamonds) + effectiveHeldDiamonds;
	const availablePkr = calculateDiamondValuePkr(diamonds);
	const totalPkr = calculateDiamondValuePkr(totalDiamondsBalance);
	const pendingPkr = calculateDiamondValuePkr(effectiveHeldDiamonds);
	const totalPaidPkr = (0, import_react.useMemo)(() => {
		const fromHistory = myWithdrawals.filter((w) => w.status === "paid").reduce((sum, w) => sum + Number(w.amountPkr || 0), 0);
		return Math.max(fromHistory, Number(currentUser.totalWithdrawnPkr || 0));
	}, [myWithdrawals, currentUser.totalWithdrawnPkr]);
	const parsedDiamonds = Math.max(0, Math.floor(Number(amountDiamondsInput) || 0));
	const calculatedPkr = calculateDiamondValuePkr(parsedDiamonds);
	const applySavedMethod = (pmId) => {
		const matched = savedMethods.find((m) => m.id === pmId);
		if (!matched) return;
		setPaymentMethod(matched.method);
		setAccountTitle(matched.accountTitle);
		setAccountNumber(matched.accountNumber);
		setBankName(matched.bankName || "");
	};
	const handleSubmit = async (e) => {
		e.preventDefault();
		setErrorMsg(null);
		setSuccessMsg(null);
		if (!isKycApproved) {
			setErrorMsg(KYC_REQUIRED_WITHDRAWAL_MESSAGE);
			return;
		}
		if (parsedDiamonds < 400) {
			setErrorMsg(`Minimum withdrawal is ${400 .toLocaleString()} Diamonds (${formatPkr(MIN_WITHDRAWAL_PKR)} PKR).`);
			return;
		}
		if (parsedDiamonds > diamonds) {
			setErrorMsg(`Insufficient available balance. Available: ${diamonds.toLocaleString()} 💎 (${formatPkr(availablePkr)})${effectiveHeldDiamonds > 0 ? ` · ${effectiveHeldDiamonds.toLocaleString()} 💎 on hold` : ""}.`);
			return;
		}
		if (accountTitle.trim().length < 2) {
			setErrorMsg("Please enter the valid account holder name.");
			return;
		}
		if (accountNumber.trim().length < 8) {
			setErrorMsg("Please enter a valid account number or IBAN.");
			return;
		}
		if (paymentMethod === "bank_transfer" && bankName.trim().length < 2) {
			setErrorMsg("Please enter your bank name.");
			return;
		}
		setSubmitting(true);
		try {
			const created = await submitWithdrawalRequest({
				user: currentUser,
				amountDiamonds: parsedDiamonds,
				paymentMethod,
				accountTitle: accountTitle.trim(),
				accountNumber: accountNumber.trim(),
				bankName: paymentMethod === "bank_transfer" ? bankName.trim() : ""
			});
			syncWalletHoldState(created.nextDiamonds, created.nextHeldDiamonds);
			setSuccessMsg(`Withdrawal ${created.id} (${parsedDiamonds.toLocaleString()} 💎 = ${formatPkr(created.amountPkr)}) submitted. These diamonds are now locked on hold and cannot be exchanged while pending.`);
			setAmountDiamondsInput(String(400));
		} catch (err) {
			setErrorMsg(err?.message || "Unable to submit withdrawal request right now.");
		} finally {
			setSubmitting(false);
		}
	};
	const handleCancelPending = async (requestId) => {
		setErrorMsg(null);
		setSuccessMsg(null);
		setCancellingId(requestId);
		try {
			const res = await cancelMyPendingWithdrawal(requestId);
			syncWalletHoldState(res.nextDiamonds, res.nextHeldDiamonds);
			setSuccessMsg(`Pending withdrawal cancelled — ${res.refundedDiamonds.toLocaleString()} 💎 (${formatPkr(calculateDiamondValuePkr(res.refundedDiamonds))}) returned to your Available balance for exchange or withdrawal.`);
		} catch (err) {
			setErrorMsg(err?.message || "Unable to cancel this request.");
		} finally {
			setCancellingId(null);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "w-full h-full min-h-0 flex flex-col bg-[#09070F] text-white",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
			className: "shrink-0 sticky top-0 z-20 bg-[#09070F]/95 backdrop-blur-md border-b border-white/[0.07] px-3 h-14 flex items-center justify-between",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: navigateBack,
					"aria-label": "Go back",
					className: "w-10 h-10 rounded-full flex items-center justify-center hover:bg-white/[0.07] cursor-pointer",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "w-5 h-5" })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-[17px] font-bold tracking-tight",
					children: "Withdraw Funds"
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				onClick: () => setCurrentScreen("kyc_verification"),
				className: `px-2.5 py-1 rounded-md text-[10px] font-bold tracking-wider border cursor-pointer ${kycMeta.bgClass} ${kycMeta.borderClass} ${kycMeta.colorClass}`,
				children: ["KYC: ", kycMeta.shortLabel.toUpperCase()]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex-1 overflow-y-auto overscroll-contain p-4 space-y-5 pb-12",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-2 gap-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-3.5 rounded-2xl bg-[#120D22] border border-white/[0.08]",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[11px] text-zinc-400",
									children: "Available (Withdraw / Exchange)"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-lg font-bold font-mono tabular-nums text-emerald-400 mt-1",
									children: formatPkr(availablePkr)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-[11px] font-mono tabular-nums text-zinc-400",
									children: [diamonds.toLocaleString(), " 💎"]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-3.5 rounded-2xl bg-[#120D22] border border-white/[0.08]",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[11px] text-zinc-400",
									children: "Total Earnings Balance"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-lg font-bold font-mono tabular-nums text-white mt-1",
									children: formatPkr(totalPkr)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-[11px] font-mono tabular-nums text-zinc-400",
									children: [totalDiamondsBalance.toLocaleString(), " 💎"]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-3.5 rounded-2xl bg-[#120D22] border border-amber-500/25",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[11px] text-amber-300",
									children: "On Hold (Non-Exchangeable)"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-base font-bold font-mono tabular-nums text-amber-400 mt-1",
									children: formatPkr(pendingPkr)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-[11px] font-mono tabular-nums text-zinc-400",
									children: [effectiveHeldDiamonds.toLocaleString(), " 💎 locked"]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-3.5 rounded-2xl bg-[#120D22] border border-white/[0.08]",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[11px] text-zinc-400",
									children: "Successfully Withdrawn"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-base font-bold font-mono tabular-nums text-sky-400 mt-1",
									children: formatPkr(totalPaidPkr)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-[11px] text-zinc-400",
									children: [
										"Min: ",
										400,
										" 💎 (",
										formatPkr(MIN_WITHDRAWAL_PKR),
										")"
									]
								})
							]
						})
					]
				}),
				!isKycApproved ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "p-5 rounded-2xl bg-amber-500/10 border border-amber-500/35 space-y-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-start gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "w-10 h-10 rounded-xl bg-amber-500/20 flex items-center justify-center shrink-0",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "w-5 h-5 text-amber-400" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "text-sm font-bold text-amber-300",
									children: "KYC Verification Required"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-zinc-200 leading-relaxed",
									children: KYC_REQUIRED_WITHDRAWAL_MESSAGE
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-[11px] text-zinc-400 pt-1",
									children: [
										"Current KYC Status:",
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: `font-semibold ${kycMeta.colorClass}`,
											children: kycMeta.label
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
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					onSubmit: handleSubmit,
					className: "rounded-2xl bg-[#120D22] border border-white/[0.08] p-4 space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between gap-2 pb-2 border-b border-white/[0.06]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "w-4 h-4 text-emerald-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs font-bold text-white",
									children: "New Withdrawal Request"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-[11px] font-mono text-emerald-400",
								children: ["1 💎 = Rs. ", DIAMOND_RATE_PKR.toFixed(2)]
							})]
						}),
						savedMethods.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "text-xs font-medium text-zinc-400",
								children: "Saved Payment Accounts"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex gap-2 overflow-x-auto pb-1",
								children: savedMethods.map((pm) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => applySavedMethod(pm.id),
									className: "shrink-0 px-3 py-2 rounded-xl bg-white/[0.05] hover:bg-white/[0.09] border border-white/10 text-left cursor-pointer",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs font-semibold text-white",
										children: pm.label
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[10px] text-zinc-400",
										children: pm.accountTitle
									})]
								}, pm.id))
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "text-xs font-medium text-zinc-300",
										children: "Withdrawal Amount (Diamonds ↔ PKR)"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => setAmountDiamondsInput(String(diamonds)),
										className: "text-[11px] font-semibold text-violet-300 hover:text-violet-200 cursor-pointer",
										children: [
											"Max (",
											diamonds.toLocaleString(),
											" 💎)"
										]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid grid-cols-2 gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[10px] text-zinc-400 block mb-1",
										children: "Diamonds (💎)"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "number",
										min: 400,
										max: Math.max(400, diamonds),
										value: amountDiamondsInput,
										onChange: (e) => setAmountDiamondsInput(e.target.value),
										className: "w-full h-11 px-3.5 rounded-xl bg-white/[0.05] border border-white/10 text-sm font-mono tabular-nums font-bold text-white focus:border-violet-400 focus:outline-none"
									})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[10px] text-zinc-400 block mb-1",
										children: "PKR Payout (@ Rs. 2.50)"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "relative",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-xs font-mono font-bold text-emerald-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none",
											children: "Rs."
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "number",
											min: MIN_WITHDRAWAL_PKR,
											step: 25,
											value: calculatedPkr || "",
											onChange: (e) => {
												const rawPkr = Number(e.target.value);
												setAmountDiamondsInput(rawPkr > 0 ? String(calculateDiamondsFromPkr(rawPkr)) : "");
											},
											className: "w-full h-11 pl-9 pr-3 rounded-xl bg-emerald-500/10 border border-emerald-500/35 text-sm font-mono tabular-nums font-bold text-emerald-300 focus:border-emerald-400 focus:outline-none"
										})]
									})] })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "px-3 py-2 rounded-xl bg-black/40 border border-white/[0.08] flex items-center justify-between text-[11px] font-mono tabular-nums",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-zinc-300",
										children: [
											parsedDiamonds.toLocaleString(),
											" 💎 × Rs. ",
											DIAMOND_RATE_PKR.toFixed(2)
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "font-bold text-emerald-400",
										children: ["= ", formatPkr(calculatedPkr)]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "grid grid-cols-4 gap-2 pt-0.5",
									children: [
										400,
										1e3,
										2e3,
										5e3
									].map((preset) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => setAmountDiamondsInput(String(preset)),
										className: `py-1.5 px-1 rounded-xl font-mono font-semibold border cursor-pointer flex flex-col items-center leading-tight ${parsedDiamonds === preset ? "bg-violet-600/25 border-violet-400 text-white" : "bg-white/[0.03] border-white/10 text-zinc-300"}`,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-[11px]",
											children: [preset.toLocaleString(), " 💎"]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[9.5px] text-emerald-400 mt-0.5",
											children: formatPkr(calculateDiamondValuePkr(preset))
										})]
									}, preset))
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-[11px] text-zinc-400 leading-relaxed pt-0.5",
									children: [
										"Withdrawn diamonds are immediately locked ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
											className: "text-amber-300",
											children: "On Hold"
										}),
										" and cannot be exchanged while pending. Remaining available diamonds stay exchangeable; rejected or cancelled requests automatically restore your balance."
									]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "text-xs font-medium text-zinc-300",
								children: "Withdrawal Method"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid grid-cols-3 gap-2",
								children: [
									"jazzcash",
									"easypaisa",
									"bank_transfer"
								].map((method) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setPaymentMethod(method),
									className: `h-10 rounded-xl text-xs font-semibold border cursor-pointer ${paymentMethod === method ? "bg-violet-600/25 border-violet-400 text-white" : "bg-white/[0.03] border-white/10 text-zinc-400"}`,
									children: WITHDRAWAL_METHOD_LABELS[method]
								}, method))
							})]
						}),
						paymentMethod === "bank_transfer" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "text-xs font-medium text-zinc-300",
								children: "Bank Name *"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "text",
								value: bankName,
								onChange: (e) => setBankName(e.target.value),
								placeholder: "e.g., Meezan Bank, HBL, UBL, Alfalah",
								required: true,
								className: "w-full h-11 px-3.5 rounded-xl bg-white/[0.05] border border-white/10 text-sm text-white focus:border-violet-400 focus:outline-none"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "text-xs font-medium text-zinc-300",
								children: "Account Holder Name *"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "text",
								value: accountTitle,
								onChange: (e) => setAccountTitle(e.target.value),
								placeholder: "Account title matching your KYC name",
								required: true,
								className: "w-full h-11 px-3.5 rounded-xl bg-white/[0.05] border border-white/10 text-sm text-white focus:border-violet-400 focus:outline-none"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "text-xs font-medium text-zinc-300",
								children: paymentMethod === "bank_transfer" ? "Account Number / IBAN *" : `${WITHDRAWAL_METHOD_LABELS[paymentMethod]} Mobile Number *`
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "text",
								value: accountNumber,
								onChange: (e) => setAccountNumber(e.target.value),
								placeholder: paymentMethod === "bank_transfer" ? "PK00XXXX0000000000000000" : "03XX-XXXXXXX",
								required: true,
								className: "w-full h-11 px-3.5 rounded-xl bg-white/[0.05] border border-white/10 text-sm font-mono text-white focus:border-violet-400 focus:outline-none"
							})]
						}),
						errorMsg && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-3 rounded-xl bg-rose-500/15 border border-rose-500/35 text-xs text-rose-200 flex items-start gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "w-4 h-4 text-rose-400 shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: errorMsg })]
						}),
						successMsg && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-3 rounded-xl bg-emerald-500/15 border border-emerald-500/35 text-xs text-emerald-200 flex items-start gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-4 h-4 text-emerald-400 shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: successMsg })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "submit",
							disabled: submitting || diamonds < 400,
							className: "w-full h-12 rounded-xl bg-gradient-to-r from-[#7928CA] to-[#EC4899] text-white text-sm font-bold shadow-lg shadow-purple-900/30 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50",
							children: [submitting && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-4 h-4 animate-spin" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: submitting ? "Submitting Request..." : `Request Withdrawal • ${formatPkr(calculatedPkr)}` })]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-2xl bg-[#120D22] border border-white/[0.08] overflow-hidden",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "px-4 py-3 border-b border-white/[0.06] flex items-center justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "text-xs font-semibold uppercase tracking-wider text-zinc-400",
							children: "Withdrawal History"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-[11px] font-mono text-zinc-500",
							children: [myWithdrawals.length, " requests"]
						})]
					}), myWithdrawals.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "py-10 px-4 text-center space-y-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "w-6 h-6 text-zinc-600 mx-auto" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs font-medium text-zinc-400",
							children: "No withdrawal requests yet."
						})]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "divide-y divide-white/[0.06]",
						children: myWithdrawals.map((req) => {
							const st = getWithdrawalStatusMeta(req.status);
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "p-4 space-y-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-start justify-between gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-sm font-bold font-mono tabular-nums text-white",
											children: [formatPkr(Number(req.amountPkr || calculateDiamondValuePkr(Number(req.amountDiamonds || 0)))), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "text-xs font-normal text-zinc-400 ml-1.5",
												children: [
													"(",
													Number(req.amountDiamonds || 0).toLocaleString(),
													" 💎)"
												]
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-xs text-zinc-400 mt-0.5",
											children: [
												WITHDRAWAL_METHOD_LABELS[req.paymentMethod],
												req.bankName ? ` · ${req.bankName}` : "",
												" · ",
												req.maskedAccountNumber
											]
										})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: `px-2 py-0.5 rounded-md text-[10px] font-bold tracking-wider border ${st.bgClass} ${st.borderClass} ${st.colorClass}`,
											children: st.label
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap items-center justify-between gap-2 text-[11px] text-zinc-500",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-mono",
											children: req.id
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: new Date(req.createdAt).toLocaleString() })]
									}),
									req.paymentReference && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-[11px] text-emerald-400 font-mono",
										children: ["Payment Ref: ", req.paymentReference]
									}),
									(req.rejectionReason || req.failureReason) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "p-2.5 rounded-lg bg-rose-500/10 border border-rose-500/25 text-[11px] text-rose-200 flex items-start gap-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleX, { className: "w-3.5 h-3.5 text-rose-400 shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: req.rejectionReason || req.failureReason })]
									}),
									req.status === "pending" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "pt-1",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											disabled: cancellingId === req.id,
											onClick: () => handleCancelPending(req.id),
											className: "px-3 py-1.5 rounded-lg bg-white/[0.07] hover:bg-white/[0.12] text-xs font-medium text-zinc-200 cursor-pointer disabled:opacity-50",
											children: cancellingId === req.id ? "Cancelling..." : "Cancel Request & Refund Balance"
										})
									})
								]
							}, req.id);
						})
					})]
				})
			]
		})]
	});
};
export { WithdrawalScreen };
