import React, { useRef, useState } from 'react';
import { useApp } from '../context/AppContext';
import { useTheme } from '../context/ThemeContext';
import {
  ArrowLeft,
  Bell,
  ChevronRight,
  CreditCard,
  FileText,
  Globe,
  HelpCircle,
  History,
  Image as ImageIcon,
  Info,
  KeyRound,
  Lock,
  LogOut,
  Moon,
  Plus,
  Radio,
  Receipt,
  Shield,
  ShieldAlert,
  ShieldCheck,
  Sun,
  Trash2,
  User as UserIcon,
  UserX,
  Users,
  Wallet,
  X,
  Check,
  Loader2,
  Crown,
} from 'lucide-react';
import { APP_VERSION } from '../utils/appVersion';
import { isCurrentAuthUserSuperAdmin } from '../services/superAdminService';
import { getKycStatusMeta } from '../services/kycService';
import {
  maskAccountNumber,
  WITHDRAWAL_METHOD_LABELS,
} from '../services/withdrawalService';
import { auth, db, sendPasswordReset } from '../services/firebase';
import { doc, setDoc } from 'firebase/firestore';
import type { SavedPaymentMethod, UserPrivacySettings, WithdrawalMethod } from '../types';

type ActiveModal =
  | null
  | 'edit_profile'
  | 'account_security'
  | 'broadcast_quality'
  | 'custom_background'
  | 'language'
  | 'payment_methods'
  | 'blocked_users'
  | 'privacy_settings'
  | 'security_settings'
  | 'help_support'
  | 'about'
  | 'logout_confirm';

const DEFAULT_PRIVACY: UserPrivacySettings = {
  whoCanMessage: 'everyone',
  showOnlineStatus: true,
  showProfileVisitors: true,
  allowLiveInvites: true,
  allowGiftNotifications: true,
};

const LANGUAGES = [
  { code: 'en', label: 'English', native: 'English' },
  { code: 'ur', label: 'Urdu', native: 'اردو' },
  { code: 'ar', label: 'Arabic', native: 'العربية' },
  { code: 'hi', label: 'Hindi', native: 'हिन्दी' },
  { code: 'tr', label: 'Turkish', native: 'Türkçe' },
];

const QUALITY_OPTIONS: Array<{ id: 'auto' | 'low' | 'medium' | 'high'; label: string; detail: string }> = [
  { id: 'auto', label: 'Auto (Recommended)', detail: 'Adapts dynamically to your network speed' },
  { id: 'high', label: 'High (720p HD)', detail: 'Best video clarity for strong Wi-Fi / 5G' },
  { id: 'medium', label: 'Medium (480p)', detail: 'Balanced quality and mobile data usage' },
  { id: 'low', label: 'Data Saver (360p)', detail: 'Smooth playback on slower connections' },
];

interface SettingsRowProps {
  icon: React.ReactNode;
  iconBg?: string;
  label: string;
  value?: string;
  valueClassName?: string;
  statusDotClass?: string;
  onClick?: () => void;
  rightElement?: React.ReactNode;
  danger?: boolean;
  isLast?: boolean;
}

const SettingsRow: React.FC<SettingsRowProps> = ({
  icon,
  iconBg = 'bg-white/[0.06] text-zinc-200',
  label,
  value,
  valueClassName = 'text-zinc-400',
  statusDotClass,
  onClick,
  rightElement,
  danger = false,
  isLast = false,
}) => {
  const interactive = Boolean(onClick);
  const Wrapper: any = interactive ? 'button' : 'div';
  return (
    <Wrapper
      type={interactive ? 'button' : undefined}
      onClick={onClick}
      className={`w-full min-h-[52px] px-4 py-3 flex items-center justify-between gap-3 text-left transition-colors ${
        interactive ? 'hover:bg-white/[0.04] active:bg-white/[0.07] cursor-pointer' : ''
      } ${!isLast ? 'border-b border-white/[0.06]' : ''}`}
    >
      <div className="flex items-center gap-3.5 min-w-0">
        <div
          className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
            danger ? 'bg-rose-500/15 text-rose-400' : iconBg
          }`}
        >
          {icon}
        </div>
        <span
          className={`text-[14px] font-medium truncate ${
            danger ? 'text-rose-400' : 'text-zinc-900 dark:text-zinc-100'
          }`}
        >
          {label}
        </span>
      </div>

      <div className="flex items-center gap-2 shrink-0">
        {value && (
          <span className={`text-xs font-medium flex items-center gap-1.5 ${valueClassName}`}>
            {statusDotClass && <span className={`w-1.5 h-1.5 rounded-full ${statusDotClass}`} />}
            <span className="truncate max-w-[130px]">{value}</span>
          </span>
        )}
        {rightElement}
        {interactive && !rightElement && (
          <ChevronRight className="w-4 h-4 text-zinc-500 shrink-0" />
        )}
      </div>
    </Wrapper>
  );
};

const SectionHeader: React.FC<{ title: string }> = ({ title }) => (
  <div className="px-4 pt-5 pb-2">
    <h2 className="text-[11px] font-semibold uppercase tracking-[0.08em] text-zinc-500 dark:text-zinc-400">
      {title}
    </h2>
  </div>
);

export const SettingsScreen: React.FC = () => {
  const {
    navigateBack,
    setCurrentScreen,
    currentUser,
    updateUserProfile,
    coins,
    diamonds,
    userKyc,
    myWithdrawals,
    openWalletSection,
    logoutFirebase,
    notificationPreferences,
    setShowPushSettingsModal,
    savedAccounts,
    setShowAccountSwitcherModal,
    saveUserPaymentMethods,
    updateUserPrivacySettings,
    updateStreamQualityPreference,
    updateAppLanguage,
    unblockUserById,
    realUsers,
  } = useApp();
  const { theme, toggleTheme, customAppBackground, setCustomAppBackground } = useTheme();

  const [activeModal, setActiveModal] = useState<ActiveModal>(null);
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const bgFileInputRef = useRef<HTMLInputElement | null>(null);

  // Edit Profile form state
  const [editDisplayName, setEditDisplayName] = useState(currentUser.displayName || '');
  const [editBio, setEditBio] = useState(currentUser.bio || '');
  const [editCountry, setEditCountry] = useState(currentUser.country || 'Pakistan');
  const [savingProfile, setSavingProfile] = useState(false);

  // Security password reset state
  const [sendingReset, setSendingReset] = useState(false);

  // Payment method form state
  const [pmMethod, setPmMethod] = useState<WithdrawalMethod>('jazzcash');
  const [pmTitle, setPmTitle] = useState('');
  const [pmNumber, setPmNumber] = useState('');
  const [pmBankName, setPmBankName] = useState('');
  const [savingPm, setSavingPm] = useState(false);

  // Privacy state
  const currentPrivacy: UserPrivacySettings = {
    ...DEFAULT_PRIVACY,
    ...(currentUser.privacySettings || {}),
  };

  // Support ticket state
  const [supportSubject, setSupportSubject] = useState('');
  const [supportCategory, setSupportCategory] = useState('Account & KYC');
  const [supportMessage, setSupportMessage] = useState('');
  const [submittingTicket, setSubmittingTicket] = useState(false);

  const canAccessSuperAdmin = isCurrentAuthUserSuperAdmin(currentUser.email);
  const effectiveKycStatus = userKyc?.status || currentUser.kycStatus || 'not_verified';
  const kycMeta = getKycStatusMeta(effectiveKycStatus);
  const savedPaymentMethods = currentUser.savedPaymentMethods || [];
  const blockedIds = currentUser.blockedUserIds || [];
  const pendingWithdrawalsCount = myWithdrawals.filter(
    (w) => w.status === 'pending' || w.status === 'approved' || w.status === 'processing'
  ).length;
  const currentQuality = currentUser.streamQualityPreference || 'auto';
  const currentLanguage =
    LANGUAGES.find((l) => l.code === (currentUser.appLanguage || 'en'))?.label || 'English';

  const showToast = (msg: string) => {
    setToastMsg(msg);
    window.setTimeout(() => setToastMsg(null), 2800);
  };

  const openEditProfile = () => {
    setEditDisplayName(currentUser.displayName || '');
    setEditBio(currentUser.bio || '');
    setEditCountry(currentUser.country || 'Pakistan');
    setActiveModal('edit_profile');
  };

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = editDisplayName.trim();
    if (cleanName.length < 2) {
      showToast('Display name must be at least 2 characters.');
      return;
    }
    setSavingProfile(true);
    try {
      updateUserProfile({
        displayName: cleanName,
        bio: editBio.trim().slice(0, 200),
        country: editCountry.trim().slice(0, 60),
      });
      setActiveModal(null);
      showToast('Profile updated successfully.');
    } finally {
      setSavingProfile(false);
    }
  };

  const handleSendPasswordReset = async () => {
    const email = auth.currentUser?.email || currentUser.email;
    if (!email) {
      showToast('No email address is linked to this account.');
      return;
    }
    setSendingReset(true);
    try {
      await sendPasswordReset(email);
      showToast(`Password reset link sent to ${email}`);
    } catch (err: any) {
      showToast(err?.message || 'Unable to send password reset email right now.');
    } finally {
      setSendingReset(false);
    }
  };

  const handleBackgroundFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !file.type.startsWith('image/')) {
      showToast('Please choose a valid image file.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = String(reader.result || '');
      if (dataUrl) {
        setCustomAppBackground(dataUrl);
        setActiveModal(null);
        showToast('Custom app background updated.');
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const handleAddPaymentMethod = async (e: React.FormEvent) => {
    e.preventDefault();
    const title = pmTitle.trim();
    const num = pmNumber.trim().replace(/\s+/g, '');
    const bank = pmBankName.trim();
    if (title.length < 2 || num.length < 8) {
      showToast('Please enter a valid account title and account number.');
      return;
    }
    if (pmMethod === 'bank_transfer' && bank.length < 2) {
      showToast('Please enter your bank name.');
      return;
    }
    setSavingPm(true);
    try {
      const nextMethod: SavedPaymentMethod = {
        id: `pm_${Date.now()}`,
        method: pmMethod,
        label:
          pmMethod === 'bank_transfer'
            ? `${bank} (${maskAccountNumber(num)})`
            : `${WITHDRAWAL_METHOD_LABELS[pmMethod]} (${maskAccountNumber(num)})`,
        accountTitle: title,
        accountNumber: num,
        maskedAccountNumber: maskAccountNumber(num),
        bankName: pmMethod === 'bank_transfer' ? bank : undefined,
        isDefault: savedPaymentMethods.length === 0,
        createdAt: new Date().toISOString(),
      };
      await saveUserPaymentMethods([nextMethod, ...savedPaymentMethods]);
      setPmTitle('');
      setPmNumber('');
      setPmBankName('');
      showToast('Payment method saved.');
    } finally {
      setSavingPm(false);
    }
  };

  const handleDeletePaymentMethod = async (id: string) => {
    const next = savedPaymentMethods.filter((m) => m.id !== id);
    await saveUserPaymentMethods(next);
    showToast('Payment method removed.');
  };

  const handleSetDefaultPaymentMethod = async (id: string) => {
    const next = savedPaymentMethods.map((m) => ({ ...m, isDefault: m.id === id }));
    await saveUserPaymentMethods(next);
    showToast('Default payment method updated.');
  };

  const handleSubmitSupportTicket = async (e: React.FormEvent) => {
    e.preventDefault();
    if (supportSubject.trim().length < 3 || supportMessage.trim().length < 10) {
      showToast('Please provide a subject and at least 10 characters of detail.');
      return;
    }
    const uid = auth.currentUser?.uid || currentUser.id;
    if (!uid) return;
    setSubmittingTicket(true);
    try {
      const ticketId = `ticket_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
      await setDoc(doc(db, 'support_tickets', ticketId), {
        id: ticketId,
        userId: uid,
        uid,
        username: currentUser.username || '',
        displayName: currentUser.displayName || '',
        email: currentUser.email || auth.currentUser?.email || '',
        category: supportCategory,
        subject: supportSubject.trim(),
        message: supportMessage.trim(),
        status: 'open',
        createdAt: new Date().toISOString(),
        createdAtMs: Date.now(),
      });
      setSupportSubject('');
      setSupportMessage('');
      setActiveModal(null);
      showToast('Support request submitted. Our team will respond shortly.');
    } catch (err: any) {
      showToast(err?.message || 'Unable to submit support request right now.');
    } finally {
      setSubmittingTicket(false);
    }
  };

  return (
    <div className="w-full h-full min-h-0 flex flex-col bg-[#F5F3FA] dark:bg-[#09070F] text-zinc-900 dark:text-white">
      {/* Clean Sticky Header */}
      <header className="shrink-0 sticky top-0 z-20 bg-[#F5F3FA]/95 dark:bg-[#09070F]/95 backdrop-blur-md border-b border-black/[0.06] dark:border-white/[0.07] px-3 h-14 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={navigateBack}
            aria-label="Go back"
            className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-black/5 dark:hover:bg-white/[0.07] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="text-[17px] font-bold tracking-tight">Settings</h1>
        </div>
        <span className="text-[11px] font-mono text-zinc-500 pr-2">
          ID: {currentUser.uniqueId}
        </span>
      </header>

      {/* Main Scrollable Settings List */}
      <div className="flex-1 overflow-y-auto overscroll-contain pb-10">
        {/* Compact Account Identity Strip */}
        <button
          type="button"
          onClick={openEditProfile}
          className="w-full px-4 py-3.5 flex items-center justify-between gap-3 bg-white dark:bg-[#120D22] border-b border-black/[0.06] dark:border-white/[0.06] hover:bg-black/[0.02] dark:hover:bg-white/[0.03] transition-colors cursor-pointer"
        >
          <div className="flex items-center gap-3 min-w-0">
            <img
              src={currentUser.avatar}
              alt={currentUser.displayName}
              className="w-12 h-12 rounded-full object-cover border border-white/15 shrink-0"
            />
            <div className="min-w-0 text-left">
              <div className="flex items-center gap-1.5">
                <p className="text-[15px] font-bold truncate">{currentUser.displayName}</p>
                {effectiveKycStatus === 'approved' && (
                  <ShieldCheck className="w-4 h-4 text-sky-400 shrink-0" />
                )}
              </div>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 truncate">
                @{currentUser.username} · {currentUser.email || 'Alpha Mate Account'}
              </p>
            </div>
          </div>
          <ChevronRight className="w-4 h-4 text-zinc-500 shrink-0" />
        </button>

        {/* 1. ACCOUNT */}
        <SectionHeader title="Account" />
        <div className="bg-white dark:bg-[#120D22] border-y border-black/[0.06] dark:border-white/[0.06]">
          <SettingsRow
            icon={<UserIcon className="w-4 h-4" />}
            iconBg="bg-violet-500/15 text-violet-400"
            label="Edit Profile"
            onClick={openEditProfile}
          />
          <SettingsRow
            icon={<KeyRound className="w-4 h-4" />}
            iconBg="bg-sky-500/15 text-sky-400"
            label="Account Security & 2FA"
            value={currentUser.emailVerified ? 'Protected' : 'Action needed'}
            valueClassName={currentUser.emailVerified ? 'text-emerald-400' : 'text-amber-400'}
            onClick={() => setActiveModal('account_security')}
          />
          <SettingsRow
            icon={<ShieldCheck className="w-4 h-4" />}
            iconBg={
              effectiveKycStatus === 'approved'
                ? 'bg-emerald-500/15 text-emerald-400'
                : effectiveKycStatus === 'pending'
                ? 'bg-amber-500/15 text-amber-400'
                : effectiveKycStatus === 'rejected'
                ? 'bg-rose-500/15 text-rose-400'
                : 'bg-zinc-500/15 text-zinc-300'
            }
            label="KYC Verification"
            value={kycMeta.shortLabel}
            valueClassName={kycMeta.colorClass}
            statusDotClass={kycMeta.dotClass}
            onClick={() => setCurrentScreen('kyc_verification')}
          />
          <SettingsRow
            icon={<Users className="w-4 h-4" />}
            iconBg="bg-fuchsia-500/15 text-fuchsia-400"
            label="Multi-Account Management"
            value={`${Math.max(1, savedAccounts.length)} saved`}
            onClick={() => setShowAccountSwitcherModal(true)}
            isLast
          />
        </div>

        {/* 2. PREFERENCES */}
        <SectionHeader title="Preferences" />
        <div className="bg-white dark:bg-[#120D22] border-y border-black/[0.06] dark:border-white/[0.06]">
          <SettingsRow
            icon={<Bell className="w-4 h-4" />}
            iconBg="bg-amber-500/15 text-amber-400"
            label="Push Notifications"
            value={notificationPreferences.enabled ? 'On' : 'Paused'}
            valueClassName={notificationPreferences.enabled ? 'text-emerald-400' : 'text-zinc-400'}
            onClick={() => setShowPushSettingsModal(true)}
          />
          <SettingsRow
            icon={<Radio className="w-4 h-4" />}
            iconBg="bg-pink-500/15 text-pink-400"
            label="Live Broadcast Quality"
            value={currentQuality.toUpperCase()}
            onClick={() => setActiveModal('broadcast_quality')}
          />
          <SettingsRow
            icon={theme === 'dark' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
            iconBg="bg-indigo-500/15 text-indigo-400"
            label="Theme Mode"
            value={theme === 'dark' ? 'Dark' : 'Light'}
            onClick={toggleTheme}
            rightElement={
              <span
                className={`w-10 h-6 rounded-full p-0.5 transition-colors flex items-center ${
                  theme === 'dark' ? 'bg-violet-600 justify-end' : 'bg-zinc-400 justify-start'
                }`}
              >
                <span className="w-5 h-5 rounded-full bg-white shadow-sm" />
              </span>
            }
          />
          <SettingsRow
            icon={<ImageIcon className="w-4 h-4" />}
            iconBg="bg-teal-500/15 text-teal-400"
            label="Custom App Background"
            value={customAppBackground ? 'Custom' : 'Default'}
            onClick={() => setActiveModal('custom_background')}
          />
          <SettingsRow
            icon={<Globe className="w-4 h-4" />}
            iconBg="bg-blue-500/15 text-blue-400"
            label="Language"
            value={currentLanguage}
            onClick={() => setActiveModal('language')}
            isLast
          />
        </div>

        {/* 3. FINANCE & WALLET */}
        <SectionHeader title="Finance & Wallet" />
        <div className="bg-white dark:bg-[#120D22] border-y border-black/[0.06] dark:border-white/[0.06]">
          <SettingsRow
            icon={<Wallet className="w-4 h-4" />}
            iconBg="bg-emerald-500/15 text-emerald-400"
            label="Wallet"
            value={`${coins.toLocaleString()} Coins · ${diamonds.toLocaleString()} 💎`}
            onClick={() => openWalletSection('gifting')}
          />
          <SettingsRow
            icon={<CreditCard className="w-4 h-4" />}
            iconBg="bg-cyan-500/15 text-cyan-400"
            label="Payment Methods"
            value={
              savedPaymentMethods.length > 0
                ? `${savedPaymentMethods.length} linked`
                : 'Add method'
            }
            onClick={() => setActiveModal('payment_methods')}
          />
          <SettingsRow
            icon={<Receipt className="w-4 h-4" />}
            iconBg="bg-purple-500/15 text-purple-400"
            label="Withdrawals & History"
            value={
              pendingWithdrawalsCount > 0
                ? `${pendingWithdrawalsCount} active`
                : `${myWithdrawals.length} records`
            }
            valueClassName={pendingWithdrawalsCount > 0 ? 'text-amber-400' : 'text-zinc-400'}
            onClick={() => setCurrentScreen('withdrawal')}
          />
          <SettingsRow
            icon={<History className="w-4 h-4" />}
            iconBg="bg-violet-500/15 text-violet-400"
            label="Transaction History"
            onClick={() => openWalletSection('history')}
            isLast
          />
        </div>

        {/* 4. PRIVACY & SAFETY */}
        <SectionHeader title="Privacy & Safety" />
        <div className="bg-white dark:bg-[#120D22] border-y border-black/[0.06] dark:border-white/[0.06]">
          <SettingsRow
            icon={<UserX className="w-4 h-4" />}
            iconBg="bg-rose-500/15 text-rose-400"
            label="Blocked Users"
            value={blockedIds.length > 0 ? `${blockedIds.length}` : 'None'}
            onClick={() => setActiveModal('blocked_users')}
          />
          <SettingsRow
            icon={<Lock className="w-4 h-4" />}
            iconBg="bg-indigo-500/15 text-indigo-400"
            label="Privacy Settings"
            onClick={() => setActiveModal('privacy_settings')}
          />
          <SettingsRow
            icon={<Shield className="w-4 h-4" />}
            iconBg="bg-emerald-500/15 text-emerald-400"
            label="Security Settings"
            onClick={() => setActiveModal('security_settings')}
            isLast
          />
        </div>

        {/* 5. SUPPORT & INFORMATION */}
        <SectionHeader title="Support & Information" />
        <div className="bg-white dark:bg-[#120D22] border-y border-black/[0.06] dark:border-white/[0.06]">
          <SettingsRow
            icon={<HelpCircle className="w-4 h-4" />}
            iconBg="bg-sky-500/15 text-sky-400"
            label="Help & Support"
            onClick={() => setActiveModal('help_support')}
          />
          <SettingsRow
            icon={<Info className="w-4 h-4" />}
            iconBg="bg-violet-500/15 text-violet-400"
            label="About Alpha Mate"
            onClick={() => setActiveModal('about')}
          />
          <SettingsRow
            icon={<FileText className="w-4 h-4" />}
            iconBg="bg-zinc-500/15 text-zinc-300"
            label="Terms & Conditions"
            onClick={() => setCurrentScreen('terms_conditions')}
          />
          <SettingsRow
            icon={<ShieldAlert className="w-4 h-4" />}
            iconBg="bg-zinc-500/15 text-zinc-300"
            label="Privacy Policy"
            onClick={() => setCurrentScreen('privacy_policy')}
          />
          <SettingsRow
            icon={<Info className="w-4 h-4" />}
            iconBg="bg-zinc-500/15 text-zinc-400"
            label="App Version"
            value={`v${APP_VERSION}`}
            isLast
          />
        </div>

        {/* Authorized Super Admin Entry (Strictly hidden from all normal users) */}
        {canAccessSuperAdmin && (
          <>
            <SectionHeader title="Administration" />
            <div className="bg-white dark:bg-[#120D22] border-y border-black/[0.06] dark:border-white/[0.06]">
              <SettingsRow
                icon={<Crown className="w-4 h-4" />}
                iconBg="bg-amber-500/15 text-amber-400"
                label="Super Admin Console"
                value="KYC & Withdrawals"
                valueClassName="text-amber-400"
                onClick={() => setCurrentScreen('super_admin')}
                isLast
              />
            </div>
          </>
        )}

        {/* 6. ACCOUNT ACTIONS */}
        <SectionHeader title="Account Actions" />
        <div className="bg-white dark:bg-[#120D22] border-y border-black/[0.06] dark:border-white/[0.06]">
          <SettingsRow
            icon={<Trash2 className="w-4 h-4" />}
            label="Delete or Deactivate Account"
            danger
            onClick={() => setCurrentScreen('delete_account')}
          />
          <SettingsRow
            icon={<LogOut className="w-4 h-4" />}
            label="Log Out"
            danger
            onClick={() => setActiveModal('logout_confirm')}
            isLast
          />
        </div>
      </div>

      {/* Hidden File Input for Custom Background */}
      <input
        ref={bgFileInputRef}
        type="file"
        accept="image/*"
        onChange={handleBackgroundFileSelect}
        className="hidden"
      />

      {/* Toast Notification */}
      {toastMsg && (
        <div className="fixed bottom-6 inset-x-4 z-[80] flex justify-center pointer-events-none">
          <div className="px-4 py-2.5 rounded-xl bg-[#1E1436] border border-violet-400/30 text-white text-xs font-medium shadow-xl">
            {toastMsg}
          </div>
        </div>
      )}

      {/* =====================================================================
          FUNCTIONAL SUB-SHEETS / MODALS
          ===================================================================== */}
      {activeModal && (
        <div
          className="fixed inset-0 z-[70] bg-black/75 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
          onClick={() => setActiveModal(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md max-h-[85dvh] overflow-y-auto rounded-t-3xl sm:rounded-2xl bg-[#120D22] border border-white/10 text-white shadow-2xl"
          >
            {/* Modal Header */}
            <div className="sticky top-0 z-10 px-5 py-4 bg-[#120D22] border-b border-white/[0.08] flex items-center justify-between">
              <h3 className="text-sm font-bold tracking-tight">
                {activeModal === 'edit_profile' && 'Edit Profile'}
                {activeModal === 'account_security' && 'Account Security & 2FA'}
                {activeModal === 'broadcast_quality' && 'Live Broadcast Quality'}
                {activeModal === 'custom_background' && 'Custom App Background'}
                {activeModal === 'language' && 'App Language'}
                {activeModal === 'payment_methods' && 'Payment Methods'}
                {activeModal === 'blocked_users' && 'Blocked Users'}
                {activeModal === 'privacy_settings' && 'Privacy Settings'}
                {activeModal === 'security_settings' && 'Security Settings'}
                {activeModal === 'help_support' && 'Help & Support'}
                {activeModal === 'about' && 'About Alpha Mate'}
                {activeModal === 'logout_confirm' && 'Log Out'}
              </h3>
              <button
                type="button"
                onClick={() => setActiveModal(null)}
                className="w-8 h-8 rounded-full bg-white/[0.07] hover:bg-white/[0.12] flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-5">
              {activeModal === 'edit_profile' && (
                <form onSubmit={handleSaveProfile} className="space-y-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-zinc-400">Display Name</label>
                    <input
                      type="text"
                      value={editDisplayName}
                      onChange={(e) => setEditDisplayName(e.target.value)}
                      maxLength={40}
                      required
                      className="w-full h-11 px-3.5 rounded-xl bg-white/[0.05] border border-white/10 text-sm text-white focus:border-violet-400 focus:outline-none"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-zinc-400">Bio</label>
                    <textarea
                      value={editBio}
                      onChange={(e) => setEditBio(e.target.value)}
                      rows={3}
                      maxLength={200}
                      className="w-full p-3.5 rounded-xl bg-white/[0.05] border border-white/10 text-sm text-white focus:border-violet-400 focus:outline-none resize-none"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-zinc-400">Country</label>
                    <input
                      type="text"
                      value={editCountry}
                      onChange={(e) => setEditCountry(e.target.value)}
                      maxLength={60}
                      className="w-full h-11 px-3.5 rounded-xl bg-white/[0.05] border border-white/10 text-sm text-white focus:border-violet-400 focus:outline-none"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={savingProfile}
                    className="w-full h-11 rounded-xl bg-gradient-to-r from-[#7928CA] to-[#EC4899] text-white text-sm font-semibold cursor-pointer disabled:opacity-60"
                  >
                    {savingProfile ? 'Saving...' : 'Save Changes'}
                  </button>
                </form>
              )}

              {activeModal === 'account_security' && (
                <div className="space-y-4">
                  <div className="rounded-xl bg-white/[0.04] border border-white/[0.08] divide-y divide-white/[0.06] text-xs">
                    <div className="p-3.5 flex items-center justify-between">
                      <span className="text-zinc-400">Email Address</span>
                      <span className="font-medium text-white truncate max-w-[200px]">
                        {currentUser.email || 'Not set'}
                      </span>
                    </div>
                    <div className="p-3.5 flex items-center justify-between">
                      <span className="text-zinc-400">Email OTP / Verification</span>
                      <span className={currentUser.emailVerified ? 'text-emerald-400 font-semibold' : 'text-amber-400 font-semibold'}>
                        {currentUser.emailVerified ? 'Verified' : 'Pending'}
                      </span>
                    </div>
                    <div className="p-3.5 flex items-center justify-between">
                      <span className="text-zinc-400">Sign-In Method</span>
                      <span className="capitalize text-white font-medium">
                        {currentUser.authProvider || 'Email'}
                      </span>
                    </div>
                    <div className="p-3.5 flex items-center justify-between">
                      <span className="text-zinc-400">KYC Identity Status</span>
                      <span className={`font-semibold ${kycMeta.colorClass}`}>{kycMeta.label}</span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleSendPasswordReset}
                    disabled={sendingReset}
                    className="w-full h-11 rounded-xl bg-white/[0.08] hover:bg-white/[0.12] border border-white/10 text-sm font-semibold text-white cursor-pointer disabled:opacity-50"
                  >
                    {sendingReset ? 'Sending Reset Link...' : 'Send Password Reset Email'}
                  </button>
                </div>
              )}

              {activeModal === 'broadcast_quality' && (
                <div className="space-y-2">
                  {QUALITY_OPTIONS.map((opt) => {
                    const active = currentQuality === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={async () => {
                          await updateStreamQualityPreference(opt.id);
                          setActiveModal(null);
                          showToast(`Broadcast quality set to ${opt.label}`);
                        }}
                        className={`w-full p-3.5 rounded-xl border flex items-center justify-between gap-3 text-left transition-colors cursor-pointer ${
                          active
                            ? 'bg-violet-500/15 border-violet-400/40'
                            : 'bg-white/[0.03] border-white/[0.08] hover:bg-white/[0.06]'
                        }`}
                      >
                        <div>
                          <p className="text-sm font-semibold text-white">{opt.label}</p>
                          <p className="text-xs text-zinc-400 mt-0.5">{opt.detail}</p>
                        </div>
                        {active && <Check className="w-4 h-4 text-violet-300 shrink-0" />}
                      </button>
                    );
                  })}
                </div>
              )}

              {activeModal === 'custom_background' && (
                <div className="space-y-4">
                  <p className="text-xs text-zinc-400 leading-relaxed">
                    Choose a personal photo from your device gallery to personalize your app backdrop.
                  </p>
                  {customAppBackground && (
                    <div className="rounded-xl overflow-hidden border border-white/10 h-32">
                      <img
                        src={customAppBackground}
                        alt="Custom backdrop preview"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}
                  <div className="flex flex-col gap-2.5">
                    <button
                      type="button"
                      onClick={() => bgFileInputRef.current?.click()}
                      className="w-full h-11 rounded-xl bg-gradient-to-r from-[#7928CA] to-[#EC4899] text-white text-sm font-semibold cursor-pointer"
                    >
                      Choose Photo from Gallery
                    </button>
                    {customAppBackground && (
                      <button
                        type="button"
                        onClick={() => {
                          setCustomAppBackground(null);
                          setActiveModal(null);
                          showToast('Default app background restored.');
                        }}
                        className="w-full h-11 rounded-xl bg-white/[0.07] hover:bg-white/[0.12] text-sm font-medium text-zinc-200 cursor-pointer"
                      >
                        Reset to Default Background
                      </button>
                    )}
                  </div>
                </div>
              )}

              {activeModal === 'language' && (
                <div className="space-y-2">
                  {LANGUAGES.map((lang) => {
                    const active = (currentUser.appLanguage || 'en') === lang.code;
                    return (
                      <button
                        key={lang.code}
                        type="button"
                        onClick={async () => {
                          await updateAppLanguage(lang.code);
                          setActiveModal(null);
                          showToast(`Language updated to ${lang.label}`);
                        }}
                        className={`w-full px-4 py-3 rounded-xl border flex items-center justify-between text-left cursor-pointer ${
                          active
                            ? 'bg-violet-500/15 border-violet-400/40'
                            : 'bg-white/[0.03] border-white/[0.08] hover:bg-white/[0.06]'
                        }`}
                      >
                        <div>
                          <p className="text-sm font-semibold">{lang.label}</p>
                          <p className="text-xs text-zinc-400">{lang.native}</p>
                        </div>
                        {active && <Check className="w-4 h-4 text-violet-300" />}
                      </button>
                    );
                  })}
                </div>
              )}

              {activeModal === 'payment_methods' && (
                <div className="space-y-5">
                  {savedPaymentMethods.length > 0 && (
                    <div className="space-y-2">
                      <p className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">
                        Saved Accounts
                      </p>
                      {savedPaymentMethods.map((pm) => (
                        <div
                          key={pm.id}
                          className="p-3 rounded-xl bg-white/[0.04] border border-white/[0.08] flex items-center justify-between gap-2"
                        >
                          <div className="min-w-0">
                            <p className="text-xs font-semibold text-white truncate">
                              {WITHDRAWAL_METHOD_LABELS[pm.method]}
                              {pm.bankName ? ` · ${pm.bankName}` : ''}
                              {pm.isDefault ? ' (Default)' : ''}
                            </p>
                            <p className="text-[11px] text-zinc-400 truncate">
                              {pm.accountTitle} · {pm.maskedAccountNumber}
                            </p>
                          </div>
                          <div className="flex items-center gap-1.5 shrink-0">
                            {!pm.isDefault && (
                              <button
                                type="button"
                                onClick={() => handleSetDefaultPaymentMethod(pm.id)}
                                className="px-2.5 py-1 rounded-lg bg-white/[0.08] hover:bg-white/[0.15] text-[11px] font-medium cursor-pointer"
                              >
                                Default
                              </button>
                            )}
                            <button
                              type="button"
                              onClick={() => handleDeletePaymentMethod(pm.id)}
                              aria-label="Remove payment method"
                              className="p-1.5 rounded-lg text-rose-400 hover:bg-rose-500/15 cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  <form onSubmit={handleAddPaymentMethod} className="space-y-3 pt-2 border-t border-white/[0.08]">
                    <p className="text-xs font-semibold text-zinc-300 flex items-center gap-1.5">
                      <Plus className="w-3.5 h-3.5" /> Add Withdrawal Account
                    </p>
                    <div className="grid grid-cols-3 gap-2">
                      {(['jazzcash', 'easypaisa', 'bank_transfer'] as WithdrawalMethod[]).map((m) => (
                        <button
                          key={m}
                          type="button"
                          onClick={() => setPmMethod(m)}
                          className={`h-9 rounded-lg text-xs font-semibold border cursor-pointer ${
                            pmMethod === m
                              ? 'bg-violet-600/25 border-violet-400 text-white'
                              : 'bg-white/[0.03] border-white/10 text-zinc-400'
                          }`}
                        >
                          {WITHDRAWAL_METHOD_LABELS[m]}
                        </button>
                      ))}
                    </div>
                    {pmMethod === 'bank_transfer' && (
                      <input
                        type="text"
                        value={pmBankName}
                        onChange={(e) => setPmBankName(e.target.value)}
                        placeholder="Bank Name (e.g., Meezan Bank, HBL)"
                        required
                        className="w-full h-10 px-3 rounded-xl bg-white/[0.05] border border-white/10 text-xs text-white focus:border-violet-400 focus:outline-none"
                      />
                    )}
                    <input
                      type="text"
                      value={pmTitle}
                      onChange={(e) => setPmTitle(e.target.value)}
                      placeholder="Account Holder Full Name"
                      required
                      className="w-full h-10 px-3 rounded-xl bg-white/[0.05] border border-white/10 text-xs text-white focus:border-violet-400 focus:outline-none"
                    />
                    <input
                      type="text"
                      value={pmNumber}
                      onChange={(e) => setPmNumber(e.target.value)}
                      placeholder={
                        pmMethod === 'bank_transfer'
                          ? 'Bank Account Number or IBAN'
                          : 'Mobile Account Number (03XX-XXXXXXX)'
                      }
                      required
                      className="w-full h-10 px-3 rounded-xl bg-white/[0.05] border border-white/10 text-xs text-white focus:border-violet-400 focus:outline-none"
                    />
                    <button
                      type="submit"
                      disabled={savingPm}
                      className="w-full h-10 rounded-xl bg-gradient-to-r from-[#7928CA] to-[#EC4899] text-white text-xs font-semibold cursor-pointer disabled:opacity-60"
                    >
                      {savingPm ? 'Saving...' : 'Save Payment Method'}
                    </button>
                  </form>
                </div>
              )}

              {activeModal === 'blocked_users' && (
                <div className="space-y-3">
                  {blockedIds.length === 0 ? (
                    <p className="text-xs text-zinc-400 py-6 text-center">
                      You have not blocked any users.
                    </p>
                  ) : (
                    blockedIds.map((uid) => {
                      const matched = realUsers.find((u) => u.id === uid);
                      return (
                        <div
                          key={uid}
                          className="p-3 rounded-xl bg-white/[0.04] border border-white/[0.08] flex items-center justify-between gap-3"
                        >
                          <div className="min-w-0">
                            <p className="text-sm font-medium truncate">
                              {matched?.displayName || uid}
                            </p>
                            {matched?.username && (
                              <p className="text-xs text-zinc-400">@{matched.username}</p>
                            )}
                          </div>
                          <button
                            type="button"
                            onClick={async () => {
                              await unblockUserById(uid);
                              showToast('User unblocked.');
                            }}
                            className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/15 text-xs font-semibold cursor-pointer"
                          >
                            Unblock
                          </button>
                        </div>
                      );
                    })
                  )}
                </div>
              )}

              {activeModal === 'privacy_settings' && (
                <div className="space-y-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-zinc-400">Who can message me</label>
                    <div className="grid grid-cols-3 gap-2">
                      {(['everyone', 'followers', 'none'] as const).map((opt) => (
                        <button
                          key={opt}
                          type="button"
                          onClick={() =>
                            updateUserPrivacySettings({ ...currentPrivacy, whoCanMessage: opt })
                          }
                          className={`h-9 rounded-lg text-xs font-semibold capitalize border cursor-pointer ${
                            currentPrivacy.whoCanMessage === opt
                              ? 'bg-violet-600/25 border-violet-400 text-white'
                              : 'bg-white/[0.03] border-white/10 text-zinc-400'
                          }`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>
                  {(
                    [
                      ['showOnlineStatus', 'Show Online Activity Status'],
                      ['showProfileVisitors', 'Allow Profile Visitor Counter'],
                      ['allowLiveInvites', 'Allow Live & PK Guest Invites'],
                    ] as const
                  ).map(([key, label]) => {
                    const enabled = Boolean(currentPrivacy[key]);
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() =>
                          updateUserPrivacySettings({ ...currentPrivacy, [key]: !enabled })
                        }
                        className="w-full py-2.5 flex items-center justify-between gap-3 border-t border-white/[0.06] cursor-pointer"
                      >
                        <span className="text-sm text-zinc-200">{label}</span>
                        <span
                          className={`w-10 h-6 rounded-full p-0.5 flex items-center transition-colors ${
                            enabled ? 'bg-violet-600 justify-end' : 'bg-zinc-700 justify-start'
                          }`}
                        >
                          <span className="w-5 h-5 rounded-full bg-white" />
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}

              {activeModal === 'security_settings' && (
                <div className="space-y-3">
                  <div className="p-3.5 rounded-xl bg-white/[0.04] border border-white/[0.08] space-y-1">
                    <p className="text-xs font-semibold text-white">KYC Identity Protection</p>
                    <p className="text-xs text-zinc-400 leading-relaxed">
                      Withdrawals and Official Verified Badges are strictly protected by Super Admin KYC verification.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveModal(null);
                      setCurrentScreen('kyc_verification');
                    }}
                    className="w-full h-11 rounded-xl bg-white/[0.07] hover:bg-white/[0.12] text-sm font-semibold text-white cursor-pointer"
                  >
                    Open KYC Verification ({kycMeta.shortLabel})
                  </button>
                  <button
                    type="button"
                    onClick={handleSendPasswordReset}
                    disabled={sendingReset}
                    className="w-full h-11 rounded-xl bg-white/[0.07] hover:bg-white/[0.12] text-sm font-semibold text-white cursor-pointer"
                  >
                    {sendingReset ? 'Sending Reset Email...' : 'Reset Account Password'}
                  </button>
                </div>
              )}

              {activeModal === 'help_support' && (
                <form onSubmit={handleSubmitSupportTicket} className="space-y-3.5">
                  <div className="space-y-1">
                    <label className="text-xs font-medium text-zinc-400">Category</label>
                    <select
                      value={supportCategory}
                      onChange={(e) => setSupportCategory(e.target.value)}
                      className="w-full h-10 px-3 rounded-xl bg-[#1C1433] border border-white/10 text-xs text-white focus:border-violet-400 focus:outline-none"
                    >
                      <option value="Account & KYC">Account & KYC Verification</option>
                      <option value="Withdrawals & Wallet">Withdrawals & Wallet</option>
                      <option value="Live & Party">Live Streaming & Party Rooms</option>
                      <option value="Safety & Report">Safety & Abuse Report</option>
                    </select>
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-medium text-zinc-400">Subject</label>
                    <input
                      type="text"
                      value={supportSubject}
                      onChange={(e) => setSupportSubject(e.target.value)}
                      placeholder="Brief summary of your issue"
                      required
                      className="w-full h-10 px-3 rounded-xl bg-white/[0.05] border border-white/10 text-xs text-white focus:border-violet-400 focus:outline-none"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-medium text-zinc-400">Details</label>
                    <textarea
                      value={supportMessage}
                      onChange={(e) => setSupportMessage(e.target.value)}
                      rows={4}
                      placeholder="Describe your request clearly so our support team can assist you quickly."
                      required
                      className="w-full p-3 rounded-xl bg-white/[0.05] border border-white/10 text-xs text-white focus:border-violet-400 focus:outline-none resize-none"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={submittingTicket}
                    className="w-full h-11 rounded-xl bg-gradient-to-r from-[#7928CA] to-[#EC4899] text-white text-sm font-semibold flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
                  >
                    {submittingTicket && <Loader2 className="w-4 h-4 animate-spin" />}
                    <span>{submittingTicket ? 'Submitting...' : 'Submit Support Request'}</span>
                  </button>
                </form>
              )}

              {activeModal === 'about' && (
                <div className="space-y-3 text-xs text-zinc-300 leading-relaxed">
                  <p className="text-sm font-bold text-white">Alpha Mate Live</p>
                  <p>
                    Alpha Mate is a real-time social live streaming, voice party, PK battle, and creator community platform built for authentic interaction and transparent creator earnings.
                  </p>
                  <div className="pt-2 border-t border-white/[0.08] flex items-center justify-between text-zinc-400">
                    <span>Application Version</span>
                    <span className="font-mono text-white">v{APP_VERSION}</span>
                  </div>
                </div>
              )}

              {activeModal === 'logout_confirm' && (
                <div className="space-y-4">
                  <p className="text-sm text-zinc-300">
                    Are you sure you want to log out of{' '}
                    <span className="font-semibold text-white">@{currentUser.username}</span>?
                  </p>
                  <div className="grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() => setActiveModal(null)}
                      className="h-11 rounded-xl bg-white/[0.08] hover:bg-white/[0.12] text-sm font-semibold text-white cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="button"
                      onClick={async () => {
                        setActiveModal(null);
                        await logoutFirebase();
                      }}
                      className="h-11 rounded-xl bg-rose-600 hover:bg-rose-500 text-sm font-semibold text-white cursor-pointer"
                    >
                      Log Out
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
