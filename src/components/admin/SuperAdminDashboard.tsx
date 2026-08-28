import React, { useState } from 'react';
import {
  LayoutDashboard,
  Users,
  CreditCard,
  Bell,
  Shield,
  TrendingUp,
  Download,
  Clock,
  Smartphone,
  ShieldCheck,
  Building2,
  RefreshCw,
  LogOut,
  Sliders,
  CheckCircle2,
  Headphones,
  Key,
  Lock,
  Phone,
  AlertTriangle,
  Fingerprint,
} from 'lucide-react';
import { useRent } from '../../context/RentContext';
import { OverviewTab } from './tabs/OverviewTab';
import { UserManagementTab } from './tabs/UserManagementTab';
import { PaymentTrackingTab } from './tabs/PaymentTrackingTab';
import { NotificationTemplatesTab } from './tabs/NotificationTemplatesTab';
import { RolePermissionsTab } from './tabs/RolePermissionsTab';
import { AnalyticsTab } from './tabs/AnalyticsTab';
import { DataExportTab } from './tabs/DataExportTab';
import { AuditLogsTab } from './tabs/AuditLogsTab';
import { SecurityVaultTab } from './tabs/SecurityVaultTab';
import { SupportEscalationsTab } from './tabs/SupportEscalationsTab';
import { MobileAppSimulatorModal } from './modals/MobileAppSimulatorModal';

export const SuperAdminDashboard: React.FC = () => {
  const {
    adminActiveTab,
    setAdminActiveTab,
    superAdmin,
    isSuperAdminAuthenticated,
    superAdminLoginByPhone,
    superAdminLogout,
    superAdminRegisteredMobile,
    resetToDemoData,
    unreadCount,
    auditLogs,
    payments,
    tenants,
    landlords,
    supportTickets,
  } = useRent();

  const [isMobileSimulatorOpen, setIsMobileSimulatorOpen] = useState(false);
  const [mobileSimulatorParams, setMobileSimulatorParams] = useState<{
    role: 'tenant' | 'landlord';
    id: string;
  }>({ role: 'tenant', id: tenants[0]?.id || '' });

  // Unauthenticated locked gate state
  const [lockedPhone, setLockedPhone] = useState(superAdminRegisteredMobile);
  const [lockedOtp, setLockedOtp] = useState('');
  const [lockedOtpSent, setLockedOtpSent] = useState(false);
  const [lockedError, setLockedError] = useState<string | null>(null);

  const handleOpenMobilePreview = (userType: 'tenant' | 'landlord', id: string) => {
    setMobileSimulatorParams({ role: userType, id });
    setIsMobileSimulatorOpen(true);
  };

  const navTabs = [
    { id: 'overview', label: 'Executive Overview', icon: LayoutDashboard },
    { id: 'users', label: 'User Directory & KYC', icon: Users, badge: tenants.length + landlords.length },
    { id: 'payments', label: 'Payment Tracking', icon: CreditCard, badge: payments.length },
    { id: 'templates', label: 'Notification Templates', icon: Bell },
    { id: 'permissions', label: 'RBAC & Permissions', icon: Shield },
    { id: 'escalations', label: 'Customer Care Escalations', icon: Headphones, badge: supportTickets.filter(t => t.status === 'escalated_to_admin').length },
    { id: 'security_vault', label: 'Security Vault & 2FA Gate', icon: Key },
    { id: 'analytics', label: 'System Analytics', icon: TrendingUp },
    { id: 'exports', label: 'Data Export', icon: Download },
    { id: 'audit_logs', label: 'Audit Trail Vault', icon: Clock, badge: auditLogs.length },
  ];

  // If Super Admin session is locked/unauthenticated
  if (!isSuperAdminAuthenticated) {
    return (
      <div className="max-w-xl mx-auto my-12 bg-white rounded-3xl border border-slate-200 shadow-2xl overflow-hidden animate-in fade-in">
        <div className="p-8 bg-slate-950 text-white text-center relative">
          <div className="w-16 h-16 rounded-2xl bg-indigo-600/20 text-indigo-400 border border-indigo-500/30 flex items-center justify-center mx-auto mb-4">
            <Lock className="w-8 h-8" />
          </div>
          <h2 className="text-xl font-bold">Super Admin Executive Gate Locked</h2>
          <p className="text-xs text-slate-300 mt-1 max-w-sm mx-auto">
            Super Admin dashboard access is restricted to the registered customer care mobile number <span className="text-emerald-400 font-mono font-bold">+91 {superAdminRegisteredMobile}</span>.
          </p>
        </div>

        <div className="p-8 space-y-5">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
              Registered Care Mobile
            </label>
            <div className="flex gap-2">
              <div className="flex items-center gap-1.5 bg-slate-100 border border-slate-200 rounded-xl px-3 py-2 text-xs font-semibold text-slate-700">
                <span>🇮🇳 +91</span>
              </div>
              <input
                type="tel"
                value={lockedPhone}
                onChange={(e) => {
                  setLockedPhone(e.target.value);
                  setLockedError(null);
                }}
                className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-xs font-mono font-bold focus:outline-hidden focus:border-indigo-600"
              />
              <button
                onClick={() => {
                  setLockedOtpSent(true);
                  setLockedOtp('987227');
                }}
                className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold transition-colors"
              >
                Send OTP
              </button>
            </div>
          </div>

          {lockedOtpSent && (
            <div className="space-y-3 animate-in fade-in">
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    6-Digit One-Time Password
                  </label>
                  <span className="text-[10px] text-emerald-600 font-mono">Demo OTP: 987227</span>
                </div>
                <input
                  type="text"
                  maxLength={6}
                  value={lockedOtp}
                  onChange={(e) => setLockedOtp(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-center font-mono text-sm tracking-widest font-bold focus:outline-hidden focus:border-emerald-600"
                />
              </div>

              <button
                onClick={() => {
                  const res = superAdminLoginByPhone(lockedPhone, lockedOtp);
                  if (!res.success) {
                    setLockedError(res.error || 'Authentication denied.');
                  }
                }}
                className="w-full py-3 rounded-xl bg-slate-950 hover:bg-slate-800 text-white text-xs font-bold transition-all shadow-md flex items-center justify-center gap-2"
              >
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>Verify & Unlock Console</span>
              </button>
            </div>
          )}

          {lockedError && (
            <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-800 text-xs flex items-start gap-2.5">
              <AlertTriangle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
              <p className="leading-snug">{lockedError}</p>
            </div>
          )}

          <div className="pt-2 flex justify-center">
            <button
              onClick={() => {
                setLockedPhone('9872722722');
                setLockedOtp('987227');
                setLockedOtpSent(true);
              }}
              className="text-[11px] text-indigo-600 hover:underline font-semibold"
            >
              Fill Whitelisted Mobile (+91 9872722722)
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      
      {/* Top Super Admin Identity & Session Header */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-indigo-600 to-slate-950 text-white flex items-center justify-center font-extrabold text-lg shadow-md ring-2 ring-indigo-500/20">
            SA
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="font-bold text-slate-900 text-base sm:text-lg tracking-tight">
                {superAdmin.name}
              </h2>
              <span className="px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200 text-[11px] font-bold flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-indigo-600" />
                Root Super Admin
              </span>
            </div>
            <p className="text-xs text-slate-500 font-mono mt-0.5">
              Registered Care Line: <span className="text-slate-900 font-bold">+91 {superAdminRegisteredMobile}</span> · Last Login: {superAdmin.lastLogin}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            onClick={() => setIsMobileSimulatorOpen(true)}
            className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 text-xs font-bold transition-all shadow-2xs"
          >
            <Smartphone className="w-4 h-4 text-emerald-600" />
            Launch Mobile Frame
          </button>

          <button
            onClick={() => {
              if (window.confirm('Reset all demo state to fresh sample data?')) {
                resetToDemoData();
              }
            }}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100 border border-slate-200 transition-colors"
            title="Reset platform demo state"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            Reset Data
          </button>

          <button
            onClick={superAdminLogout}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold text-red-600 hover:bg-red-50 border border-red-200 transition-colors"
            title="Lock Super Admin console"
          >
            <LogOut className="w-3.5 h-3.5" />
            Lock
          </button>
        </div>
      </div>

      {/* Modular Navigation Tabs Bar */}
      <div className="bg-white p-1.5 rounded-2xl border border-slate-200 shadow-xs overflow-x-auto scrollbar-none">
        <div className="flex items-center gap-1.5 min-w-max">
          {navTabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = adminActiveTab === tab.id;

            return (
              <button
                key={tab.id}
                onClick={() => setAdminActiveTab(tab.id as any)}
                className={`flex items-center gap-2 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                  isActive
                    ? 'bg-slate-950 text-white shadow-md'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-emerald-400' : 'text-slate-500'}`} />
                <span>{tab.label}</span>
                {tab.badge !== undefined && (
                  <span
                    className={`text-[10px] font-mono font-bold px-1.5 py-0.2 rounded-full ${
                      isActive
                        ? 'bg-slate-800 text-emerald-300'
                        : 'bg-slate-200 text-slate-700'
                    }`}
                  >
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Tab View Body */}
      <div>
        {adminActiveTab === 'overview' && (
          <OverviewTab
            onNavigateTab={setAdminActiveTab}
            onOpenMobilePreview={handleOpenMobilePreview}
          />
        )}
        {adminActiveTab === 'users' && (
          <UserManagementTab onOpenMobilePreview={handleOpenMobilePreview} />
        )}
        {adminActiveTab === 'payments' && <PaymentTrackingTab />}
        {adminActiveTab === 'templates' && <NotificationTemplatesTab />}
        {adminActiveTab === 'permissions' && <RolePermissionsTab />}
        {adminActiveTab === 'escalations' && <SupportEscalationsTab />}
        {adminActiveTab === 'security_vault' && <SecurityVaultTab />}
        {adminActiveTab === 'analytics' && <AnalyticsTab />}
        {adminActiveTab === 'exports' && <DataExportTab />}
        {adminActiveTab === 'audit_logs' && <AuditLogsTab />}
      </div>

      {/* Mobile Simulator Modal */}
      <MobileAppSimulatorModal
        isOpen={isMobileSimulatorOpen}
        onClose={() => setIsMobileSimulatorOpen(false)}
        initialRole={mobileSimulatorParams.role}
        initialTenantId={mobileSimulatorParams.id}
      />

    </div>
  );
};
