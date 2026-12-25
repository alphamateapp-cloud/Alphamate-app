import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ShieldCheck,
  ShieldAlert,
  Gift as GiftIcon,
  FolderKanban,
  Sparkles,
  Wand2,
  Crown,
  Award,
  Gem,
  ShoppingBag,
  Megaphone,
  Radio,
  Video,
  Settings2,
  SlidersHorizontal,
  Images,
  Plus,
  Search,
  Edit3,
  Trash2,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  LayoutGrid,
  Cpu,
  Clock,
  RotateCcw,
  UserCheck,
  Banknote,
  Coins,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import {
  auth,
  subscribeToAllCoinPurchaseOrders,
  type CoinPurchaseOrderRecord,
} from '../services/firebase';
import { subscribeToUnifiedGiftCatalog } from '../services/giftAnimationEngine';
import { ResolvedMediaImg } from '../components/common/ResolvedMedia';
import type {
  UnifiedGiftConfig,
  UserKycRecord,
  WithdrawalAuditLogRecord,
  WithdrawalPaymentRecord,
  WithdrawalRequestRecord,
} from '../types';
import {
  DEFAULT_APP_CONFIG,
  DEFAULT_FEATURE_FLAGS,
  DEFAULT_GIFT_CATEGORIES,
  DEFAULT_LEVEL_SYSTEM_SETTINGS,
  DEFAULT_LIVE_ROOM_SETTINGS,
  DEFAULT_PARTY_ROOM_SETTINGS,
  SuperAdminAppConfig,
  SuperAdminBadgeItem,
  SuperAdminBannerItem,
  SuperAdminEntryEffect,
  SuperAdminFeatureFlags,
  SuperAdminFrameItem,
  SuperAdminGiftCategory,
  SuperAdminLevelConfig,
  SuperAdminLevelSystemSettings,
  SuperAdminLiveRoomSettings,
  SuperAdminPartyRoomSettings,
  SuperAdminStoreItem,
  SuperAdminVipTier,
  clearAllSuperAdminGifts,
  deleteSuperAdminGift,
  isAuthorizedSuperAdminEmail,
  mergeAllManageableGifts,
  subscribeToSuperAdminCollection,
  subscribeToSuperAdminSingleton,
  toggleSuperAdminGiftActive,
  verifySuperAdminAccess,
} from '../services/superAdminService';
import { applyRuntimeLevelSystemConfig } from '../data/levelData';
import { GiftEditorModal } from '../components/superadmin/GiftEditorModal';
import { MediaLibraryModule } from '../components/superadmin/MediaLibraryModule';
import {
  AppConfigModule,
  BadgesLevelsModule,
  BannersModule,
  EntryEffectsModule,
  FeatureManagementModule,
  FramesModule,
  GiftAnimationsModule,
  GiftCategoriesModule,
  LiveRoomSettingsModule,
  PartyRoomSettingsModule,
  StoreManagementModule,
  VipSvipModule,
} from '../components/superadmin/AppConfigModules';
import { RtcEngineManagementPanel } from '../components/admin/RtcEngineManagementPanel';
import { RtcUsageMinutesModule } from '../components/superadmin/RtcUsageMinutesModule';
import { FactoryResetModule } from '../components/superadmin/FactoryResetModule';
import { isFactoryResetMasterEmail } from '../services/factoryResetService';
import { KycManagementModule } from '../components/superadmin/KycManagementModule';
import { WithdrawalManagementModule } from '../components/superadmin/WithdrawalManagementModule';
import { CoinOrdersManagementModule } from '../components/superadmin/CoinOrdersManagementModule';
import { subscribeToAllKycRequests } from '../services/kycService';
import {
  subscribeToAllWithdrawals,
  subscribeToWithdrawalAuditLogs,
  subscribeToWithdrawalPayments,
} from '../services/withdrawalService';

type SuperAdminModuleId =
  | 'overview'
  | 'kyc_management'
  | 'withdrawal_management'
  | 'coin_orders'
  | 'gifts'
  | 'gift_categories'
  | 'gift_animations'
  | 'media_library'
  | 'entry_effects'
  | 'frames'
  | 'badges_levels'
  | 'vip_svip'
  | 'store'
  | 'banners'
  | 'party_settings'
  | 'live_settings'
  | 'rtc_engine'
  | 'usage_minutes'
  | 'app_config'
  | 'features'
  | 'factory_reset';

interface ModuleNavItem {
  id: SuperAdminModuleId;
  label: string;
  shortLabel: string;
  desc: string;
  icon: React.FC<{ className?: string }>;
  masterOnly?: boolean;
}

const MODULES: ModuleNavItem[] = [
  { id: 'overview', label: 'Overview', shortLabel: 'Home', desc: 'Control dashboard & live stats', icon: LayoutGrid },
  {
    id: 'kyc_management',
    label: 'KYC Management',
    shortLabel: 'KYC',
    desc: 'Review CNIC, approve badges & audit KYC',
    icon: UserCheck,
  },
  {
    id: 'withdrawal_management',
    label: 'Withdrawal Management',
    shortLabel: 'Withdrawals',
    desc: 'Approve, pay, reject & track PKR payouts',
    icon: Banknote,
  },
  {
    id: 'coin_orders',
    label: 'Coin Top-Up Orders',
    shortLabel: 'Coin Orders',
    desc: 'Set WhatsApp number & approve coin orders',
    icon: Coins,
  },
  { id: 'gifts', label: 'Gifts Management', shortLabel: 'Gifts', desc: 'Add, edit, price & toggle all gifts', icon: GiftIcon },
  { id: 'gift_categories', label: 'Gift Categories', shortLabel: 'Categories', desc: 'Organize gift tray tabs', icon: FolderKanban },
  { id: 'gift_animations', label: 'Gift Animations', shortLabel: 'Animations', desc: 'Tune opacity, volume & duration', icon: Sparkles },
  { id: 'media_library', label: 'Media Library', shortLabel: 'Media', desc: 'PNG, WebM, SVG, Anim SVG & MP4', icon: Images },
  { id: 'entry_effects', label: 'Entry Effects', shortLabel: 'Entry FX', desc: 'Room entrance rides & animations', icon: Wand2 },
  { id: 'frames', label: 'Frames & Decorations', shortLabel: 'Frames', desc: 'Avatar frames, rings & bubbles', icon: Crown },
  { id: 'badges_levels', label: 'Badges & Levels', shortLabel: 'Levels', desc: 'Edit Levels 0–50 coins, VIP step & badges', icon: Award },
  { id: 'vip_svip', label: 'VIP / SVIP Settings', shortLabel: 'VIP/SVIP', desc: 'VIP tiers, perks & monthly cost', icon: Gem },
  { id: 'store', label: 'Store Management', shortLabel: 'Store', desc: 'Publish & feature store cosmetics', icon: ShoppingBag },
  { id: 'banners', label: 'Banners & Promo', shortLabel: 'Banners', desc: 'Home, Party & Live promo banners', icon: Megaphone },
  { id: 'party_settings', label: 'Party Room Settings', shortLabel: 'Party', desc: 'Seats, mic policy, music & rules', icon: Radio },
  { id: 'live_settings', label: 'Live Room Settings', shortLabel: 'Live', desc: 'PK duration, 1v1 & stream quality', icon: Video },
  { id: 'rtc_engine', label: 'RTC Engine Management', shortLabel: 'RTC Engine', desc: 'Agora, SFU & Built-in WebRTC switching', icon: Cpu },
  { id: 'usage_minutes', label: 'RTC Minutes & Usage', shortLabel: 'Minutes', desc: 'Daily, monthly & date-range RTC minutes', icon: Clock },
  { id: 'app_config', label: 'App Configuration', shortLabel: 'App Config', desc: 'Maintenance, notices & defaults', icon: Settings2 },
  { id: 'features', label: 'Feature Management', shortLabel: 'Features', desc: 'Enable or pause app features live', icon: SlidersHorizontal },
  {
    id: 'factory_reset',
    label: 'Set to Zero (Reset)',
    shortLabel: 'Set to Zero',
    desc: 'Reset wallets, levels, VIP/SVIP & badges to 0',
    icon: RotateCcw,
    masterOnly: true,
  },
];

export const SuperAdminScreen: React.FC = () => {
  const { currentUser, navigateBack, setCurrentScreen } = useApp();

  // Strict Dual RBAC State
  const [authState, setAuthState] = useState<'checking' | 'authorized' | 'denied'>('checking');
  const [verifiedEmail, setVerifiedEmail] = useState<string>('');
  const [denyReason, setDenyReason] = useState<string>('');

  // Active Module
  const [activeModule, setActiveModule] = useState<SuperAdminModuleId>('overview');
  const mainScrollRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    mainScrollRef.current?.scrollTo({ top: 0, behavior: 'auto' });
  }, [activeModule]);

  // Toast Feedback
  const [toast, setToast] = useState<{ id: number; message: string; type: 'success' | 'error' | 'info' } | null>(null);
  const showToast = (message: string, type: 'success' | 'error' | 'info' = 'info') => {
    const id = Date.now();
    setToast({ id, message, type });
    window.setTimeout(() => {
      setToast((prev) => (prev?.id === id ? null : prev));
    }, 3400);
  };

  // Real-time Firestore Data across all modules
  const [firestoreGifts, setFirestoreGifts] = useState<UnifiedGiftConfig[]>([]);
  const [categories, setCategories] = useState<SuperAdminGiftCategory[]>(DEFAULT_GIFT_CATEGORIES);
  const [entryEffects, setEntryEffects] = useState<SuperAdminEntryEffect[]>([]);
  const [frames, setFrames] = useState<SuperAdminFrameItem[]>([]);
  const [badges, setBadges] = useState<SuperAdminBadgeItem[]>([]);
  const [levels, setLevels] = useState<SuperAdminLevelConfig[]>([]);
  const [vipTiers, setVipTiers] = useState<SuperAdminVipTier[]>([]);
  const [storeItems, setStoreItems] = useState<SuperAdminStoreItem[]>([]);
  const [banners, setBanners] = useState<SuperAdminBannerItem[]>([]);
  const [partySettings, setPartySettings] = useState<SuperAdminPartyRoomSettings>(DEFAULT_PARTY_ROOM_SETTINGS);
  const [liveSettings, setLiveSettings] = useState<SuperAdminLiveRoomSettings>(DEFAULT_LIVE_ROOM_SETTINGS);
  const [appConfig, setAppConfig] = useState<SuperAdminAppConfig>(DEFAULT_APP_CONFIG);
  const [featureFlags, setFeatureFlags] = useState<SuperAdminFeatureFlags>(DEFAULT_FEATURE_FLAGS);
  const [levelSystemSettings, setLevelSystemSettings] = useState<SuperAdminLevelSystemSettings>(
    DEFAULT_LEVEL_SYSTEM_SETTINGS
  );
  const [kycRequests, setKycRequests] = useState<UserKycRecord[]>([]);
  const [withdrawalRequests, setWithdrawalRequests] = useState<WithdrawalRequestRecord[]>([]);
  const [withdrawalPayments, setWithdrawalPayments] = useState<WithdrawalPaymentRecord[]>([]);
  const [withdrawalAuditLogs, setWithdrawalAuditLogs] = useState<WithdrawalAuditLogRecord[]>([]);
  const [coinOrders, setCoinOrders] = useState<CoinPurchaseOrderRecord[]>([]);

  // Gifts Management filters & modals
  const [giftSearch, setGiftSearch] = useState('');
  const [giftCategoryFilter, setGiftCategoryFilter] = useState('all');
  const [giftStatusFilter, setGiftStatusFilter] = useState<'all' | 'active' | 'inactive' | 'animated'>('all');
  const [editingGift, setEditingGift] = useState<UnifiedGiftConfig | null | undefined>(undefined);
  const [deletingGift, setDeletingGift] = useState<UnifiedGiftConfig | null>(null);
  const [deletingBusy, setDeletingBusy] = useState(false);
  const [showClearAllGiftsConfirm, setShowClearAllGiftsConfirm] = useState(false);
  const [clearingAllGifts, setClearingAllGifts] = useState(false);

  // 1. Strict Frontend + Backend RBAC Verification on mount
  useEffect(() => {
    let cancelled = false;
    const localEmail = auth.currentUser?.email || currentUser?.email || '';

    if (!isAuthorizedSuperAdminEmail(localEmail)) {
      setAuthState('denied');
      setDenyReason('This account does not have In-App Super Admin permission.');
      return;
    }

    void verifySuperAdminAccess().then((res) => {
      if (cancelled) return;
      if (res.authorized) {
        setVerifiedEmail(res.email || localEmail);
        setAuthState('authorized');
      } else {
        setAuthState('denied');
        setDenyReason(res.error || 'Server authorization check failed.');
      }
    });

    return () => {
      cancelled = true;
    };
  }, [currentUser?.email]);

  // 2. Real-time Firestore Subscriptions (ONLY attached once verified as Super Admin)
  useEffect(() => {
    if (authState !== 'authorized') return;

    const unsubs = [
      subscribeToUnifiedGiftCatalog((unified) => {
        setFirestoreGifts(unified.gifts);
      }),
      subscribeToSuperAdminCollection<SuperAdminGiftCategory>(
        'gift_categories',
        setCategories,
        DEFAULT_GIFT_CATEGORIES
      ),
      subscribeToSuperAdminCollection<SuperAdminEntryEffect>('entry_effects', setEntryEffects),
      subscribeToSuperAdminCollection<SuperAdminFrameItem>('vip_frames', setFrames),
      subscribeToSuperAdminCollection<SuperAdminBadgeItem>('badge_configs', setBadges),
      subscribeToSuperAdminCollection<SuperAdminLevelConfig>('level_configs', setLevels),
      subscribeToSuperAdminCollection<SuperAdminVipTier>('vip_tiers', setVipTiers),
      subscribeToSuperAdminCollection<SuperAdminStoreItem>('store_items', setStoreItems),
      subscribeToSuperAdminCollection<SuperAdminBannerItem>('banners', setBanners),
      subscribeToSuperAdminSingleton<SuperAdminPartyRoomSettings>(
        'app_settings',
        'party_room',
        DEFAULT_PARTY_ROOM_SETTINGS,
        setPartySettings
      ),
      subscribeToSuperAdminSingleton<SuperAdminLiveRoomSettings>(
        'app_settings',
        'live_room',
        DEFAULT_LIVE_ROOM_SETTINGS,
        setLiveSettings
      ),
      subscribeToSuperAdminSingleton<SuperAdminAppConfig>(
        'app_settings',
        'global_config',
        DEFAULT_APP_CONFIG,
        setAppConfig
      ),
      subscribeToSuperAdminSingleton<SuperAdminFeatureFlags>(
        'app_controls',
        'features',
        DEFAULT_FEATURE_FLAGS,
        setFeatureFlags
      ),
      subscribeToSuperAdminSingleton<SuperAdminLevelSystemSettings>(
        'app_settings',
        'level_system',
        DEFAULT_LEVEL_SYSTEM_SETTINGS,
        (cfg) => {
          setLevelSystemSettings(cfg);
          applyRuntimeLevelSystemConfig(cfg);
        }
      ),
      subscribeToAllKycRequests(setKycRequests),
      subscribeToAllWithdrawals(setWithdrawalRequests),
      subscribeToWithdrawalPayments(setWithdrawalPayments),
      subscribeToWithdrawalAuditLogs(setWithdrawalAuditLogs),
      subscribeToAllCoinPurchaseOrders(setCoinOrders),
    ];

    return () => {
      unsubs.forEach((u) => {
        try {
          u();
        } catch {
          // ignore
        }
      });
    };
  }, [authState]);

  const allGifts = useMemo(() => mergeAllManageableGifts(firestoreGifts), [firestoreGifts]);

  const filteredGifts = useMemo(() => {
    const q = giftSearch.trim().toLowerCase();
    return allGifts.filter((g) => {
      if (giftCategoryFilter !== 'all' && g.category !== giftCategoryFilter) return false;
      if (giftStatusFilter === 'active' && g.status !== 'published') return false;
      if (giftStatusFilter === 'inactive' && g.status === 'published') return false;
      if (giftStatusFilter === 'animated' && !(g.optimizedFileUrl || g.animationUrl || g.originalFileUrl)) return false;
      if (q) {
        const hay = `${g.name} ${g.id} ${g.category} ${g.format}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [allGifts, giftSearch, giftCategoryFilter, giftStatusFilter]);

  // Compute all active media URLs so Media Library accurately marks "In Use" vs "Unused"
  const usedMediaUrls = useMemo(() => {
    const urls = new Set<string>();
    const add = (u?: string) => {
      if (u && typeof u === 'string') {
        urls.add(u);
        urls.add(u.split('?')[0]);
      }
    };
    allGifts.forEach((g) => {
      add(g.thumbnailUrl);
      add(g.previewImageUrl);
      add(g.animationUrl);
      add(g.optimizedFileUrl);
      add(g.originalFileUrl);
    });
    entryEffects.forEach((e) => {
      add(e.animationUrl);
      add(e.thumbnailUrl);
    });
    frames.forEach((f) => {
      add(f.imageUrl);
      add(f.animationUrl);
    });
    badges.forEach((b) => add(b.imageUrl));
    storeItems.forEach((s) => {
      add(s.thumbnailUrl);
      add(s.animationUrl);
    });
    banners.forEach((b) => add(b.imageUrl));
    return urls;
  }, [allGifts, entryEffects, frames, badges, storeItems, banners]);

  const activeGiftsCount = useMemo(() => allGifts.filter((g) => g.status === 'published').length, [allGifts]);
  const animatedGiftsCount = useMemo(
    () => allGifts.filter((g) => Boolean(g.optimizedFileUrl || g.animationUrl || g.originalFileUrl)).length,
    [allGifts]
  );
  const pendingKycCount = useMemo(
    () => kycRequests.filter((r) => r.status === 'pending').length,
    [kycRequests]
  );
  const pendingWithdrawalsCount = useMemo(
    () => withdrawalRequests.filter((w) => w.status === 'pending').length,
    [withdrawalRequests]
  );
  const pendingCoinOrdersCount = useMemo(
    () => coinOrders.filter((o) => o.status === 'pending').length,
    [coinOrders]
  );
  const totalPaidWithdrawalsPkr = useMemo(
    () =>
      withdrawalRequests
        .filter((w) => w.status === 'paid')
        .reduce((sum, w) => sum + Number(w.amountPkr || 0), 0),
    [withdrawalRequests]
  );

  const handleBack = () => {
    if (activeModule !== 'overview') {
      setActiveModule('overview');
      return;
    }
    if (navigateBack) {
      navigateBack();
    } else {
      setCurrentScreen('settings');
    }
  };

  // Strict Access Gate Views
  if (authState === 'checking') {
    return (
      <div className="h-full w-full bg-[#0B0E14] text-white flex flex-col items-center justify-center p-6 gap-3">
        <div className="w-12 h-12 rounded-2xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center">
          <ShieldCheck className="w-6 h-6 text-amber-400 animate-pulse" />
        </div>
        <p className="text-sm font-medium text-slate-200">Verifying Super Admin credentials...</p>
      </div>
    );
  }

  if (authState === 'denied') {
    return (
      <div className="h-full w-full bg-[#0B0E14] text-white flex flex-col items-center justify-center p-6 text-center space-y-4">
        <div className="w-14 h-14 rounded-2xl bg-rose-500/15 border border-rose-500/30 flex items-center justify-center">
          <ShieldAlert className="w-7 h-7 text-rose-400" />
        </div>
        <div className="space-y-1 max-w-xs">
          <h1 className="text-lg font-semibold text-white">Access Restricted</h1>
          <p className="text-xs text-slate-400">{denyReason}</p>
        </div>
        <button
          type="button"
          onClick={() => setCurrentScreen('home')}
          className="h-11 px-6 rounded-xl bg-white/[0.08] text-sm font-medium text-white"
        >
          Return to App
        </button>
      </div>
    );
  }

  const activeModuleMeta = MODULES.find((m) => m.id === activeModule) || MODULES[0];

  return (
    <div className="h-full w-full min-h-0 bg-[#0B0E14] text-white flex flex-col overflow-hidden">
      {/* Fixed Top Header */}
      <header className="shrink-0 z-40 bg-[#0B0E14]/95 backdrop-blur-md border-b border-white/[0.08]">
        <div className="h-14 px-3 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <button
              type="button"
              onClick={handleBack}
              aria-label="Go back"
              className="w-10 h-10 rounded-xl bg-white/[0.06] flex items-center justify-center text-slate-200 active:scale-95 transition shrink-0"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-amber-400 shrink-0" />
                <h1 className="text-sm font-semibold text-white truncate">
                  {activeModule === 'overview' ? 'Super Admin Panel' : activeModuleMeta.label}
                </h1>
              </div>
              <p className="text-[11px] text-slate-400 truncate">{verifiedEmail}</p>
            </div>
          </div>

          {activeModule === 'gifts' && (
            <button
              type="button"
              onClick={() => setEditingGift(null)}
              className="h-10 px-3.5 rounded-xl bg-amber-500 text-slate-950 text-xs font-semibold flex items-center gap-1.5 active:scale-95 transition shrink-0"
            >
              <Plus className="w-4 h-4" /> New Gift
            </button>
          )}
        </div>

        {/* Horizontal Module Quick-Switch Strip */}
        <div className="px-3 pb-2.5 flex items-center gap-1.5 overflow-x-auto no-scrollbar">
          {MODULES.filter((m) => !m.masterOnly || isFactoryResetMasterEmail(verifiedEmail)).map((m) => {
            const Icon = m.icon;
            const active = activeModule === m.id;
            const isDanger = m.masterOnly === true;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => setActiveModule(m.id)}
                className={`h-9 px-3 rounded-xl text-xs font-medium flex items-center gap-1.5 whitespace-nowrap shrink-0 transition ${
                  active
                    ? isDanger
                      ? 'bg-red-600 text-white font-semibold'
                      : 'bg-amber-500 text-slate-950 font-semibold'
                    : isDanger
                    ? 'bg-red-950/50 text-red-200 border border-red-500/35'
                    : 'bg-[#131822] text-slate-300 border border-white/[0.07]'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                {m.shortLabel}
                {m.id === 'kyc_management' && pendingKycCount > 0 && (
                  <span
                    className={`px-1.5 py-0.5 rounded-md text-[10px] font-bold tabular-nums ${
                      active ? 'bg-slate-950/25 text-slate-950' : 'bg-amber-500/20 text-amber-300'
                    }`}
                  >
                    {pendingKycCount}
                  </span>
                )}
                {m.id === 'withdrawal_management' && pendingWithdrawalsCount > 0 && (
                  <span
                    className={`px-1.5 py-0.5 rounded-md text-[10px] font-bold tabular-nums ${
                      active ? 'bg-slate-950/25 text-slate-950' : 'bg-emerald-500/20 text-emerald-300'
                    }`}
                  >
                    {pendingWithdrawalsCount}
                  </span>
                )}
                {m.id === 'coin_orders' && pendingCoinOrdersCount > 0 && (
                  <span
                    className={`px-1.5 py-0.5 rounded-md text-[10px] font-bold tabular-nums ${
                      active ? 'bg-slate-950/25 text-slate-950' : 'bg-amber-500/20 text-amber-300'
                    }`}
                  >
                    {pendingCoinOrdersCount}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </header>

      {/* Scrollable Main Content Area */}
      <main
        ref={mainScrollRef}
        className="flex-1 min-h-0 w-full overflow-y-auto overflow-x-hidden overscroll-contain touch-pan-y [-webkit-overflow-scrolling:touch]"
      >
        <div className="px-3.5 py-4 max-w-2xl w-full mx-auto space-y-4 pb-24">
        {/* OVERVIEW DASHBOARD */}
        {activeModule === 'overview' && (
          <div className="space-y-4">
            {/* Key Metrics Grid */}
            <div className="grid grid-cols-2 gap-2.5">
              <div className="bg-[#131822] border border-white/[0.08] rounded-2xl p-3.5">
                <p className="text-xs text-slate-400">Total Gifts</p>
                <p className="text-2xl font-bold text-white tabular-nums mt-1">{allGifts.length}</p>
                <p className="text-[11px] text-emerald-400 mt-1 tabular-nums">{activeGiftsCount} active live</p>
              </div>
              <div className="bg-[#131822] border border-white/[0.08] rounded-2xl p-3.5">
                <p className="text-xs text-slate-400">Animated Gifts</p>
                <p className="text-2xl font-bold text-amber-400 tabular-nums mt-1">{animatedGiftsCount}</p>
                <p className="text-[11px] text-slate-400 mt-1">WebM · SVG · MP4 · PNG</p>
              </div>
              <div className="bg-[#131822] border border-white/[0.08] rounded-2xl p-3.5">
                <p className="text-xs text-slate-400">Catalog & Cosmetics</p>
                <p className="text-2xl font-bold text-white tabular-nums mt-1">
                  {categories.length + frames.length + entryEffects.length + storeItems.length}
                </p>
                <p className="text-[11px] text-slate-400 mt-1 tabular-nums">
                  {categories.length} cats · {frames.length} frames · {storeItems.length} store
                </p>
              </div>
              <div className="bg-[#131822] border border-white/[0.08] rounded-2xl p-3.5">
                <p className="text-xs text-slate-400">Live Controls</p>
                <p className="text-2xl font-bold text-emerald-400 tabular-nums mt-1">
                  {appConfig.maintenanceMode ? 'Paused' : 'Active'}
                </p>
                <p className="text-[11px] text-slate-400 mt-1 tabular-nums">
                  {banners.filter((b) => b.isActive).length} active banners
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveModule('kyc_management')}
                className="bg-[#131822] border border-amber-500/25 rounded-2xl p-3.5 text-left active:scale-[0.98] transition"
              >
                <p className="text-xs text-slate-400">KYC Verification</p>
                <p className="text-2xl font-bold text-amber-400 tabular-nums mt-1">{pendingKycCount}</p>
                <p className="text-[11px] text-slate-400 mt-1 tabular-nums">
                  pending · {kycRequests.length} total
                </p>
              </button>
              <button
                type="button"
                onClick={() => setActiveModule('withdrawal_management')}
                className="bg-[#131822] border border-emerald-500/25 rounded-2xl p-3.5 text-left active:scale-[0.98] transition"
              >
                <p className="text-xs text-slate-400">Withdrawals</p>
                <p className="text-2xl font-bold text-emerald-400 tabular-nums mt-1">
                  {pendingWithdrawalsCount}
                </p>
                <p className="text-[11px] text-slate-400 mt-1 tabular-nums">
                  pending · Rs. {Math.round(totalPaidWithdrawalsPkr).toLocaleString()} paid
                </p>
              </button>
              <button
                type="button"
                onClick={() => setActiveModule('coin_orders')}
                className="col-span-2 bg-[#131822] border border-amber-500/25 rounded-2xl p-3.5 text-left active:scale-[0.98] transition flex items-center justify-between gap-3"
              >
                <div>
                  <p className="text-xs text-slate-400">WhatsApp Coin Top-Up Orders</p>
                  <p className="text-2xl font-bold text-amber-400 tabular-nums mt-0.5">
                    {pendingCoinOrdersCount} pending
                  </p>
                  <p className="text-[11px] text-slate-400 mt-0.5 truncate">
                    {appConfig.rechargeWhatsAppNumber
                      ? `WhatsApp: ${appConfig.rechargeWhatsAppNumber}`
                      : 'Tap to set your Official Recharge WhatsApp Number'}
                  </p>
                </div>
                <div className="w-10 h-10 rounded-xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-amber-400 shrink-0">
                  <Coins className="w-5 h-5" />
                </div>
              </button>
            </div>

            {/* Quick Action Bar */}
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => {
                  setActiveModule('gifts');
                  setEditingGift(null);
                }}
                className="h-12 rounded-2xl bg-amber-500 text-slate-950 font-semibold text-xs flex items-center justify-center gap-1.5 active:scale-[0.98] transition"
              >
                <Plus className="w-4 h-4" /> Add New Gift
              </button>
              <button
                type="button"
                onClick={() => setActiveModule('media_library')}
                className="h-12 rounded-2xl bg-[#131822] border border-white/[0.1] text-white font-semibold text-xs flex items-center justify-center gap-1.5 active:scale-[0.98] transition"
              >
                <Images className="w-4 h-4 text-amber-400" /> Open Media Library
              </button>
            </div>

            {/* All Management Modules Grid */}
            <div className="space-y-2">
              <h2 className="text-xs font-semibold text-slate-400 uppercase tracking-wider px-1">
                All App Control Modules
              </h2>
              <div className="grid grid-cols-2 gap-2.5">
                {MODULES.filter(
                  (m) => m.id !== 'overview' && (!m.masterOnly || isFactoryResetMasterEmail(verifiedEmail))
                ).map((m) => {
                  const Icon = m.icon;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setActiveModule(m.id)}
                      className={`rounded-2xl p-3.5 text-left space-y-2 active:scale-[0.98] transition ${
                        m.masterOnly
                          ? 'bg-red-950/35 border border-red-500/35 hover:border-red-400/60'
                          : 'bg-[#131822] border border-white/[0.08] hover:border-amber-500/30'
                      }`}
                    >
                      <div className="w-9 h-9 rounded-xl bg-amber-500/12 border border-amber-500/20 flex items-center justify-center text-amber-400">
                        <Icon className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-white">{m.label}</p>
                        <p className="text-[11px] text-slate-400 mt-0.5 line-clamp-2">{m.desc}</p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* GIFTS MANAGEMENT MODULE */}
        {activeModule === 'gifts' && (
          <div className="space-y-3">
            {/* Search & Filter Card */}
            <div className="bg-[#131822] border border-white/[0.08] rounded-2xl p-3.5 space-y-2.5">
              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={giftSearch}
                  onChange={(e) => setGiftSearch(e.target.value)}
                  placeholder="Search gift name, ID, category..."
                  className="w-full h-11 pl-9 pr-3 rounded-xl bg-[#0B0E14] border border-white/[0.08] text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-amber-500/50"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <select
                  value={giftCategoryFilter}
                  onChange={(e) => setGiftCategoryFilter(e.target.value)}
                  className="h-10 px-3 rounded-xl bg-[#0B0E14] border border-white/[0.08] text-xs text-white"
                >
                  <option value="all">All Categories ({allGifts.length})</option>
                  {categories.map((c) => (
                    <option key={c.id} value={c.name}>
                      {c.icon} {c.name}
                    </option>
                  ))}
                </select>
                <select
                  value={giftStatusFilter}
                  onChange={(e) => setGiftStatusFilter(e.target.value as any)}
                  className="h-10 px-3 rounded-xl bg-[#0B0E14] border border-white/[0.08] text-xs text-white"
                >
                  <option value="all">All Statuses</option>
                  <option value="active">Active Only</option>
                  <option value="inactive">Inactive Only</option>
                  <option value="animated">Animated Only</option>
                </select>
              </div>

              {allGifts.length > 0 && (
                <div className="flex items-center justify-between pt-1 border-t border-white/[0.06]">
                  <span className="text-[11px] text-slate-400">
                    Total active &amp; saved gifts: <strong className="text-white">{allGifts.length}</strong>
                  </span>
                  <button
                    type="button"
                    onClick={() => setShowClearAllGiftsConfirm(true)}
                    className="h-9 px-3 rounded-xl bg-rose-500/15 border border-rose-500/30 text-rose-300 text-[11px] font-semibold flex items-center gap-1.5 active:scale-95 transition"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    Reset All Gifts to 0
                  </button>
                </div>
              )}
            </div>

            {/* Gifts List */}
            <div className="space-y-2.5">
              {filteredGifts.map((gift) => {
                const isActive = gift.status === 'published';
                const hasAnim = Boolean(gift.optimizedFileUrl || gift.animationUrl || gift.originalFileUrl);
                return (
                  <div
                    key={gift.id}
                    className="bg-[#131822] border border-white/[0.08] rounded-2xl p-3 flex items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-13 h-13 w-12 h-12 rounded-xl bg-[#0B0E14] border border-white/[0.08] flex items-center justify-center overflow-hidden shrink-0">
                        {gift.thumbnailUrl ? (
                          <ResolvedMediaImg
                            src={gift.thumbnailUrl}
                            alt={gift.name}
                            loading="lazy"
                            className="w-full h-full object-contain p-1"
                            fallback={<span className="text-2xl">{gift.icon || '🎁'}</span>}
                          />
                        ) : (
                          <span className="text-2xl">{gift.icon || '🎁'}</span>
                        )}
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <p className="text-sm font-semibold text-white truncate">{gift.name}</p>
                          {hasAnim && (
                            <span className="px-1.5 py-0.5 rounded bg-violet-500/20 text-violet-300 text-[10px] font-semibold uppercase shrink-0">
                              {gift.format}
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-amber-300 font-medium tabular-nums mt-0.5">
                          {gift.coins.toLocaleString()} coins · {gift.category}
                        </p>
                        <p className="text-[10px] text-slate-400 tabular-nums mt-0.5">
                          Opacity {gift.opacity ?? 95}% · Vol {gift.volume ?? 100}% · Order #{gift.displayOrder ?? gift.priority ?? 50}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={async () => {
                          try {
                            const updated = await toggleSuperAdminGiftActive(gift);
                            showToast(
                              `"${updated.name}" is now ${updated.status === 'published' ? 'Active' : 'Inactive'}.`,
                              'success'
                            );
                          } catch (err: any) {
                            showToast(err?.message || 'Unable to toggle gift status', 'error');
                          }
                        }}
                        aria-label={isActive ? 'Disable gift' : 'Enable gift'}
                        className={`h-10 px-2.5 rounded-xl text-[11px] font-semibold flex items-center gap-1 ${
                          isActive
                            ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30'
                            : 'bg-white/[0.06] text-slate-400 border border-white/[0.06]'
                        }`}
                      >
                        {isActive ? <CheckCircle2 className="w-3.5 h-3.5" /> : <XCircle className="w-3.5 h-3.5" />}
                        {isActive ? 'On' : 'Off'}
                      </button>

                      <button
                        type="button"
                        onClick={() => setEditingGift(gift)}
                        aria-label="Edit gift"
                        className="w-10 h-10 rounded-xl bg-white/[0.06] text-slate-200 flex items-center justify-center active:scale-95 transition"
                      >
                        <Edit3 className="w-4 h-4" />
                      </button>

                      <button
                        type="button"
                        onClick={() => setDeletingGift(gift)}
                        aria-label="Delete gift"
                        className="w-10 h-10 rounded-xl bg-rose-500/15 text-rose-300 flex items-center justify-center active:scale-95 transition"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                );
              })}

              {filteredGifts.length === 0 && (
                <div className="bg-[#131822] border border-white/[0.08] rounded-2xl p-8 text-center space-y-3">
                  <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center mx-auto">
                    <GiftIcon className="w-6 h-6 text-amber-300" />
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm font-semibold text-white">
                      {allGifts.length === 0 ? 'Gift Catalog is Clean (0 Gifts)' : 'No Matching Gifts'}
                    </p>
                    <p className="text-xs text-slate-400 max-w-xs mx-auto">
                      {allGifts.length === 0
                        ? 'All gift categories and criteria are ready. Add your own gifts anytime and they will go live across rooms immediately.'
                        : 'No gifts match your current search or filter.'}
                    </p>
                  </div>
                  {allGifts.length === 0 && (
                    <button
                      type="button"
                      onClick={() => setEditingGift(null)}
                      className="h-11 px-4 rounded-xl bg-amber-500 text-slate-950 text-xs font-bold inline-flex items-center gap-1.5 active:scale-95 transition"
                    >
                      <Plus className="w-4 h-4" />
                      Add Your First Gift
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>
        )}

        {/* KYC & WITHDRAWAL MANAGEMENT MODULES */}
        {activeModule === 'kyc_management' && (
          <KycManagementModule kycRequests={kycRequests} onToast={showToast} />
        )}
        {activeModule === 'withdrawal_management' && (
          <WithdrawalManagementModule
            withdrawals={withdrawalRequests}
            payments={withdrawalPayments}
            auditLogs={withdrawalAuditLogs}
            onToast={showToast}
          />
        )}
        {activeModule === 'coin_orders' && (
          <CoinOrdersManagementModule
            orders={coinOrders}
            appConfig={appConfig}
            adminEmail={verifiedEmail}
            onToast={showToast}
          />
        )}

        {/* REMAINING MODULES */}
        {activeModule === 'gift_categories' && (
          <GiftCategoriesModule categories={categories} onToast={showToast} />
        )}
        {activeModule === 'gift_animations' && (
          <GiftAnimationsModule
            gifts={allGifts}
            onOpenGiftEditor={(g) => setEditingGift(g)}
            onToast={showToast}
          />
        )}
        {activeModule === 'media_library' && (
          <MediaLibraryModule usedUrls={usedMediaUrls} onToast={showToast} />
        )}
        {activeModule === 'entry_effects' && (
          <EntryEffectsModule items={entryEffects} onToast={showToast} />
        )}
        {activeModule === 'frames' && <FramesModule items={frames} onToast={showToast} />}
        {activeModule === 'badges_levels' && (
          <BadgesLevelsModule
            badges={badges}
            levels={levels}
            levelSystemSettings={levelSystemSettings}
            onToast={showToast}
          />
        )}
        {activeModule === 'vip_svip' && <VipSvipModule tiers={vipTiers} onToast={showToast} />}
        {activeModule === 'store' && <StoreManagementModule items={storeItems} onToast={showToast} />}
        {activeModule === 'banners' && <BannersModule banners={banners} onToast={showToast} />}
        {activeModule === 'party_settings' && (
          <PartyRoomSettingsModule settings={partySettings} onToast={showToast} />
        )}
        {activeModule === 'live_settings' && (
          <LiveRoomSettingsModule settings={liveSettings} onToast={showToast} />
        )}
        {activeModule === 'rtc_engine' && (
          <RtcEngineManagementPanel onToast={showToast} />
        )}
        {activeModule === 'usage_minutes' && (
          <RtcUsageMinutesModule verifiedEmail={verifiedEmail} onToast={showToast} />
        )}
        {activeModule === 'app_config' && <AppConfigModule config={appConfig} onToast={showToast} />}
        {activeModule === 'features' && (
          <FeatureManagementModule flags={featureFlags} onToast={showToast} />
        )}
        {activeModule === 'factory_reset' && isFactoryResetMasterEmail(verifiedEmail) && (
          <FactoryResetModule verifiedEmail={verifiedEmail} onToast={showToast} />
        )}
        </div>
      </main>

      {/* Gift Add / Edit Modal with Live Preview */}
      {editingGift !== undefined && (
        <GiftEditorModal
          editingGift={editingGift}
          categories={categories}
          usedUrls={usedMediaUrls}
          onSaved={() => setEditingGift(undefined)}
          onClose={() => setEditingGift(undefined)}
          onToast={showToast}
        />
      )}

      {/* Delete Gift Confirmation Dialog */}
      {deletingGift && (
        <div className="fixed inset-0 z-[150] bg-black/80 flex items-center justify-center p-4">
          <div className="w-full max-w-sm bg-[#131822] border border-white/10 rounded-2xl p-5 space-y-4">
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
              <div>
                <h4 className="text-sm font-semibold text-white">Remove Gift "{deletingGift.name}"?</h4>
                <p className="text-xs text-slate-400 mt-1">
                  This removes the gift from the live catalog without affecting past user transactions or wallet history.
                </p>
              </div>
            </div>
            <div className="flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => setDeletingGift(null)}
                className="h-11 px-4 rounded-xl bg-white/[0.06] text-slate-300 text-xs font-medium"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={deletingBusy}
                onClick={async () => {
                  setDeletingBusy(true);
                  try {
                    await deleteSuperAdminGift(deletingGift.id, deletingGift.name);
                    showToast(`Removed gift "${deletingGift.name}".`, 'success');
                    setDeletingGift(null);
                  } catch (err: any) {
                    showToast(err?.message || 'Delete failed', 'error');
                  } finally {
                    setDeletingBusy(false);
                  }
                }}
                className="h-11 px-4 rounded-xl bg-rose-600 text-white text-xs font-semibold disabled:opacity-50"
              >
                {deletingBusy ? 'Removing...' : 'Remove Gift'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Clear All Gifts Confirmation Dialog */}
      {showClearAllGiftsConfirm && (
        <div className="fixed inset-0 z-[150] bg-black/80 flex items-center justify-center p-4">
          <div className="w-full max-w-sm bg-[#131822] border border-white/10 rounded-2xl p-5 space-y-4">
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
              <div>
                <h4 className="text-sm font-semibold text-white">Reset All Gifts to 0?</h4>
                <p className="text-xs text-slate-400 mt-1">
                  This removes all {allGifts.length} gifts from the live catalog and clears cached gift animations. All gift categories, rules, and wallet history remain untouched.
                </p>
              </div>
            </div>
            <div className="flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => setShowClearAllGiftsConfirm(false)}
                className="h-11 px-4 rounded-xl bg-white/[0.06] text-slate-300 text-xs font-medium"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={clearingAllGifts}
                onClick={async () => {
                  setClearingAllGifts(true);
                  try {
                    const res = await clearAllSuperAdminGifts();
                    showToast(`Cleared ${res.deletedCount} gift(s). Catalog is now at 0.`, 'success');
                    setShowClearAllGiftsConfirm(false);
                  } catch (err: any) {
                    showToast(err?.message || 'Failed to clear gifts', 'error');
                  } finally {
                    setClearingAllGifts(false);
                  }
                }}
                className="h-11 px-4 rounded-xl bg-rose-600 text-white text-xs font-semibold disabled:opacity-50"
              >
                {clearingAllGifts ? 'Clearing...' : 'Reset to 0'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Floating Toast Notification */}
      {toast && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[170] w-[calc(100%-2rem)] max-w-sm">
          <div
            className={`px-4 py-3 rounded-2xl border shadow-2xl text-xs font-medium flex items-center gap-2 ${
              toast.type === 'success'
                ? 'bg-emerald-950/95 border-emerald-500/40 text-emerald-200'
                : toast.type === 'error'
                ? 'bg-rose-950/95 border-rose-500/40 text-rose-200'
                : 'bg-[#131822]/95 border-white/15 text-slate-100'
            }`}
          >
            <span className="flex-1">{toast.message}</span>
          </div>
        </div>
      )}
    </div>
  );
};
