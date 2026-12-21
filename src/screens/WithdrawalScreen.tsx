import React, { useMemo, useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  Clock,
  Loader2,
  Lock,
  ShieldCheck,
  XCircle,
} from 'lucide-react';
import {
  calculateDiamondValuePkr,
  cancelMyPendingWithdrawal,
  DIAMOND_RATE_PKR,
  formatPkr,
  getWithdrawalStatusMeta,
  KYC_REQUIRED_WITHDRAWAL_MESSAGE,
  MIN_WITHDRAWAL_DIAMONDS,
  MIN_WITHDRAWAL_PKR,
  submitWithdrawalRequest,
  WITHDRAWAL_METHOD_LABELS,
} from '../services/withdrawalService';
import { calculateDiamondsFromPkr } from '../utils/numberFormat';
import { getKycStatusMeta } from '../services/kycService';
import type { WithdrawalMethod } from '../types';

export const WithdrawalScreen: React.FC = () => {
  const {
    currentUser,
    diamonds,
    heldDiamonds,
    userKyc,
    myWithdrawals,
    syncWalletHoldState,
    navigateBack,
    setCurrentScreen,
  } = useApp();

  const effectiveKycStatus = userKyc?.status || currentUser.kycStatus || 'not_verified';
  const isKycApproved = effectiveKycStatus === 'approved';
  const kycMeta = getKycStatusMeta(effectiveKycStatus);

  const savedMethods = currentUser.savedPaymentMethods || [];
  const defaultSaved = savedMethods.find((m) => m.isDefault) || savedMethods[0] || null;

  const [amountDiamondsInput, setAmountDiamondsInput] = useState<string>(
    String(MIN_WITHDRAWAL_DIAMONDS)
  );
  const [paymentMethod, setPaymentMethod] = useState<WithdrawalMethod>(
    defaultSaved?.method || 'jazzcash'
  );
  const [accountTitle, setAccountTitle] = useState(
    defaultSaved?.accountTitle || currentUser.displayName || ''
  );
  const [accountNumber, setAccountNumber] = useState(defaultSaved?.accountNumber || '');
  const [bankName, setBankName] = useState(defaultSaved?.bankName || '');

  const [submitting, setSubmitting] = useState(false);
  const [cancellingId, setCancellingId] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const pendingDiamondsFromRequests = useMemo(
    () =>
      myWithdrawals
        .filter((w) => ['pending', 'approved', 'processing'].includes(w.status))
        .reduce((sum, w) => sum + Math.max(0, Math.floor(Number(w.amountDiamonds || 0))), 0),
    [myWithdrawals]
  );
  const effectiveHeldDiamonds = Math.max(
    Math.max(0, Math.floor(Number(heldDiamonds || 0))),
    pendingDiamondsFromRequests
  );
  const totalDiamondsBalance = Math.max(0, diamonds) + effectiveHeldDiamonds;
  const availablePkr = calculateDiamondValuePkr(diamonds);
  const totalPkr = calculateDiamondValuePkr(totalDiamondsBalance);
  const pendingPkr = calculateDiamondValuePkr(effectiveHeldDiamonds);
  const totalPaidPkr = useMemo(() => {
    const fromHistory = myWithdrawals
      .filter((w) => w.status === 'paid')
      .reduce((sum, w) => sum + Number(w.amountPkr || 0), 0);
    return Math.max(fromHistory, Number(currentUser.totalWithdrawnPkr || 0));
  }, [myWithdrawals, currentUser.totalWithdrawnPkr]);

  const parsedDiamonds = Math.max(0, Math.floor(Number(amountDiamondsInput) || 0));
  const calculatedPkr = calculateDiamondValuePkr(parsedDiamonds);

  const applySavedMethod = (pmId: string) => {
    const matched = savedMethods.find((m) => m.id === pmId);
    if (!matched) return;
    setPaymentMethod(matched.method);
    setAccountTitle(matched.accountTitle);
    setAccountNumber(matched.accountNumber);
    setBankName(matched.bankName || '');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);

    if (!isKycApproved) {
      setErrorMsg(KYC_REQUIRED_WITHDRAWAL_MESSAGE);
      return;
    }
    if (parsedDiamonds < MIN_WITHDRAWAL_DIAMONDS) {
      setErrorMsg(
        `Minimum withdrawal is ${MIN_WITHDRAWAL_DIAMONDS.toLocaleString()} Diamonds (${formatPkr(MIN_WITHDRAWAL_PKR)} PKR).`
      );
      return;
    }
    if (parsedDiamonds > diamonds) {
      setErrorMsg(
        `Insufficient available balance. Available: ${diamonds.toLocaleString()} 💎 (${formatPkr(availablePkr)})${
          effectiveHeldDiamonds > 0 ? ` · ${effectiveHeldDiamonds.toLocaleString()} 💎 on hold` : ''
        }.`
      );
      return;
    }
    if (accountTitle.trim().length < 2) {
      setErrorMsg('Please enter the valid account holder name.');
      return;
    }
    if (accountNumber.trim().length < 8) {
      setErrorMsg('Please enter a valid account number or IBAN.');
      return;
    }
    if (paymentMethod === 'bank_transfer' && bankName.trim().length < 2) {
      setErrorMsg('Please enter your bank name.');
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
        bankName: paymentMethod === 'bank_transfer' ? bankName.trim() : '',
      });
      syncWalletHoldState(created.nextDiamonds, created.nextHeldDiamonds);
      setSuccessMsg(
        `Withdrawal ${created.id} (${parsedDiamonds.toLocaleString()} 💎 = ${formatPkr(
          created.amountPkr
        )}) submitted. These diamonds are now locked on hold and cannot be exchanged while pending.`
      );
      setAmountDiamondsInput(String(MIN_WITHDRAWAL_DIAMONDS));
    } catch (err: any) {
      setErrorMsg(err?.message || 'Unable to submit withdrawal request right now.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleCancelPending = async (requestId: string) => {
    setErrorMsg(null);
    setSuccessMsg(null);
    setCancellingId(requestId);
    try {
      const res = await cancelMyPendingWithdrawal(requestId);
      syncWalletHoldState(res.nextDiamonds, res.nextHeldDiamonds);
      setSuccessMsg(
        `Pending withdrawal cancelled — ${res.refundedDiamonds.toLocaleString()} 💎 (${formatPkr(
          calculateDiamondValuePkr(res.refundedDiamonds)
        )}) returned to your Available balance for exchange or withdrawal.`
      );
    } catch (err: any) {
      setErrorMsg(err?.message || 'Unable to cancel this request.');
    } finally {
      setCancellingId(null);
    }
  };

  return (
    <div className="w-full h-full min-h-0 flex flex-col bg-[#09070F] text-white">
      <header className="shrink-0 sticky top-0 z-20 bg-[#09070F]/95 backdrop-blur-md border-b border-white/[0.07] px-3 h-14 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={navigateBack}
            aria-label="Go back"
            className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-white/[0.07] cursor-pointer"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="text-[17px] font-bold tracking-tight">Withdraw Funds</h1>
        </div>
        <button
          type="button"
          onClick={() => setCurrentScreen('kyc_verification')}
          className={`px-2.5 py-1 rounded-md text-[10px] font-bold tracking-wider border cursor-pointer ${kycMeta.bgClass} ${kycMeta.borderClass} ${kycMeta.colorClass}`}
        >
          KYC: {kycMeta.shortLabel.toUpperCase()}
        </button>
      </header>

      <div className="flex-1 overflow-y-auto overscroll-contain p-4 space-y-5 pb-12">
        {/* Financial Summary Grid (Tabular Numerals · Exact Rs. 2.50 / Diamond) */}
        <div className="grid grid-cols-2 gap-3">
          <div className="p-3.5 rounded-2xl bg-[#120D22] border border-white/[0.08]">
            <p className="text-[11px] text-zinc-400">Available (Withdraw / Exchange)</p>
            <p className="text-lg font-bold font-mono tabular-nums text-emerald-400 mt-1">
              {formatPkr(availablePkr)}
            </p>
            <p className="text-[11px] font-mono tabular-nums text-zinc-400">
              {diamonds.toLocaleString()} 💎
            </p>
          </div>

          <div className="p-3.5 rounded-2xl bg-[#120D22] border border-white/[0.08]">
            <p className="text-[11px] text-zinc-400">Total Earnings Balance</p>
            <p className="text-lg font-bold font-mono tabular-nums text-white mt-1">
              {formatPkr(totalPkr)}
            </p>
            <p className="text-[11px] font-mono tabular-nums text-zinc-400">
              {totalDiamondsBalance.toLocaleString()} 💎
            </p>
          </div>

          <div className="p-3.5 rounded-2xl bg-[#120D22] border border-amber-500/25">
            <p className="text-[11px] text-amber-300">On Hold (Non-Exchangeable)</p>
            <p className="text-base font-bold font-mono tabular-nums text-amber-400 mt-1">
              {formatPkr(pendingPkr)}
            </p>
            <p className="text-[11px] font-mono tabular-nums text-zinc-400">
              {effectiveHeldDiamonds.toLocaleString()} 💎 locked
            </p>
          </div>

          <div className="p-3.5 rounded-2xl bg-[#120D22] border border-white/[0.08]">
            <p className="text-[11px] text-zinc-400">Successfully Withdrawn</p>
            <p className="text-base font-bold font-mono tabular-nums text-sky-400 mt-1">
              {formatPkr(totalPaidPkr)}
            </p>
            <p className="text-[11px] text-zinc-400">
              Min: {MIN_WITHDRAWAL_DIAMONDS} 💎 ({formatPkr(MIN_WITHDRAWAL_PKR)})
            </p>
          </div>
        </div>

        {/* MANDATORY KYC RESTRICTION BLOCK */}
        {!isKycApproved ? (
          <div className="p-5 rounded-2xl bg-amber-500/10 border border-amber-500/35 space-y-4">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-500/20 flex items-center justify-center shrink-0">
                <Lock className="w-5 h-5 text-amber-400" />
              </div>
              <div className="space-y-1">
                <h2 className="text-sm font-bold text-amber-300">
                  KYC Verification Required
                </h2>
                <p className="text-xs text-zinc-200 leading-relaxed">
                  {KYC_REQUIRED_WITHDRAWAL_MESSAGE}
                </p>
                <p className="text-[11px] text-zinc-400 pt-1">
                  Current KYC Status:{' '}
                  <span className={`font-semibold ${kycMeta.colorClass}`}>{kycMeta.label}</span>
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
        ) : (
          /* KYC APPROVED — FULL WITHDRAWAL FORM */
          <form
            onSubmit={handleSubmit}
            className="rounded-2xl bg-[#120D22] border border-white/[0.08] p-4 space-y-4"
          >
            <div className="flex items-center justify-between gap-2 pb-2 border-b border-white/[0.06]">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span className="text-xs font-bold text-white">New Withdrawal Request</span>
              </div>
              <span className="text-[11px] font-mono text-emerald-400">
                1 💎 = Rs. {DIAMOND_RATE_PKR.toFixed(2)}
              </span>
            </div>

            {savedMethods.length > 0 && (
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-zinc-400">Saved Payment Accounts</label>
                <div className="flex gap-2 overflow-x-auto pb-1">
                  {savedMethods.map((pm) => (
                    <button
                      key={pm.id}
                      type="button"
                      onClick={() => applySavedMethod(pm.id)}
                      className="shrink-0 px-3 py-2 rounded-xl bg-white/[0.05] hover:bg-white/[0.09] border border-white/10 text-left cursor-pointer"
                    >
                      <p className="text-xs font-semibold text-white">{pm.label}</p>
                      <p className="text-[10px] text-zinc-400">{pm.accountTitle}</p>
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-xs font-medium text-zinc-300">Withdrawal Amount (Diamonds ↔ PKR)</label>
                <button
                  type="button"
                  onClick={() => setAmountDiamondsInput(String(diamonds))}
                  className="text-[11px] font-semibold text-violet-300 hover:text-violet-200 cursor-pointer"
                >
                  Max ({diamonds.toLocaleString()} 💎)
                </button>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <span className="text-[10px] text-zinc-400 block mb-1">Diamonds (💎)</span>
                  <input
                    type="number"
                    min={MIN_WITHDRAWAL_DIAMONDS}
                    max={Math.max(MIN_WITHDRAWAL_DIAMONDS, diamonds)}
                    value={amountDiamondsInput}
                    onChange={(e) => setAmountDiamondsInput(e.target.value)}
                    className="w-full h-11 px-3.5 rounded-xl bg-white/[0.05] border border-white/10 text-sm font-mono tabular-nums font-bold text-white focus:border-violet-400 focus:outline-none"
                  />
                </div>
                <div>
                  <span className="text-[10px] text-zinc-400 block mb-1">PKR Payout (@ Rs. 2.50)</span>
                  <div className="relative">
                    <span className="text-xs font-mono font-bold text-emerald-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none">
                      Rs.
                    </span>
                    <input
                      type="number"
                      min={MIN_WITHDRAWAL_PKR}
                      step={25}
                      value={calculatedPkr || ''}
                      onChange={(e) => {
                        const rawPkr = Number(e.target.value);
                        setAmountDiamondsInput(rawPkr > 0 ? String(calculateDiamondsFromPkr(rawPkr)) : '');
                      }}
                      className="w-full h-11 pl-9 pr-3 rounded-xl bg-emerald-500/10 border border-emerald-500/35 text-sm font-mono tabular-nums font-bold text-emerald-300 focus:border-emerald-400 focus:outline-none"
                    />
                  </div>
                </div>
              </div>
              <div className="px-3 py-2 rounded-xl bg-black/40 border border-white/[0.08] flex items-center justify-between text-[11px] font-mono tabular-nums">
                <span className="text-zinc-300">
                  {parsedDiamonds.toLocaleString()} 💎 × Rs. {DIAMOND_RATE_PKR.toFixed(2)}
                </span>
                <span className="font-bold text-emerald-400">= {formatPkr(calculatedPkr)}</span>
              </div>
              <div className="grid grid-cols-4 gap-2 pt-0.5">
                {[400, 1000, 2000, 5000].map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => setAmountDiamondsInput(String(preset))}
                    className={`py-1.5 px-1 rounded-xl font-mono font-semibold border cursor-pointer flex flex-col items-center leading-tight ${
                      parsedDiamonds === preset
                        ? 'bg-violet-600/25 border-violet-400 text-white'
                        : 'bg-white/[0.03] border-white/10 text-zinc-300'
                    }`}
                  >
                    <span className="text-[11px]">{preset.toLocaleString()} 💎</span>
                    <span className="text-[9.5px] text-emerald-400 mt-0.5">
                      {formatPkr(calculateDiamondValuePkr(preset))}
                    </span>
                  </button>
                ))}
              </div>
              <p className="text-[11px] text-zinc-400 leading-relaxed pt-0.5">
                Withdrawn diamonds are immediately locked <strong className="text-amber-300">On Hold</strong> and cannot
                be exchanged while pending. Remaining available diamonds stay exchangeable; rejected or cancelled
                requests automatically restore your balance.
              </p>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-medium text-zinc-300">Withdrawal Method</label>
              <div className="grid grid-cols-3 gap-2">
                {(['jazzcash', 'easypaisa', 'bank_transfer'] as WithdrawalMethod[]).map((method) => (
                  <button
                    key={method}
                    type="button"
                    onClick={() => setPaymentMethod(method)}
                    className={`h-10 rounded-xl text-xs font-semibold border cursor-pointer ${
                      paymentMethod === method
                        ? 'bg-violet-600/25 border-violet-400 text-white'
                        : 'bg-white/[0.03] border-white/10 text-zinc-400'
                    }`}
                  >
                    {WITHDRAWAL_METHOD_LABELS[method]}
                  </button>
                ))}
              </div>
            </div>

            {paymentMethod === 'bank_transfer' && (
              <div className="space-y-1">
                <label className="text-xs font-medium text-zinc-300">Bank Name *</label>
                <input
                  type="text"
                  value={bankName}
                  onChange={(e) => setBankName(e.target.value)}
                  placeholder="e.g., Meezan Bank, HBL, UBL, Alfalah"
                  required
                  className="w-full h-11 px-3.5 rounded-xl bg-white/[0.05] border border-white/10 text-sm text-white focus:border-violet-400 focus:outline-none"
                />
              </div>
            )}

            <div className="space-y-1">
              <label className="text-xs font-medium text-zinc-300">Account Holder Name *</label>
              <input
                type="text"
                value={accountTitle}
                onChange={(e) => setAccountTitle(e.target.value)}
                placeholder="Account title matching your KYC name"
                required
                className="w-full h-11 px-3.5 rounded-xl bg-white/[0.05] border border-white/10 text-sm text-white focus:border-violet-400 focus:outline-none"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-medium text-zinc-300">
                {paymentMethod === 'bank_transfer'
                  ? 'Account Number / IBAN *'
                  : `${WITHDRAWAL_METHOD_LABELS[paymentMethod]} Mobile Number *`}
              </label>
              <input
                type="text"
                value={accountNumber}
                onChange={(e) => setAccountNumber(e.target.value)}
                placeholder={
                  paymentMethod === 'bank_transfer' ? 'PK00XXXX0000000000000000' : '03XX-XXXXXXX'
                }
                required
                className="w-full h-11 px-3.5 rounded-xl bg-white/[0.05] border border-white/10 text-sm font-mono text-white focus:border-violet-400 focus:outline-none"
              />
            </div>

            {errorMsg && (
              <div className="p-3 rounded-xl bg-rose-500/15 border border-rose-500/35 text-xs text-rose-200 flex items-start gap-2">
                <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                <span>{errorMsg}</span>
              </div>
            )}

            {successMsg && (
              <div className="p-3 rounded-xl bg-emerald-500/15 border border-emerald-500/35 text-xs text-emerald-200 flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>{successMsg}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={submitting || diamonds < MIN_WITHDRAWAL_DIAMONDS}
              className="w-full h-12 rounded-xl bg-gradient-to-r from-[#7928CA] to-[#EC4899] text-white text-sm font-bold shadow-lg shadow-purple-900/30 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
            >
              {submitting && <Loader2 className="w-4 h-4 animate-spin" />}
              <span>
                {submitting
                  ? 'Submitting Request...'
                  : `Request Withdrawal • ${formatPkr(calculatedPkr)}`}
              </span>
            </button>
          </form>
        )}

        {/* Complete Withdrawal History */}
        <div className="rounded-2xl bg-[#120D22] border border-white/[0.08] overflow-hidden">
          <div className="px-4 py-3 border-b border-white/[0.06] flex items-center justify-between">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
              Withdrawal History
            </h3>
            <span className="text-[11px] font-mono text-zinc-500">
              {myWithdrawals.length} requests
            </span>
          </div>

          {myWithdrawals.length === 0 ? (
            <div className="py-10 px-4 text-center space-y-1.5">
              <Clock className="w-6 h-6 text-zinc-600 mx-auto" />
              <p className="text-xs font-medium text-zinc-400">No withdrawal requests yet.</p>
            </div>
          ) : (
            <div className="divide-y divide-white/[0.06]">
              {myWithdrawals.map((req) => {
                const st = getWithdrawalStatusMeta(req.status);
                return (
                  <div key={req.id} className="p-4 space-y-2">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-sm font-bold font-mono tabular-nums text-white">
                          {formatPkr(Number(req.amountPkr || calculateDiamondValuePkr(Number(req.amountDiamonds || 0))))}
                          <span className="text-xs font-normal text-zinc-400 ml-1.5">
                            ({Number(req.amountDiamonds || 0).toLocaleString()} 💎)
                          </span>
                        </p>
                        <p className="text-xs text-zinc-400 mt-0.5">
                          {WITHDRAWAL_METHOD_LABELS[req.paymentMethod]}
                          {req.bankName ? ` · ${req.bankName}` : ''} · {req.maskedAccountNumber}
                        </p>
                      </div>
                      <span
                        className={`px-2 py-0.5 rounded-md text-[10px] font-bold tracking-wider border ${st.bgClass} ${st.borderClass} ${st.colorClass}`}
                      >
                        {st.label}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-zinc-500">
                      <span className="font-mono">{req.id}</span>
                      <span>{new Date(req.createdAt).toLocaleString()}</span>
                    </div>

                    {req.paymentReference && (
                      <p className="text-[11px] text-emerald-400 font-mono">
                        Payment Ref: {req.paymentReference}
                      </p>
                    )}

                    {(req.rejectionReason || req.failureReason) && (
                      <div className="p-2.5 rounded-lg bg-rose-500/10 border border-rose-500/25 text-[11px] text-rose-200 flex items-start gap-1.5">
                        <XCircle className="w-3.5 h-3.5 text-rose-400 shrink-0 mt-0.5" />
                        <span>{req.rejectionReason || req.failureReason}</span>
                      </div>
                    )}

                    {req.status === 'pending' && (
                      <div className="pt-1">
                        <button
                          type="button"
                          disabled={cancellingId === req.id}
                          onClick={() => handleCancelPending(req.id)}
                          className="px-3 py-1.5 rounded-lg bg-white/[0.07] hover:bg-white/[0.12] text-xs font-medium text-zinc-200 cursor-pointer disabled:opacity-50"
                        >
                          {cancellingId === req.id ? 'Cancelling...' : 'Cancel Request & Refund Balance'}
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
