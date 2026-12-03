import React, { useEffect, useState } from 'react';
import { Gift, X, Coins, Sparkles, Clock, Trophy, Users } from 'lucide-react';
import {
  claimPartyGiftBoxFirestore,
  createPartyGiftBoxFirestore,
  PartyGiftBox,
} from '../../services/giftBoxService';
import { formatGiftNumber } from '../../utils/numberFormat';

interface PartyGiftBoxModalProps {
  isOpen: boolean;
  onClose: () => void;
  roomId: string;
  currentUserId: string;
  currentUserName: string;
  currentUserAvatar?: string;
  currentCoins: number;
  activeBoxes: PartyGiftBox[];
  onBoxDropped?: (res: {
    box: PartyGiftBox;
    senderNextCoins: number;
    senderNextLevel: number;
    senderNextVipTier: number;
    senderNextTotalCoinsSpent: number;
  }) => void;
  onBoxClaimed?: (res: { wonCoins: number; nextBalance: number; box: PartyGiftBox }) => void;
}

const PRESET_COIN_AMOUNTS = [100, 500, 1000, 5000];
const PRESET_WINNERS = [3, 5, 10, 15];

export const PartyGiftBoxModal: React.FC<PartyGiftBoxModalProps> = ({
  isOpen,
  onClose,
  roomId,
  currentUserId,
  currentUserName,
  currentUserAvatar,
  currentCoins,
  activeBoxes,
  onBoxDropped,
  onBoxClaimed,
}) => {
  const [tab, setTab] = useState<'active' | 'drop'>('active');
  const [totalCoins, setTotalCoins] = useState<number>(500);
  const [maxWinners, setMaxWinners] = useState<number>(5);
  const [message, setMessage] = useState<string>('Tap fast to grab lucky coins! 🎁');
  const [isBusy, setIsBusy] = useState(false);
  const [claimingId, setClaimingId] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [nowMs, setNowMs] = useState<number>(Date.now());

  useEffect(() => {
    if (!isOpen) return;
    const t = setInterval(() => setNowMs(Date.now()), 1000);
    return () => clearInterval(t);
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const hasOpen = activeBoxes.some(
      (b) => b.status === 'active' && b.remainingCoins > 0 && b.expiresAtMs > Date.now()
    );
    setTab(hasOpen ? 'active' : 'drop');
    setErrorMsg(null);
    setSuccessMsg(null);
  }, [isOpen]);

  if (!isOpen) return null;

  const handleDropBox = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);

    if (totalCoins < 50) {
      setErrorMsg('Minimum Gift Box amount is 50 Coins.');
      return;
    }
    if (totalCoins > currentCoins) {
      setErrorMsg(`Not enough coins! You have ${formatGiftNumber(currentCoins)} Coins.`);
      return;
    }

    setIsBusy(true);
    try {
      const res = await createPartyGiftBoxFirestore({
        roomId,
        creatorName: currentUserName,
        creatorAvatar: currentUserAvatar,
        totalCoins,
        maxWinners,
        durationSec: 90,
        message,
      });
      onBoxDropped?.(res);
      setSuccessMsg(
        `Gift Box (${formatGiftNumber(totalCoins)} Coins) dropped! Everyone in the room can tap to claim!`
      );
      setTab('active');
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Could not drop Gift Box.');
    } finally {
      setIsBusy(false);
    }
  };

  const handleClaimBox = async (box: PartyGiftBox) => {
    setErrorMsg(null);
    setSuccessMsg(null);
    setClaimingId(box.id);
    try {
      const res = await claimPartyGiftBoxFirestore({
        roomId,
        boxId: box.id,
        claimerName: currentUserName,
        claimerAvatar: currentUserAvatar,
      });
      onBoxClaimed?.({ ...res, box });
      setSuccessMsg(`🎉 You won +${formatGiftNumber(res.wonCoins)} Coins from ${box.creatorName}'s Gift Box!`);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Could not claim Gift Box.');
    } finally {
      setClaimingId(null);
    }
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-end sm:items-center justify-center p-0 sm:p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md max-h-[88dvh] rounded-t-3xl sm:rounded-3xl bg-gradient-to-b from-[#231040] via-[#140A26] to-[#0A0515] border border-amber-400/40 shadow-2xl flex flex-col overflow-hidden text-white"
      >
        {/* Header */}
        <div className="px-4 py-3.5 border-b border-white/10 flex items-center justify-between gap-2 shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-amber-400 via-orange-500 to-pink-500 flex items-center justify-center shadow-lg">
              <Gift className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="text-sm font-black text-white">Lucky Gift Box</h3>
              <p className="text-[10.5px] text-amber-200/80">
                Wallet: {formatGiftNumber(currentCoins)} Coins • Counts toward Level & VIP
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Tabs */}
        <div className="px-4 pt-3 pb-2 grid grid-cols-2 gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => setTab('active')}
            className={`h-9 rounded-xl text-xs font-black cursor-pointer ${
              tab === 'active'
                ? 'bg-gradient-to-r from-amber-400 to-orange-500 text-black'
                : 'bg-white/5 text-zinc-300 hover:bg-white/10'
            }`}
          >
            Room Boxes ({activeBoxes.length})
          </button>
          <button
            type="button"
            onClick={() => setTab('drop')}
            className={`h-9 rounded-xl text-xs font-black cursor-pointer ${
              tab === 'drop'
                ? 'bg-gradient-to-r from-[#7928CA] to-[#EC4899] text-white'
                : 'bg-white/5 text-zinc-300 hover:bg-white/10'
            }`}
          >
            Drop Gift Box 🎁
          </button>
        </div>

        {errorMsg && (
          <div className="mx-4 mt-1 p-2.5 rounded-xl bg-rose-500/15 border border-rose-400/40 text-[11px] text-rose-200 font-semibold">
            {errorMsg}
          </div>
        )}
        {successMsg && (
          <div className="mx-4 mt-1 p-2.5 rounded-xl bg-emerald-500/15 border border-emerald-400/40 text-[11px] text-emerald-200 font-semibold">
            {successMsg}
          </div>
        )}

        {/* Content */}
        <div className="flex-1 overflow-y-auto px-4 py-3 space-y-3">
          {tab === 'active' ? (
            activeBoxes.length === 0 ? (
              <div className="py-10 px-4 rounded-2xl bg-white/[0.03] border border-dashed border-amber-400/25 text-center space-y-2.5">
                <Sparkles className="w-9 h-9 text-amber-300 mx-auto" />
                <p className="text-xs font-black text-white">No Gift Boxes in this Room Yet</p>
                <p className="text-[11px] text-zinc-400">
                  Drop a Lucky Gift Box to reward everyone in the party room and boost your Gifting Level!
                </p>
                <button
                  type="button"
                  onClick={() => setTab('drop')}
                  className="px-4 py-2 rounded-xl bg-gradient-to-r from-amber-400 to-orange-500 text-black text-xs font-black cursor-pointer"
                >
                  Drop First Gift Box
                </button>
              </div>
            ) : (
              activeBoxes.map((box) => {
                const secondsLeft = Math.max(0, Math.ceil((box.expiresAtMs - nowMs) / 1000));
                const alreadyClaimed = box.claimedByUids?.includes(currentUserId);
                const isOpenBox =
                  box.status === 'active' &&
                  box.remainingCoins > 0 &&
                  box.claimedCount < box.maxWinners &&
                  secondsLeft > 0;

                return (
                  <div
                    key={box.id}
                    className={`p-3.5 rounded-2xl border space-y-2.5 ${
                      isOpenBox
                        ? 'bg-gradient-to-br from-amber-500/20 via-[#22123F] to-[#140A26] border-amber-400/50 shadow-lg'
                        : 'bg-[#150D29] border-white/10 opacity-80'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <span className="text-xs font-black text-amber-300 truncate">
                            {box.creatorName}'s Gift Box
                          </span>
                          <span
                            className={`px-1.5 py-0.5 rounded text-[9px] font-black uppercase ${
                              isOpenBox
                                ? 'bg-emerald-500/25 text-emerald-300'
                                : 'bg-zinc-700 text-zinc-300'
                            }`}
                          >
                            {isOpenBox ? 'LIVE' : 'ENDED'}
                          </span>
                        </div>
                        <p className="text-[11px] text-zinc-200 mt-0.5">{box.message}</p>
                      </div>
                      <div className="text-right shrink-0">
                        <div className="text-sm font-black text-amber-300 flex items-center gap-1 justify-end">
                          <Coins className="w-3.5 h-3.5" />
                          <span>{formatGiftNumber(box.totalCoins)}</span>
                        </div>
                        <div className="text-[9.5px] text-zinc-400 flex items-center gap-1 justify-end">
                          <Clock className="w-3 h-3" />
                          <span>{isOpenBox ? `${secondsLeft}s left` : 'Finished'}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-[10.5px] text-zinc-300">
                      <span className="flex items-center gap-1">
                        <Users className="w-3 h-3 text-purple-300" />
                        Claimed {box.claimedCount}/{box.maxWinners}
                      </span>
                      <span>Remaining: {formatGiftNumber(box.remainingCoins)} Coins</span>
                    </div>

                    {isOpenBox ? (
                      <button
                        type="button"
                        disabled={alreadyClaimed || claimingId === box.id}
                        onClick={() => handleClaimBox(box)}
                        className={`w-full h-10 rounded-xl text-xs font-black uppercase tracking-wide cursor-pointer transition-all ${
                          alreadyClaimed
                            ? 'bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 cursor-default'
                            : 'bg-gradient-to-r from-amber-400 via-orange-400 to-pink-500 text-black shadow-lg active:scale-95'
                        }`}
                      >
                        {alreadyClaimed
                          ? 'Claimed ✓'
                          : claimingId === box.id
                          ? 'Opening Box...'
                          : 'Tap to Open & Win Coins! 🎁'}
                      </button>
                    ) : null}

                    {Array.isArray(box.claims) && box.claims.length > 0 && (
                      <div className="pt-2 border-t border-white/10 space-y-1">
                        <div className="text-[10px] font-bold text-zinc-400 flex items-center gap-1">
                          <Trophy className="w-3 h-3 text-amber-400" />
                          <span>Winners</span>
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {box.claims.slice(0, 6).map((c, idx) => (
                            <span
                              key={`${c.userId}_${idx}`}
                              className="px-2 py-0.5 rounded-lg bg-white/5 border border-white/10 text-[10px] text-zinc-200"
                            >
                              {c.displayName}: <strong className="text-amber-300">+{formatGiftNumber(c.amount)}</strong>
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })
            )
          ) : (
            <form onSubmit={handleDropBox} className="space-y-3.5">
              <div>
                <label className="text-[10.5px] font-bold uppercase tracking-wider text-zinc-400 block mb-1.5">
                  Total Coins in Box
                </label>
                <div className="grid grid-cols-4 gap-1.5 mb-2">
                  {PRESET_COIN_AMOUNTS.map((amt) => (
                    <button
                      key={amt}
                      type="button"
                      onClick={() => setTotalCoins(amt)}
                      className={`h-9 rounded-xl text-xs font-black border cursor-pointer ${
                        totalCoins === amt
                          ? 'bg-amber-400 text-black border-amber-300'
                          : 'bg-white/5 text-white border-white/10 hover:bg-white/10'
                      }`}
                    >
                      {formatGiftNumber(amt)}
                    </button>
                  ))}
                </div>
                <input
                  type="number"
                  min={50}
                  step={50}
                  value={totalCoins}
                  onChange={(e) => setTotalCoins(Math.max(0, Number(e.target.value) || 0))}
                  className="w-full h-10 rounded-xl bg-[#0D071A] border border-white/15 px-3 text-xs text-white focus:outline-none focus:border-amber-400"
                  placeholder="Custom coin amount (min 50)"
                />
              </div>

              <div>
                <label className="text-[10.5px] font-bold uppercase tracking-wider text-zinc-400 block mb-1.5">
                  Number of Lucky Winners
                </label>
                <div className="grid grid-cols-4 gap-1.5">
                  {PRESET_WINNERS.map((cnt) => (
                    <button
                      key={cnt}
                      type="button"
                      onClick={() => setMaxWinners(cnt)}
                      className={`h-9 rounded-xl text-xs font-black border cursor-pointer ${
                        maxWinners === cnt
                          ? 'bg-[#7928CA] text-white border-[#C084FC]'
                          : 'bg-white/5 text-zinc-200 border-white/10 hover:bg-white/10'
                      }`}
                    >
                      {cnt} Users
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-[10.5px] font-bold uppercase tracking-wider text-zinc-400 block mb-1.5">
                  Greeting Message
                </label>
                <input
                  type="text"
                  maxLength={100}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full h-10 rounded-xl bg-[#0D071A] border border-white/15 px-3 text-xs text-white focus:outline-none focus:border-amber-400"
                />
              </div>

              <button
                type="submit"
                disabled={isBusy || totalCoins > currentCoins}
                className="w-full h-11 rounded-2xl bg-gradient-to-r from-amber-400 via-orange-500 to-pink-500 text-black text-xs font-black uppercase tracking-wider shadow-xl cursor-pointer disabled:opacity-50"
              >
                {isBusy
                  ? 'Dropping Gift Box...'
                  : `Drop ${formatGiftNumber(totalCoins)} Coins Gift Box 🎁`}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
