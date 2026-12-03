import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Dices, RotateCcw, Trophy, Users, Bot, X, Volume2, VolumeX } from 'lucide-react';

interface PartyLudoGameModalProps {
  isOpen: boolean;
  onClose: () => void;
  playerName: string;
  roomTitle?: string;
}

type PlayerColor = 'red' | 'green' | 'yellow' | 'blue';

interface LudoPlayerConfig {
  color: PlayerColor;
  label: string;
  isBot: boolean;
  hex: string;
  bgClass: string;
  borderClass: string;
  startIndex: number;
}

// Standard 52-cell clockwise outer track coordinates [row, col] on a 15x15 Ludo grid
const MAIN_TRACK: Array<[number, number]> = [
  [6, 1], [6, 2], [6, 3], [6, 4], [6, 5],
  [5, 6], [4, 6], [3, 6], [2, 6], [1, 6], [0, 6],
  [0, 7], [0, 8],
  [1, 8], [2, 8], [3, 8], [4, 8], [5, 8],
  [6, 9], [6, 10], [6, 11], [6, 12], [6, 13], [6, 14],
  [7, 14], [8, 14],
  [8, 13], [8, 12], [8, 11], [8, 10], [8, 9],
  [9, 8], [10, 8], [11, 8], [12, 8], [13, 8], [14, 8],
  [14, 7], [14, 6],
  [13, 6], [12, 6], [11, 6], [10, 6], [9, 6],
  [8, 5], [8, 4], [8, 3], [8, 2], [8, 1], [8, 0],
  [7, 0], [6, 0],
];

// Home stretch cells (steps 51..55; step 56 = finished home triangle!)
const HOME_STRETCH: Record<PlayerColor, Array<[number, number]>> = {
  red: [[7, 1], [7, 2], [7, 3], [7, 4], [7, 5]],
  green: [[1, 7], [2, 7], [3, 7], [4, 7], [5, 7]],
  yellow: [[7, 13], [7, 12], [7, 11], [7, 10], [7, 9]],
  blue: [[13, 7], [12, 7], [11, 7], [10, 7], [9, 7]],
};

// Yard base slots for tokens at step = -1
const YARD_SLOTS: Record<PlayerColor, Array<[number, number]>> = {
  red: [[2, 2], [2, 3], [3, 2], [3, 3]],
  green: [[2, 11], [2, 12], [3, 11], [3, 12]],
  yellow: [[11, 11], [11, 12], [12, 11], [12, 12]],
  blue: [[11, 2], [11, 3], [12, 2], [12, 3]],
};

// Safe star cells on the 52-cell track (start squares + stars)
const SAFE_TRACK_INDICES = new Set([0, 8, 13, 21, 26, 34, 39, 47]);

const COLOR_START_INDEX: Record<PlayerColor, number> = {
  red: 0,
  green: 13,
  yellow: 26,
  blue: 39,
};

function playLudoSfx(type: 'dice' | 'move' | 'capture' | 'win', enabled: boolean) {
  if (!enabled || typeof window === 'undefined') return;
  try {
    const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    const now = ctx.currentTime;

    if (type === 'dice') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(340, now);
      osc.frequency.exponentialRampToValueAtTime(620, now + 0.08);
      gain.gain.setValueAtTime(0.12, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
      osc.start(now);
      osc.stop(now + 0.11);
    } else if (type === 'move') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(520, now);
      osc.frequency.exponentialRampToValueAtTime(760, now + 0.07);
      gain.gain.setValueAtTime(0.1, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
      osc.start(now);
      osc.stop(now + 0.09);
    } else if (type === 'capture') {
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(680, now);
      osc.frequency.exponentialRampToValueAtTime(220, now + 0.22);
      gain.gain.setValueAtTime(0.14, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
      osc.start(now);
      osc.stop(now + 0.25);
    } else {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(523, now);
      osc.frequency.setValueAtTime(659, now + 0.12);
      osc.frequency.setValueAtTime(784, now + 0.24);
      osc.frequency.setValueAtTime(1046, now + 0.36);
      gain.gain.setValueAtTime(0.14, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.55);
      osc.start(now);
      osc.stop(now + 0.56);
    }
    setTimeout(() => ctx.close().catch(() => {}), 700);
  } catch {
    // ignore Web Audio failure
  }
}

function getTokenBoardCoords(
  color: PlayerColor,
  tokenIdx: number,
  step: number
): [number, number] {
  if (step < 0) return YARD_SLOTS[color][tokenIdx];
  if (step >= 56) {
    if (color === 'red') return [7, 6];
    if (color === 'green') return [6, 7];
    if (color === 'yellow') return [7, 8];
    return [8, 7];
  }
  if (step >= 51) {
    return HOME_STRETCH[color][step - 51];
  }
  const trackIdx = (COLOR_START_INDEX[color] + step) % 52;
  return MAIN_TRACK[trackIdx];
}

function getTrackIndex(color: PlayerColor, step: number): number | null {
  if (step < 0 || step >= 51) return null;
  return (COLOR_START_INDEX[color] + step) % 52;
}

export const PartyLudoGameModal: React.FC<PartyLudoGameModalProps> = ({
  isOpen,
  onClose,
  playerName,
  roomTitle,
}) => {
  const [mode, setMode] = useState<'2p_ai' | '4p_ai' | '2p_pass' | '4p_pass'>('2p_ai');
  const [soundOn, setSoundOn] = useState(true);
  const [turnIdx, setTurnIdx] = useState(0);
  const [diceValue, setDiceValue] = useState<number | null>(null);
  const [isRolling, setIsRolling] = useState(false);
  const [winner, setWinner] = useState<LudoPlayerConfig | null>(null);
  const [statusText, setStatusText] = useState('Roll the dice to start!');

  // Each color has 4 tokens: -1 = in yard, 0..50 = outer track, 51..55 = home lane, 56 = home finish
  const [tokens, setTokens] = useState<Record<PlayerColor, number[]>>({
    red: [-1, -1, -1, -1],
    green: [-1, -1, -1, -1],
    yellow: [-1, -1, -1, -1],
    blue: [-1, -1, -1, -1],
  });

  const players: LudoPlayerConfig[] = useMemo(() => {
    const shortYou = (playerName || 'You').slice(0, 12);
    if (mode === '2p_ai') {
      return [
        { color: 'red', label: shortYou, isBot: false, hex: '#EF4444', bgClass: 'bg-red-500', borderClass: 'border-red-300', startIndex: 0 },
        { color: 'yellow', label: 'Alpha Bot', isBot: true, hex: '#EAB308', bgClass: 'bg-amber-400', borderClass: 'border-amber-200', startIndex: 26 },
      ];
    }
    if (mode === '2p_pass') {
      return [
        { color: 'red', label: shortYou, isBot: false, hex: '#EF4444', bgClass: 'bg-red-500', borderClass: 'border-red-300', startIndex: 0 },
        { color: 'yellow', label: 'Friend 2', isBot: false, hex: '#EAB308', bgClass: 'bg-amber-400', borderClass: 'border-amber-200', startIndex: 26 },
      ];
    }
    if (mode === '4p_pass') {
      return [
        { color: 'red', label: shortYou, isBot: false, hex: '#EF4444', bgClass: 'bg-red-500', borderClass: 'border-red-300', startIndex: 0 },
        { color: 'green', label: 'Player 2', isBot: false, hex: '#22C55E', bgClass: 'bg-emerald-500', borderClass: 'border-emerald-300', startIndex: 13 },
        { color: 'yellow', label: 'Player 3', isBot: false, hex: '#EAB308', bgClass: 'bg-amber-400', borderClass: 'border-amber-200', startIndex: 26 },
        { color: 'blue', label: 'Player 4', isBot: false, hex: '#3B82F6', bgClass: 'bg-blue-500', borderClass: 'border-blue-300', startIndex: 39 },
      ];
    }
    return [
      { color: 'red', label: shortYou, isBot: false, hex: '#EF4444', bgClass: 'bg-red-500', borderClass: 'border-red-300', startIndex: 0 },
      { color: 'green', label: 'Bot Green', isBot: true, hex: '#22C55E', bgClass: 'bg-emerald-500', borderClass: 'border-emerald-300', startIndex: 13 },
      { color: 'yellow', label: 'Bot Gold', isBot: true, hex: '#EAB308', bgClass: 'bg-amber-400', borderClass: 'border-amber-200', startIndex: 26 },
      { color: 'blue', label: 'Bot Blue', isBot: true, hex: '#3B82F6', bgClass: 'bg-blue-500', borderClass: 'border-blue-300', startIndex: 39 },
    ];
  }, [mode, playerName]);

  const activePlayer = players[turnIdx % players.length];
  const botTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const resetGame = (nextMode = mode) => {
    if (botTimerRef.current) clearTimeout(botTimerRef.current);
    setMode(nextMode);
    setTokens({
      red: [-1, -1, -1, -1],
      green: [-1, -1, -1, -1],
      yellow: [-1, -1, -1, -1],
      blue: [-1, -1, -1, -1],
    });
    setTurnIdx(0);
    setDiceValue(null);
    setIsRolling(false);
    setWinner(null);
    setStatusText('Roll the dice to start!');
  };

  const getMovableTokenIndices = (color: PlayerColor, roll: number, state = tokens): number[] => {
    const arr = state[color];
    const movable: number[] = [];
    arr.forEach((step, idx) => {
      if (step === -1 && roll === 6) {
        movable.push(idx);
      } else if (step >= 0 && step < 56 && step + roll <= 56) {
        movable.push(idx);
      }
    });
    return movable;
  };

  const movableIndices = useMemo(() => {
    if (!diceValue || winner) return [];
    return getMovableTokenIndices(activePlayer.color, diceValue, tokens);
  }, [diceValue, winner, activePlayer.color, tokens]);

  const advanceTurn = (extraTurn: boolean, msg: string) => {
    setDiceValue(null);
    setStatusText(msg);
    if (!extraTurn) {
      setTurnIdx((prev) => (prev + 1) % players.length);
    }
  };

  const moveToken = (tokenIdx: number, rollVal: number) => {
    if (winner) return;
    const color = activePlayer.color;
    const currentStep = tokens[color][tokenIdx];
    const nextStep = currentStep === -1 ? 0 : currentStep + rollVal;
    if (nextStep > 56) return;

    const nextTokens: Record<PlayerColor, number[]> = {
      red: [...tokens.red],
      green: [...tokens.green],
      yellow: [...tokens.yellow],
      blue: [...tokens.blue],
    };
    nextTokens[color][tokenIdx] = nextStep;

    let capturedOpponent = false;
    const landedTrack = getTrackIndex(color, nextStep);
    if (landedTrack !== null && !SAFE_TRACK_INDICES.has(landedTrack)) {
      players.forEach((p) => {
        if (p.color === color) return;
        nextTokens[p.color] = nextTokens[p.color].map((oppStep) => {
          const oppTrack = getTrackIndex(p.color, oppStep);
          if (oppTrack === landedTrack) {
            capturedOpponent = true;
            return -1;
          }
          return oppStep;
        });
      });
    }

    setTokens(nextTokens);

    const reachedHome = nextStep === 56;
    const allFinished = nextTokens[color].every((s) => s === 56);
    if (allFinished) {
      playLudoSfx('win', soundOn);
      setWinner(activePlayer);
      setDiceValue(null);
      setStatusText(`🏆 ${activePlayer.label} wins the Ludo match!`);
      return;
    }

    if (capturedOpponent) {
      playLudoSfx('capture', soundOn);
      advanceTurn(true, `💥 ${activePlayer.label} captured a piece! Bonus roll!`);
    } else if (reachedHome) {
      playLudoSfx('win', soundOn);
      advanceTurn(true, `🎯 ${activePlayer.label} reached Home! Bonus roll!`);
    } else if (rollVal === 6) {
      playLudoSfx('move', soundOn);
      advanceTurn(true, `🎲 ${activePlayer.label} rolled 6! Roll again!`);
    } else {
      playLudoSfx('move', soundOn);
      const nextPlayer = players[(turnIdx + 1) % players.length];
      advanceTurn(false, `${nextPlayer.label}'s turn — tap Roll!`);
    }
  };

  const handleRollDice = () => {
    if (isRolling || diceValue !== null || winner) return;
    setIsRolling(true);
    playLudoSfx('dice', soundOn);

    setTimeout(() => {
      const rolled = 1 + Math.floor(Math.random() * 6);
      setIsRolling(false);
      const valid = getMovableTokenIndices(activePlayer.color, rolled, tokens);
      if (valid.length === 0) {
        setDiceValue(rolled);
        setStatusText(`${activePlayer.label} rolled ${rolled} — no valid moves.`);
        botTimerRef.current = setTimeout(() => {
          const nextPlayer = players[(turnIdx + 1) % players.length];
          advanceTurn(false, `${nextPlayer.label}'s turn!`);
        }, 700);
      } else if (valid.length === 1 && !activePlayer.isBot) {
        // Smooth auto-move when only 1 token can legally move
        setDiceValue(rolled);
        setStatusText(`${activePlayer.label} rolled ${rolled}!`);
        botTimerRef.current = setTimeout(() => moveToken(valid[0], rolled), 360);
      } else {
        setDiceValue(rolled);
        setStatusText(`${activePlayer.label} rolled ${rolled} — pick a glowing token!`);
      }
    }, 340);
  };

  // AI Bot turn automation
  useEffect(() => {
    if (!isOpen || winner || !activePlayer.isBot) return;
    if (diceValue === null && !isRolling) {
      botTimerRef.current = setTimeout(() => {
        handleRollDice();
      }, 650);
    } else if (diceValue !== null && movableIndices.length > 0) {
      // Smart bot priority: finish home > capture > exit yard > furthest token
      botTimerRef.current = setTimeout(() => {
        const chosen =
          movableIndices.find((idx) => tokens[activePlayer.color][idx] + diceValue === 56) ??
          movableIndices.find((idx) => tokens[activePlayer.color][idx] === -1) ??
          movableIndices.reduce((best, idx) =>
            tokens[activePlayer.color][idx] > tokens[activePlayer.color][best] ? idx : best
          );
        moveToken(chosen, diceValue);
      }, 650);
    }
    return () => {
      if (botTimerRef.current) clearTimeout(botTimerRef.current);
    };
  }, [isOpen, winner, activePlayer, diceValue, isRolling, movableIndices.length]);

  if (!isOpen) return null;

  // Build map of tokens per cell for neat multi-token rendering
  const tokensByCell = new Map<string, Array<{ color: PlayerColor; idx: number; hex: string; canMove: boolean }>>();
  players.forEach((p) => {
    tokens[p.color].forEach((step, idx) => {
      const [r, c] = getTokenBoardCoords(p.color, idx, step);
      const key = `${r}_${c}`;
      const list = tokensByCell.get(key) || [];
      list.push({
        color: p.color,
        idx,
        hex: p.hex,
        canMove: !p.isBot && p.color === activePlayer.color && diceValue !== null && movableIndices.includes(idx),
      });
      tokensByCell.set(key, list);
    });
  });

  const getCellStyle = (r: number, c: number): { bg: string; star?: boolean } => {
    // 4 Corner Yards
    if (r < 6 && c < 6) return { bg: r >= 1 && r <= 4 && c >= 1 && c <= 4 ? 'bg-white/95' : 'bg-red-600' };
    if (r < 6 && c > 8) return { bg: r >= 1 && r <= 4 && c >= 10 && c <= 13 ? 'bg-white/95' : 'bg-emerald-600' };
    if (r > 8 && c > 8) return { bg: r >= 10 && r <= 13 && c >= 10 && c <= 13 ? 'bg-white/95' : 'bg-amber-500' };
    if (r > 8 && c < 6) return { bg: r >= 10 && r <= 13 && c >= 1 && c <= 4 ? 'bg-white/95' : 'bg-blue-600' };

    // Center 3x3 Home Crown
    if (r >= 6 && r <= 8 && c >= 6 && c <= 8) {
      if (r === 7 && c === 7) return { bg: 'bg-gradient-to-br from-amber-300 via-pink-500 to-purple-600' };
      if (r === 7 && c === 6) return { bg: 'bg-red-500/90' };
      if (r === 6 && c === 7) return { bg: 'bg-emerald-500/90' };
      if (r === 7 && c === 8) return { bg: 'bg-amber-400/90' };
      if (r === 8 && c === 7) return { bg: 'bg-blue-500/90' };
      return { bg: 'bg-[#1D1338]' };
    }

    // Colored Home Stretches
    if (r === 7 && c >= 1 && c <= 5) return { bg: 'bg-red-500/80' };
    if (c === 7 && r >= 1 && r <= 5) return { bg: 'bg-emerald-500/80' };
    if (r === 7 && c >= 9 && c <= 13) return { bg: 'bg-amber-400/80' };
    if (c === 7 && r >= 9 && r <= 13) return { bg: 'bg-blue-500/80' };

    // Colored Start Cells
    if (r === 6 && c === 1) return { bg: 'bg-red-500', star: true };
    if (r === 1 && c === 8) return { bg: 'bg-emerald-500', star: true };
    if (r === 8 && c === 13) return { bg: 'bg-amber-400', star: true };
    if (r === 13 && c === 6) return { bg: 'bg-blue-500', star: true };

    // Safe Stars
    if (
      (r === 2 && c === 6) ||
      (r === 6 && c === 12) ||
      (r === 12 && c === 8) ||
      (r === 8 && c === 2)
    ) {
      return { bg: 'bg-purple-200', star: true };
    }

    return { bg: 'bg-white/95' };
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-end sm:items-center justify-center p-0 sm:p-3"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md max-h-[94dvh] overflow-y-auto rounded-t-3xl sm:rounded-3xl bg-gradient-to-b from-[#1E103A] via-[#120826] to-[#0A0515] border border-[#A855F7]/40 shadow-2xl p-3.5 text-white space-y-3"
      >
        {/* Top Bar */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-amber-400 via-pink-500 to-purple-600 flex items-center justify-center shrink-0">
              <Dices className="w-5 h-5 text-white" />
            </div>
            <div className="min-w-0">
              <h3 className="text-sm font-black truncate">Party Ludo Arena</h3>
              <p className="text-[10px] text-zinc-400 truncate">
                {roomTitle || 'Alpha Mate Party Room'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => setSoundOn((s) => !s)}
              className="w-8 h-8 rounded-xl bg-white/10 hover:bg-white/15 flex items-center justify-center text-zinc-200 cursor-pointer"
              title="Toggle sound"
            >
              {soundOn ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4 text-rose-400" />}
            </button>
            <button
              type="button"
              onClick={() => resetGame(mode)}
              className="w-8 h-8 rounded-xl bg-white/10 hover:bg-white/15 flex items-center justify-center text-zinc-200 cursor-pointer"
              title="Restart match"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={onClose}
              className="w-8 h-8 rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center text-white cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Mode Switcher */}
        <div className="grid grid-cols-4 gap-1 rounded-xl bg-black/30 p-1 border border-white/10">
          {(
            [
              { id: '2p_ai', label: '2P Bot', icon: Bot },
              { id: '4p_ai', label: '4P Bot', icon: Bot },
              { id: '2p_pass', label: '2P Live', icon: Users },
              { id: '4p_pass', label: '4P Live', icon: Users },
            ] as const
          ).map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => resetGame(m.id)}
              className={`h-8 rounded-lg text-[10px] font-black transition-all cursor-pointer ${
                mode === m.id
                  ? 'bg-gradient-to-r from-[#7928CA] to-[#EC4899] text-white shadow'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>

        {/* Classic 15x15 Ludo Board */}
        <div className="w-full aspect-square rounded-2xl overflow-hidden border-2 border-amber-400/50 shadow-2xl bg-[#110A22] grid grid-cols-[repeat(15,minmax(0,1fr))] grid-rows-[repeat(15,minmax(0,1fr))]">
          {Array.from({ length: 15 * 15 }).map((_, flatIdx) => {
            const r = Math.floor(flatIdx / 15);
            const c = flatIdx % 15;
            const style = getCellStyle(r, c);
            const cellTokens = tokensByCell.get(`${r}_${c}`) || [];

            return (
              <div
                key={`${r}_${c}`}
                className={`relative border-[0.5px] border-black/15 flex items-center justify-center ${style.bg}`}
              >
                {style.star && cellTokens.length === 0 && (
                  <span className="text-[9px] text-amber-600 font-black select-none leading-none">★</span>
                )}
                {r === 7 && c === 7 && (
                  <Trophy className="w-3.5 h-3.5 text-white drop-shadow" />
                )}
                {cellTokens.length > 0 && (
                  <div className="absolute inset-0 flex flex-wrap items-center justify-center gap-[1px] p-[1px]">
                    {cellTokens.map((tk) => (
                      <button
                        key={`${tk.color}_${tk.idx}`}
                        type="button"
                        disabled={!tk.canMove}
                        onClick={() => tk.canMove && diceValue && moveToken(tk.idx, diceValue)}
                        style={{ backgroundColor: tk.hex }}
                        className={`rounded-full border-2 border-white shadow-md transition-transform ${
                          cellTokens.length > 1 ? 'w-2.5 h-2.5' : 'w-4 h-4'
                        } ${
                          tk.canMove
                            ? 'ring-2 ring-amber-300 animate-bounce scale-110 cursor-pointer z-10'
                            : 'cursor-default'
                        }`}
                        title={`${tk.color} token ${tk.idx + 1}`}
                      />
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Turn & Dice Controls */}
        <div className="p-3 rounded-2xl bg-[#180E32] border border-white/10 flex items-center justify-between gap-3">
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1.5">
              <span
                className="w-3 h-3 rounded-full border border-white shrink-0"
                style={{ backgroundColor: activePlayer.hex }}
              />
              <span className="text-xs font-black text-white truncate">
                {winner ? `Winner: ${winner.label}` : `${activePlayer.label}'s Turn`}
              </span>
            </div>
            <p className="text-[11px] text-zinc-300 mt-0.5 line-clamp-2">{statusText}</p>
          </div>

          {winner ? (
            <button
              type="button"
              onClick={() => resetGame(mode)}
              className="h-12 px-4 rounded-2xl bg-gradient-to-r from-amber-400 to-orange-500 text-black text-xs font-black uppercase cursor-pointer shrink-0"
            >
              Play Again
            </button>
          ) : (
            <button
              type="button"
              disabled={activePlayer.isBot || isRolling || diceValue !== null}
              onClick={handleRollDice}
              className={`h-12 min-w-[84px] px-3 rounded-2xl font-black text-sm flex items-center justify-center gap-1.5 shadow-lg transition-all cursor-pointer shrink-0 ${
                activePlayer.isBot || diceValue !== null
                  ? 'bg-white/10 text-zinc-300'
                  : 'bg-gradient-to-r from-amber-400 via-orange-500 to-pink-500 text-black active:scale-95'
              }`}
            >
              <Dices className={`w-5 h-5 ${isRolling ? 'animate-spin' : ''}`} />
              <span>{isRolling ? '...' : diceValue ?? 'ROLL'}</span>
            </button>
          )}
        </div>

        {/* Player Progress Pills */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
          {players.map((p, idx) => {
            const homeCount = tokens[p.color].filter((s) => s === 56).length;
            const isTurn = !winner && turnIdx % players.length === idx;
            return (
              <div
                key={p.color}
                className={`px-2.5 py-1.5 rounded-xl border flex items-center justify-between text-[10.5px] ${
                  isTurn
                    ? 'bg-[#2A1752] border-amber-400/60 text-white'
                    : 'bg-white/[0.03] border-white/10 text-zinc-400'
                }`}
              >
                <span className="flex items-center gap-1.5 truncate font-bold">
                  <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: p.hex }} />
                  <span className="truncate">{p.label}</span>
                </span>
                <span className="font-black text-amber-300 shrink-0">{homeCount}/4</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
