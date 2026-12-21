import React, { useCallback, useEffect, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  History,
  Lock,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
  X,
} from 'lucide-react';
import { auth } from '../../services/firebase';
import {
  executeAppSetToZero,
  FACTORY_RESET_CONFIRM_PHRASE,
  FACTORY_RESET_MASTER_EMAIL,
  fetchFactoryResetLogs,
  isFactoryResetMasterEmail,
  type FactoryResetLogEntry,
  type FactoryResetProgress,
  type FactoryResetResult,
} from '../../services/factoryResetService';

interface FactoryResetModuleProps {
  verifiedEmail: string;
  onToast: (message: string, type?: 'success' | 'error' | 'info') => void;
}

export const FactoryResetModule: React.FC<FactoryResetModuleProps> = ({
  verifiedEmail,
  onToast,
}) => {
  const activeAuthEmail = auth.currentUser?.email || verifiedEmail;
  const isAuthorizedMaster =
    isFactoryResetMasterEmail(verifiedEmail) &&
    isFactoryResetMasterEmail(activeAuthEmail) &&
    Boolean(auth.currentUser?.emailVerified);

  const [resetAgencyCoinStores, setResetAgencyCoinStores] = useState(true);
  const [reason, setReason] = useState('Official App Economy & Progression Reset to Zero');
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [confirmInput, setConfirmInput] = useState('');
  const [ackChecked, setAckChecked] = useState(false);
  const [running, setRunning] = useState(false);
  const [progress, setProgress] = useState<FactoryResetProgress | null>(null);
  const [lastResult, setLastResult] = useState<FactoryResetResult | null>(null);
  const [logs, setLogs] = useState<FactoryResetLogEntry[]>([]);
  const [loadingLogs, setLoadingLogs] = useState(false);

  const loadLogs = useCallback(async () => {
    if (!isAuthorizedMaster) return;
    setLoadingLogs(true);
    try {
      const items = await fetchFactoryResetLogs(12);
      setLogs(items);
    } catch {
      // ignore initial read errors if no logs exist yet
    } finally {
      setLoadingLogs(false);
    }
  }, [isAuthorizedMaster]);

  useEffect(() => {
    void loadLogs();
  }, [loadLogs]);

  if (!isAuthorizedMaster) {
    return (
      <div className="rounded-3xl bg-[#140C12] border border-red-500/35 p-6 text-center space-y-3">
        <div className="w-12 h-12 mx-auto rounded-2xl bg-red-500/15 border border-red-400/35 flex items-center justify-center">
          <Lock className="w-6 h-6 text-red-400" />
        </div>
        <h3 className="text-base font-extrabold text-white">Restricted Master Control</h3>
        <p className="text-xs text-white/65 max-w-md mx-auto">
          The <strong className="text-red-300">Set to Zero</strong> factory reset console is strictly
          restricted to the verified master administrator account.
        </p>
      </div>
    );
  }

  const canConfirmExecute =
    !running &&
    ackChecked &&
    confirmInput.trim() === FACTORY_RESET_CONFIRM_PHRASE;

  const handleExecuteReset = async () => {
    if (!canConfirmExecute) return;
    setRunning(true);
    setLastResult(null);
    try {
      const result = await executeAppSetToZero(
        {
          resetAgencyCoinStores,
          reason,
        },
        (p) => setProgress(p)
      );
      setLastResult(result);
      setShowConfirmModal(false);
      setConfirmInput('');
      setAckChecked(false);
      onToast(
        `Set to Zero completed: ${result.usersReset} users reset cleanly to 0.`,
        'success'
      );
      await loadLogs();
    } catch (err: any) {
      const msg = err instanceof Error ? err.message : 'Set to Zero failed.';
      onToast(msg, 'error');
    } finally {
      setRunning(false);
    }
  };

  return (
    <div className="space-y-5">
      {/* Header Banner */}
      <div className="rounded-3xl bg-gradient-to-br from-[#230E16] via-[#170C14] to-[#110D1B] border border-red-500/35 p-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="flex items-start gap-3">
            <div className="w-11 h-11 rounded-2xl bg-red-500/20 border border-red-400/40 flex items-center justify-center shrink-0">
              <ShieldAlert className="w-6 h-6 text-red-300" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-lg font-black text-white">Set to Zero — Factory Reset</h2>
                <span className="px-2 py-0.5 rounded-lg bg-red-500/20 border border-red-400/35 text-[10px] font-bold text-red-200 uppercase">
                  Master Admin Only
                </span>
              </div>
              <p className="text-xs text-white/65 mt-1">
                Authorized exclusively for verified master account:{' '}
                <strong className="text-amber-300 font-mono">{FACTORY_RESET_MASTER_EMAIL}</strong>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Clear Two-Column Scope Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="rounded-2xl bg-red-950/25 border border-red-500/30 p-4 space-y-2.5">
          <h3 className="text-xs font-extrabold uppercase tracking-wider text-red-300 flex items-center gap-1.5">
            <RotateCcw className="w-4 h-4" />
            What Will Be Reset To ZERO (0)
          </h3>
          <ul className="space-y-1.5 text-xs text-white/80">
            <li>• Every user&apos;s Gifting Wallet Coins → <strong>0</strong></li>
            <li>• Every user&apos;s Earnings Wallet Diamonds &amp; Held Diamonds → <strong>0</strong></li>
            <li>• Store Coins, Owned Store Items &amp; Equipped Frames/Rides → <strong>Cleared / 0</strong></li>
            <li>• User Levels, XP &amp; Total Coins Spent → <strong>0</strong></li>
            <li>• VIP &amp; Super VIP (SVIP) Tiers &amp; Expiry → <strong>0 / Inactive</strong></li>
            <li>• All User Badges &amp; Badge Stats Progress → <strong>Cleared / 0</strong></li>
            <li>• Overall Global Ranking System (Hourly, Daily, Weekly &amp; Monthly — Hosts &amp; Gifters, Party &amp; Live) → <strong>Cleared / 0</strong></li>
            {resetAgencyCoinStores && (
              <li>• Coin Store / Official Agency Coin Stock Balances → <strong>0</strong></li>
            )}
          </ul>
        </div>

        <div className="rounded-2xl bg-emerald-950/20 border border-emerald-500/30 p-4 space-y-2.5">
          <h3 className="text-xs font-extrabold uppercase tracking-wider text-emerald-300 flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4" />
            100% Preserved (Never Deleted)
          </h3>
          <ul className="space-y-1.5 text-xs text-white/80">
            <li>• User Display Names &amp; Usernames</li>
            <li>• Unique User IDs (<span className="font-mono text-emerald-200">AM_...</span>) &amp; Firebase Auth UIDs</li>
            <li>• Bio, Profile Photos, Cover Images, Gender &amp; DOB</li>
            <li>• Registered Emails &amp; Login Credentials</li>
            <li>• Follower / Following Relationships</li>
            <li>• App Configuration, Gift Catalog &amp; RTC Usage History</li>
          </ul>
        </div>
      </div>

      {/* Execution Controls */}
      <div className="rounded-3xl bg-[#10101D] border border-white/10 p-5 space-y-4">
        <div className="space-y-3">
          <label className="flex items-start gap-2.5 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={resetAgencyCoinStores}
              onChange={(e) => setResetAgencyCoinStores(e.target.checked)}
              disabled={running}
              className="mt-0.5 rounded border-white/25 bg-black/40 text-red-500 focus:ring-red-500"
            />
            <span className="text-xs text-white/80">
              Also reset all <strong>Coin Seller / Store Agency Stock Balances</strong> to 0
              <span className="block text-[11px] text-white/45">
                Ensures zero remaining coins in agency coin stores as well as personal user wallets.
              </span>
            </span>
          </label>

          <div>
            <label className="block text-[11px] font-bold text-white/65 mb-1">
              Audit Reason (Logged in Factory Reset History)
            </label>
            <input
              type="text"
              value={reason}
              maxLength={250}
              disabled={running}
              onChange={(e) => setReason(e.target.value)}
              placeholder="Reason for resetting app economy & progression to zero"
              className="w-full px-3.5 py-2.5 rounded-xl bg-black/40 border border-white/15 text-xs text-white focus:outline-none focus:border-red-400"
            />
          </div>
        </div>

        {/* Live Progress Display */}
        {running && progress && (
          <div className="rounded-2xl bg-amber-500/10 border border-amber-400/30 p-4 space-y-2.5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-amber-200">{progress.message}</span>
              <span className="font-mono font-bold text-amber-300">{progress.percent}%</span>
            </div>
            <div className="w-full h-2 rounded-full bg-black/40 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-red-500 via-amber-400 to-emerald-400 transition-all duration-300"
                style={{ width: `${progress.percent}%` }}
              />
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px] text-white/70 pt-1">
              <div>Users: <strong className="text-white">{progress.usersReset}</strong></div>
              <div>Badge Stats: <strong className="text-white">{progress.badgeStatsReset}</strong></div>
              <div>Leaderboards: <strong className="text-white">{progress.leaderboardsCleared}</strong></div>
              <div>Coin Stores: <strong className="text-white">{progress.agenciesReset}</strong></div>
            </div>
          </div>
        )}

        {/* Last Execution Summary */}
        {lastResult && !running && (
          <div className="rounded-2xl bg-emerald-500/15 border border-emerald-400/35 p-4 flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-emerald-300 shrink-0 mt-0.5" />
            <div className="text-xs text-emerald-100 space-y-1">
              <div className="font-extrabold">Set to Zero Completed Successfully</div>
              <div className="text-emerald-200/80">
                Reset <strong>{lastResult.usersReset}</strong> users,{' '}
                <strong>{lastResult.badgeStatsReset}</strong> badge records,{' '}
                <strong>{lastResult.leaderboardsCleared}</strong> leaderboard entries, and{' '}
                <strong>{lastResult.agenciesReset}</strong> coin stores to 0. All user profiles,
                names, unique IDs, and bios were safely preserved.
              </div>
            </div>
          </div>
        )}

        <div className="pt-1 flex justify-end">
          <button
            type="button"
            disabled={running}
            onClick={() => {
              setConfirmInput('');
              setAckChecked(false);
              setShowConfirmModal(true);
            }}
            className="px-5 py-3 rounded-2xl bg-gradient-to-r from-red-600 to-rose-700 hover:brightness-110 border border-red-400/40 text-xs font-black text-white flex items-center gap-2 shadow-lg shadow-red-900/30 transition disabled:opacity-50"
          >
            <AlertTriangle className="w-4 h-4" />
            {running ? 'Resetting App Data to Zero...' : 'Open Set-to-Zero Confirmation'}
          </button>
        </div>
      </div>

      {/* Audit History */}
      <div className="rounded-3xl bg-[#10101D] border border-white/10 p-5 space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-extrabold uppercase tracking-wider text-white/80 flex items-center gap-1.5">
            <History className="w-4 h-4 text-amber-300" />
            Factory Reset Audit Log
          </h3>
          <span className="text-[11px] text-white/45">{logs.length} record{logs.length === 1 ? '' : 's'}</span>
        </div>

        {loadingLogs ? (
          <p className="text-xs text-white/50 py-3">Loading reset history...</p>
        ) : logs.length === 0 ? (
          <p className="text-xs text-white/45 py-3">No Set-to-Zero factory resets have been executed yet.</p>
        ) : (
          <div className="space-y-2">
            {logs.map((entry) => (
              <div
                key={entry.id}
                className="rounded-2xl bg-white/[0.03] border border-white/10 p-3 flex flex-wrap items-center justify-between gap-2 text-xs"
              >
                <div>
                  <div className="font-bold text-white">{entry.reason || 'Set to Zero Reset'}</div>
                  <div className="text-[11px] text-white/50 mt-0.5">
                    By <span className="text-amber-300 font-mono">{entry.operatorEmail}</span> •{' '}
                    {entry.createdAt ? new Date(entry.createdAt).toLocaleString() : ''}
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold">
                  <span className="px-2 py-0.5 rounded-lg bg-red-500/15 text-red-200">
                    {entry.usersReset} Users
                  </span>
                  <span className="px-2 py-0.5 rounded-lg bg-violet-500/15 text-violet-200">
                    {entry.badgeStatsReset} Badges
                  </span>
                  <span className="px-2 py-0.5 rounded-lg bg-cyan-500/15 text-cyan-200">
                    {entry.leaderboardsCleared} LB
                  </span>
                  <span className="px-2 py-0.5 rounded-lg bg-amber-500/15 text-amber-200">
                    {entry.agenciesReset} Stores
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* High-Safety Confirmation Modal */}
      {showConfirmModal && (
        <div className="fixed inset-0 z-[120] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-md rounded-3xl bg-[#150E19] border border-red-500/45 p-5 space-y-4 shadow-2xl">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-2xl bg-red-500/20 border border-red-400/40 flex items-center justify-center">
                  <AlertTriangle className="w-5 h-5 text-red-400" />
                </div>
                <div>
                  <h3 className="text-sm font-black text-white">Confirm App-Wide Set to Zero</h3>
                  <p className="text-[11px] text-red-200/80">This action cannot be undone</p>
                </div>
              </div>
              <button
                type="button"
                disabled={running}
                onClick={() => setShowConfirmModal(false)}
                className="p-1.5 rounded-xl bg-white/5 hover:bg-white/10 text-white/70"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="rounded-2xl bg-red-500/10 border border-red-400/25 p-3 text-xs text-red-100 space-y-1">
              <p>
                All users&apos; <strong>wallets, earnings diamonds, store coins/items, levels, VIP, Super VIP, badges, and leaderboards</strong> will be reset to <strong>0</strong>.
              </p>
              <p className="text-emerald-200">
                Usernames, Unique IDs, names, avatars, bios, and accounts will remain untouched.
              </p>
            </div>

            <label className="flex items-start gap-2 cursor-pointer text-xs text-white/80">
              <input
                type="checkbox"
                checked={ackChecked}
                disabled={running}
                onChange={(e) => setAckChecked(e.target.checked)}
                className="mt-0.5 rounded border-white/30 bg-black/40 text-red-500"
              />
              <span>
                I confirm that I am authorized as <strong>{FACTORY_RESET_MASTER_EMAIL}</strong> and want to reset all app coins, levels, VIP/SVIP, and badges to zero.
              </span>
            </label>

            <div>
              <label className="block text-[11px] font-bold text-white/70 mb-1">
                Type <span className="font-mono text-red-300">{FACTORY_RESET_CONFIRM_PHRASE}</span> to confirm:
              </label>
              <input
                type="text"
                value={confirmInput}
                disabled={running}
                onChange={(e) => setConfirmInput(e.target.value)}
                placeholder={FACTORY_RESET_CONFIRM_PHRASE}
                className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-red-400/35 text-xs font-mono text-white focus:outline-none focus:border-red-400"
              />
            </div>

            <div className="flex items-center justify-end gap-2 pt-1">
              <button
                type="button"
                disabled={running}
                onClick={() => setShowConfirmModal(false)}
                className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-xs font-bold text-white/75"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={!canConfirmExecute}
                onClick={() => void handleExecuteReset()}
                className="px-4 py-2 rounded-xl bg-red-600 hover:bg-red-500 text-xs font-black text-white transition disabled:opacity-35"
              >
                {running ? 'Resetting...' : 'Execute Set to Zero'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
