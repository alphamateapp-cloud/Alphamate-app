import React, { useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  XCircle,
  Clock,
  Coins,
  MessageCircle,
  Save,
  Search,
  User,
  ExternalLink,
} from 'lucide-react';
import {
  DEFAULT_RECHARGE_WHATSAPP_NUMBER,
  approveCoinPurchaseOrderFirestore,
  rejectCoinPurchaseOrderFirestore,
  type CoinPurchaseOrderRecord,
} from '../../services/firebase';
import {
  saveAppConfig,
  type SuperAdminAppConfig,
} from '../../services/superAdminService';
import {
  buildWhatsAppUrl,
  normalizeWhatsAppNumber,
  openExternalWhatsApp,
} from '../../services/agencySyncService';
import { formatPkr } from '../../utils/numberFormat';

interface CoinOrdersManagementModuleProps {
  orders: CoinPurchaseOrderRecord[];
  appConfig: SuperAdminAppConfig;
  adminEmail: string;
  onToast: (message: string, type?: 'success' | 'error' | 'info') => void;
}

export const CoinOrdersManagementModule: React.FC<CoinOrdersManagementModuleProps> = ({
  orders,
  appConfig,
  adminEmail,
  onToast,
}) => {
  // WhatsApp Coin Desk settings state
  const [waNumber, setWaNumber] = useState(
    appConfig.rechargeWhatsAppNumber || DEFAULT_RECHARGE_WHATSAPP_NUMBER
  );
  const [waLabel, setWaLabel] = useState(
    appConfig.rechargeWhatsAppLabel || 'Alpha Mate Official Coin Desk'
  );
  const [waNote, setWaNote] = useState(
    appConfig.rechargeWhatsAppNote ||
      'Pay to the official account shared on WhatsApp and send your payment screenshot to receive your coins.'
  );
  const [savingConfig, setSavingConfig] = useState(false);

  useEffect(() => {
    setWaNumber(appConfig.rechargeWhatsAppNumber || DEFAULT_RECHARGE_WHATSAPP_NUMBER);
    setWaLabel(appConfig.rechargeWhatsAppLabel || 'Alpha Mate Official Coin Desk');
    setWaNote(
      appConfig.rechargeWhatsAppNote ||
        'Pay to the official account shared on WhatsApp and send your payment screenshot to receive your coins.'
    );
  }, [
    appConfig.rechargeWhatsAppNumber,
    appConfig.rechargeWhatsAppLabel,
    appConfig.rechargeWhatsAppNote,
  ]);

  // Order review state
  const [statusFilter, setStatusFilter] = useState<'pending' | 'approved' | 'rejected' | 'all'>(
    'pending'
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [busyOrderId, setBusyOrderId] = useState<string | null>(null);
  const [rejectingOrderId, setRejectingOrderId] = useState<string | null>(null);
  const [rejectReason, setRejectReason] = useState('');

  const pendingCount = useMemo(
    () => orders.filter((o) => o.status === 'pending').length,
    [orders]
  );
  const approvedCount = useMemo(
    () => orders.filter((o) => o.status === 'approved').length,
    [orders]
  );
  const totalApprovedCoins = useMemo(
    () =>
      orders
        .filter((o) => o.status === 'approved')
        .reduce((sum, o) => sum + Number(o.coins || 0) + Number(o.bonusCoins || 0), 0),
    [orders]
  );

  const filteredOrders = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return orders.filter((order) => {
      if (statusFilter !== 'all' && order.status !== statusFilter) return false;
      if (q) {
        const hay = `${order.id} ${order.userDisplayName} ${order.userUniqueId} ${order.userId} ${order.totalPkr}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [orders, statusFilter, searchQuery]);

  const parsedWaInfo = useMemo(() => normalizeWhatsAppNumber(waNumber), [waNumber]);

  const handleSaveWhatsAppSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = waNumber.trim();
    if (trimmed && !normalizeWhatsAppNumber(trimmed).isValid) {
      onToast(
        'Please enter a valid WhatsApp number with country code (e.g. +923001234567).',
        'error'
      );
      return;
    }

    setSavingConfig(true);
    try {
      await saveAppConfig({
        ...appConfig,
        rechargeWhatsAppNumber: trimmed,
        rechargeWhatsAppLabel: waLabel.trim() || 'Alpha Mate Official Coin Desk',
        rechargeWhatsAppNote:
          waNote.trim() ||
          'Pay to the official account shared on WhatsApp and send your payment screenshot to receive your coins.',
      });
      onToast('Official Recharge WhatsApp contact saved live for all users.', 'success');
    } catch (err: any) {
      onToast(err?.message || 'Failed to save WhatsApp settings.', 'error');
    } finally {
      setSavingConfig(false);
    }
  };

  const handleApproveOrder = async (order: CoinPurchaseOrderRecord) => {
    setBusyOrderId(order.id);
    try {
      const res = await approveCoinPurchaseOrderFirestore(order.id, adminEmail);
      onToast(
        `Approved #${order.id.slice(-6).toUpperCase()} — ${res.creditedCoins.toLocaleString()} Coins credited to ${order.userDisplayName}.`,
        'success'
      );
    } catch (err: any) {
      onToast(err?.message || 'Could not approve coin order.', 'error');
    } finally {
      setBusyOrderId(null);
    }
  };

  const handleConfirmReject = async (order: CoinPurchaseOrderRecord) => {
    setBusyOrderId(order.id);
    try {
      await rejectCoinPurchaseOrderFirestore(
        order.id,
        rejectReason.trim() || 'Payment screenshot not verified.',
        adminEmail
      );
      onToast(`Rejected coin order #${order.id.slice(-6).toUpperCase()}.`, 'info');
      setRejectingOrderId(null);
      setRejectReason('');
    } catch (err: any) {
      onToast(err?.message || 'Could not reject coin order.', 'error');
    } finally {
      setBusyOrderId(null);
    }
  };

  return (
    <div className="space-y-4">
      {/* 1. Official WhatsApp Coin Purchase Number Config */}
      <form
        onSubmit={handleSaveWhatsAppSettings}
        className="bg-[#131822] border border-emerald-500/25 rounded-2xl p-4 space-y-3"
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shrink-0">
              <MessageCircle className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-white">
                Official Coin Purchase WhatsApp Number
              </h3>
              <p className="text-[11px] text-slate-400">
                When users tap Buy Now in Wallet, they message this WhatsApp number to pay & send their slip.
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <div>
            <label className="block text-[11px] font-medium text-slate-300 mb-1">
              WhatsApp Number (with country code)
            </label>
            <input
              type="tel"
              value={waNumber}
              onChange={(e) => setWaNumber(e.target.value)}
              placeholder="+923001234567"
              className="w-full h-11 px-3 rounded-xl bg-[#0B0E14] border border-white/[0.1] text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-emerald-500/60"
            />
            {waNumber.trim() && (
              <p
                className={`text-[10px] mt-1 ${
                  parsedWaInfo.isValid ? 'text-emerald-400' : 'text-rose-400'
                }`}
              >
                {parsedWaInfo.isValid
                  ? `Active WhatsApp link: wa.me/${parsedWaInfo.e164Digits}`
                  : 'Include country code (e.g. +923001234567)'}
              </p>
            )}
          </div>

          <div>
            <label className="block text-[11px] font-medium text-slate-300 mb-1">
              Contact Display Name
            </label>
            <input
              type="text"
              value={waLabel}
              onChange={(e) => setWaLabel(e.target.value)}
              placeholder="Alpha Mate Official Coin Desk"
              className="w-full h-11 px-3 rounded-xl bg-[#0B0E14] border border-white/[0.1] text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-emerald-500/60"
            />
          </div>
        </div>

        <div>
          <label className="block text-[11px] font-medium text-slate-300 mb-1">
            Payment Instructions Shown to Buyers
          </label>
          <textarea
            rows={2}
            value={waNote}
            onChange={(e) => setWaNote(e.target.value)}
            placeholder="Pay to the official account shared on WhatsApp and send your payment screenshot to receive your coins."
            className="w-full p-3 rounded-xl bg-[#0B0E14] border border-white/[0.1] text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-emerald-500/60 resize-none"
          />
        </div>

        <div className="flex items-center justify-between gap-2 pt-1">
          {parsedWaInfo.isValid ? (
            <button
              type="button"
              onClick={() => {
                const testUrl = buildWhatsAppUrl(
                  waNumber,
                  'Test message from Alpha Mate Super Admin Coin Desk.'
                );
                if (testUrl) openExternalWhatsApp(testUrl);
              }}
              className="h-10 px-3 rounded-xl bg-white/[0.06] text-slate-200 text-xs font-medium flex items-center gap-1.5"
            >
              <ExternalLink className="w-3.5 h-3.5" /> Test Link
            </button>
          ) : (
            <span className="text-[11px] text-amber-300">
              Not set yet — enter your WhatsApp number above.
            </span>
          )}

          <button
            type="submit"
            disabled={savingConfig}
            className="h-10 px-4 rounded-xl bg-emerald-500 text-slate-950 text-xs font-semibold flex items-center gap-1.5 active:scale-95 transition disabled:opacity-50"
          >
            <Save className="w-3.5 h-3.5" />
            {savingConfig ? 'Saving...' : 'Save WhatsApp Number'}
          </button>
        </div>
      </form>

      {/* 2. Summary Stats */}
      <div className="grid grid-cols-3 gap-2">
        <div className="bg-[#131822] border border-amber-500/20 rounded-xl p-3">
          <p className="text-[11px] text-slate-400">Pending Orders</p>
          <p className="text-xl font-bold text-amber-400 tabular-nums mt-0.5">{pendingCount}</p>
        </div>
        <div className="bg-[#131822] border border-emerald-500/20 rounded-xl p-3">
          <p className="text-[11px] text-slate-400">Approved</p>
          <p className="text-xl font-bold text-emerald-400 tabular-nums mt-0.5">{approvedCount}</p>
        </div>
        <div className="bg-[#131822] border border-white/[0.08] rounded-xl p-3">
          <p className="text-[11px] text-slate-400">Coins Credited</p>
          <p className="text-lg font-bold text-white tabular-nums mt-0.5 truncate">
            {totalApprovedCoins.toLocaleString()}
          </p>
        </div>
      </div>

      {/* 3. Filter & Search Bar */}
      <div className="bg-[#131822] border border-white/[0.08] rounded-2xl p-3 space-y-2.5">
        <div className="grid grid-cols-4 gap-1.5">
          {(['pending', 'approved', 'rejected', 'all'] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setStatusFilter(tab)}
              className={`h-9 rounded-xl text-xs font-semibold capitalize transition ${
                statusFilter === tab
                  ? 'bg-amber-500 text-slate-950'
                  : 'bg-[#0B0E14] text-slate-300 border border-white/[0.06]'
              }`}
            >
              {tab}
              {tab === 'pending' && pendingCount > 0 ? ` (${pendingCount})` : ''}
            </button>
          ))}
        </div>

        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by User ID, Name, or Order ID..."
            className="w-full h-10 pl-9 pr-3 rounded-xl bg-[#0B0E14] border border-white/[0.08] text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-amber-500/50"
          />
        </div>
      </div>

      {/* 4. Orders List */}
      <div className="space-y-2.5">
        {filteredOrders.length === 0 ? (
          <div className="bg-[#131822] border border-white/[0.08] rounded-2xl p-8 text-center text-xs text-slate-400">
            No {statusFilter === 'all' ? '' : statusFilter} coin purchase orders found.
          </div>
        ) : (
          filteredOrders.map((order) => {
            const totalCredit =
              Math.max(0, Number(order.coins || 0)) + Math.max(0, Number(order.bonusCoins || 0));
            const isBusy = busyOrderId === order.id;
            const isRejectOpen = rejectingOrderId === order.id;

            return (
              <div
                key={order.id}
                className="bg-[#131822] border border-white/[0.08] rounded-2xl p-3.5 space-y-3"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-sm font-bold text-white flex items-center gap-1 tabular-nums">
                        <Coins className="w-4 h-4 text-amber-400" />
                        {Number(order.coins || 0).toLocaleString()} Coins
                        {Number(order.bonusCoins || 0) > 0 && (
                          <span className="text-xs font-semibold text-emerald-400">
                            +{Number(order.bonusCoins).toLocaleString()} bonus
                          </span>
                        )}
                      </span>
                      <span
                        className={`px-2 py-0.5 rounded-md text-[10px] font-semibold uppercase ${
                          order.status === 'approved'
                            ? 'bg-emerald-500/15 text-emerald-300'
                            : order.status === 'rejected'
                            ? 'bg-rose-500/15 text-rose-300'
                            : 'bg-amber-500/15 text-amber-300'
                        }`}
                      >
                        {order.status}
                      </span>
                    </div>
                    <p className="text-xs text-emerald-300 font-semibold tabular-nums mt-0.5">
                      Amount: {formatPkr(Number(order.totalPkr || 0))} · Order #
                      {order.id.slice(-6).toUpperCase()}
                    </p>
                  </div>

                  <span className="text-[10px] text-slate-400 whitespace-nowrap flex items-center gap-1 shrink-0">
                    <Clock className="w-3 h-3" />
                    {order.createdAt ? new Date(order.createdAt).toLocaleString() : '—'}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2 text-[11px] bg-[#0B0E14] rounded-xl p-2.5 border border-white/[0.05]">
                  <div className="min-w-0">
                    <span className="text-slate-500 block">User</span>
                    <span className="text-white font-medium flex items-center gap-1 truncate">
                      <User className="w-3 h-3 text-slate-400 shrink-0" />
                      {order.userDisplayName}
                    </span>
                  </div>
                  <div className="min-w-0">
                    <span className="text-slate-500 block">User ID</span>
                    <span className="text-amber-300 font-semibold tabular-nums truncate block">
                      {order.userUniqueId}
                    </span>
                  </div>
                  <div className="min-w-0">
                    <span className="text-slate-500 block">Method</span>
                    <span className="text-emerald-300 font-medium capitalize">
                      {order.paymentMethod === 'whatsapp_manual'
                        ? 'WhatsApp Manual'
                        : order.paymentMethod.replace('_', ' ')}
                    </span>
                  </div>
                  <div className="min-w-0">
                    <span className="text-slate-500 block">Total Credit</span>
                    <span className="text-white font-semibold tabular-nums">
                      {totalCredit.toLocaleString()} Coins
                    </span>
                  </div>
                </div>

                {order.status === 'rejected' && order.rejectedReason && (
                  <p className="text-[11px] text-rose-300 bg-rose-500/10 border border-rose-500/20 rounded-xl px-3 py-2">
                    Rejected reason: {order.rejectedReason}
                  </p>
                )}

                {order.status === 'approved' && order.approvedBy && (
                  <p className="text-[11px] text-emerald-300/90">
                    Approved by {order.approvedBy}{' '}
                    {order.approvedAt ? `· ${new Date(order.approvedAt).toLocaleString()}` : ''}
                  </p>
                )}

                {order.status === 'pending' && (
                  <div className="space-y-2 pt-1">
                    {isRejectOpen ? (
                      <div className="space-y-2 bg-[#0B0E14] p-2.5 rounded-xl border border-rose-500/25">
                        <input
                          type="text"
                          value={rejectReason}
                          onChange={(e) => setRejectReason(e.target.value)}
                          placeholder="Reason for rejection (e.g. Payment slip not received)..."
                          className="w-full h-9 px-3 rounded-lg bg-[#131822] border border-white/[0.1] text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-rose-400/50"
                        />
                        <div className="flex items-center justify-end gap-2">
                          <button
                            type="button"
                            onClick={() => {
                              setRejectingOrderId(null);
                              setRejectReason('');
                            }}
                            className="h-9 px-3 rounded-lg bg-white/[0.06] text-slate-300 text-xs font-medium"
                          >
                            Cancel
                          </button>
                          <button
                            type="button"
                            disabled={isBusy}
                            onClick={() => handleConfirmReject(order)}
                            className="h-9 px-3.5 rounded-lg bg-rose-600 text-white text-xs font-semibold disabled:opacity-50"
                          >
                            {isBusy ? 'Rejecting...' : 'Confirm Reject'}
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="grid grid-cols-2 gap-2">
                        <button
                          type="button"
                          disabled={isBusy}
                          onClick={() => handleApproveOrder(order)}
                          className="h-10 rounded-xl bg-emerald-500 text-slate-950 text-xs font-bold flex items-center justify-center gap-1.5 active:scale-[0.98] transition disabled:opacity-50"
                        >
                          <CheckCircle2 className="w-4 h-4" />
                          {isBusy ? 'Crediting...' : `Approve & Credit ${totalCredit.toLocaleString()}`}
                        </button>
                        <button
                          type="button"
                          disabled={isBusy}
                          onClick={() => {
                            setRejectingOrderId(order.id);
                            setRejectReason('');
                          }}
                          className="h-10 rounded-xl bg-rose-500/15 border border-rose-500/30 text-rose-300 text-xs font-semibold flex items-center justify-center gap-1.5 active:scale-[0.98] transition disabled:opacity-50"
                        >
                          <XCircle className="w-4 h-4" />
                          Reject
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
