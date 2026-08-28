import React, { useState } from 'react';
import {
  Building2,
  Users,
  TrendingUp,
  FileText,
  CreditCard,
  Plus,
  Search,
  Filter,
  CheckCircle2,
  AlertCircle,
  Clock,
  Send,
  Download,
  Eye,
  Settings,
  ShieldCheck,
  Smartphone,
  Mail,
  MessageSquare,
  Sparkles,
  Share2,
  QrCode,
  Stamp,
  Phone,
  Landmark,
  IndianRupee,
} from 'lucide-react';
import { useRent } from '../../context/RentContext';
import { RentCycleRecord, TenantProfile, PaymentRecord } from '../../types';
import { formatIndianRupees, formatIndianDate, formatIndianPhone, numberToHindiWords } from '../../utils/indianFormatters';
import { TenantList } from './TenantList';
import { RentIncreaseManager } from './RentIncreaseManager';
import { ReportsView } from './ReportsView';
import { PaymentBankSettings } from './PaymentBankSettings';
import { TenantModal } from './TenantModal';
import { RentIncreaseModal } from './RentIncreaseModal';
import { PaymentModal } from '../PaymentModal';
import { ReceiptModal } from '../ReceiptModal';
import { RentalAgreementSection } from '../agreement/RentalAgreementSection';
import { ShareButton } from '../common/ShareButton';

type LandlordTab = 'tracker' | 'agreement' | 'tenants' | 'rent_increases' | 'reports' | 'bank_settings';

export const LandlordDashboard: React.FC = () => {
  const {
    landlord,
    tenants,
    cycles,
    payments,
    rentIncreases,
    selectedMonth,
    setSelectedMonth,
    sendPaymentReminder,
    language,
    t,
  } = useRent();

  const [activeTab, setActiveTab] = useState<LandlordTab>('tracker');
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'paid' | 'partial' | 'overdue' | 'pending'>('all');

  // Modals state
  const [isTenantModalOpen, setIsTenantModalOpen] = useState(false);
  const [isIncreaseModalOpen, setIsIncreaseModalOpen] = useState(false);
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
  const [selectedCycleForPayment, setSelectedCycleForPayment] = useState<RentCycleRecord | null>(null);
  const [selectedTenantForPayment, setSelectedTenantForPayment] = useState<TenantProfile | null>(null);
  const [selectedReceiptPayment, setSelectedReceiptPayment] = useState<PaymentRecord | null>(null);

  // Reminder alert toast state
  const [reminderToast, setReminderToast] = useState<string | null>(null);

  const months = Array.from(new Set<string>(cycles.map((c) => c.month))).sort((a, b) => b.localeCompare(a));
  const currentMonthCycles = cycles.filter((c) => c.month === selectedMonth);

  // Calculate Metrics for selected month
  const totalExpected = currentMonthCycles.reduce((sum, c) => sum + c.totalDue, 0);
  const totalCollected = currentMonthCycles.reduce((sum, c) => sum + c.amountPaid, 0);
  const totalOutstanding = currentMonthCycles.reduce((sum, c) => sum + c.balanceDue, 0);
  const collectionRate = totalExpected > 0 ? Math.round((totalCollected / totalExpected) * 100) : 0;

  const overdueCycles = currentMonthCycles.filter((c) => c.status === 'overdue' || (c.balanceDue > 0 && new Date(c.dueDate) < new Date('2026-08-28')));
  const pendingRentIncreases = rentIncreases.filter((inc) => inc.status === 'scheduled' || inc.status === 'notice_sent');

  // Filter cycles
  const filteredCycles = currentMonthCycles.filter((cycle) => {
    const tenant = tenants.find((t) => t.id === cycle.tenantId);
    const matchesSearch =
      tenant?.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tenant?.unitNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tenant?.propertyName.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStatus =
      statusFilter === 'all'
        ? true
        : statusFilter === 'overdue'
        ? cycle.status === 'overdue' || (cycle.balanceDue > 0 && new Date(cycle.dueDate) < new Date('2026-08-28'))
        : cycle.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const handleOpenPayment = (cycle: RentCycleRecord) => {
    const tenant = tenants.find((t) => t.id === cycle.tenantId);
    if (!tenant) return;
    setSelectedCycleForPayment(cycle);
    setSelectedTenantForPayment(tenant);
    setIsPaymentModalOpen(true);
  };

  const handleSendReminder = (tenantId: string, cycleId: string) => {
    const tenant = tenants.find((t) => t.id === tenantId);
    sendPaymentReminder(tenantId, cycleId);
    setReminderToast(`व्हाट्सएप एवं SMS स्मरण पत्र ${tenant?.name || 'किरायेदार'} को सफलतापूर्वक भेजा गया।`);
    setTimeout(() => setReminderToast(null), 4000);
  };

  // Landlord Monthly Collection Share Payload
  const collectionSharePayload = {
    title: `${language === 'hi' ? 'मासिक किराया संग्रह विवरण' : 'Monthly Rent Collection Report'} - ${selectedMonth}`,
    text: `🏢 *${landlord.businessName} - ${language === 'hi' ? 'मासिक किराया सारांश' : 'Monthly Rent Summary'}*\n\n` +
      `📅 *${language === 'hi' ? 'माह' : 'Month'}:* ${selectedMonth}\n` +
      `💰 *${language === 'hi' ? 'कुल देय किराया' : 'Total Expected'}:* ${formatIndianRupees(totalExpected)}\n` +
      `✅ *${language === 'hi' ? 'प्राप्त किराया' : 'Total Collected'}:* ${formatIndianRupees(totalCollected)} (${collectionRate}%)\n` +
      `⏳ *${language === 'hi' ? 'बकाया किराया' : 'Outstanding'}:* ${formatIndianRupees(totalOutstanding)}\n` +
      `👥 *${language === 'hi' ? 'कुल किरायेदार' : 'Active Units'}:* ${tenants.length} फ्लैट्स\n\n` +
      `किरायानामा (RentFlow India) द्वारा संकलित।`,
    whatsappText: `🏢 *${landlord.businessName} - मासिक किराया रिपोर्ट*\n\n` +
      `📅 *माह:* ${selectedMonth}\n` +
      `💰 *कुल देय:* ${formatIndianRupees(totalExpected)}\n` +
      `✅ *कुल प्राप्त:* ${formatIndianRupees(totalCollected)} (${collectionRate}%)\n` +
      `⏳ *बकाया:* ${formatIndianRupees(totalOutstanding)}\n` +
      `👥 *सक्रिय इकाइयाँ:* ${tenants.length}\n\n` +
      `_किरायानामा ऐप (RentFlow India)_`,
    documentType: 'property' as const,
  };

  return (
    <div className="space-y-6 font-devanagari animate-in fade-in duration-300">
      
      {/* Toast Notification */}
      {reminderToast && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-900 text-white px-5 py-3 rounded-2xl shadow-2xl border border-amber-400/40 text-xs font-bold flex items-center gap-2 animate-in slide-in-from-bottom-5">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span>{reminderToast}</span>
        </div>
      )}

      {/* Top Banner: Landlord Property Overview */}
      <div className="bg-gradient-to-r from-amber-700 via-orange-600 to-amber-800 rounded-3xl p-6 sm:p-8 text-white shadow-xl relative overflow-hidden">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="px-3 py-0.5 rounded-full bg-white/20 backdrop-blur-xs text-xs font-bold text-amber-100 flex items-center gap-1.5">
                <Landmark className="w-3.5 h-3.5 text-amber-300" />
                {language === 'hi' ? 'मकान-मालिक डैशबोर्ड' : 'Landlord Management Portal'}
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-amber-500/40 text-[11px] font-mono">
                {tenants.length} Units Active
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black font-heading-hindi tracking-tight">
              {landlord.businessName || 'शांति निकेतन अपार्टमेंट्स'}
            </h1>
            <p className="text-xs sm:text-sm text-amber-100 mt-1 max-w-xl">
              {language === 'hi'
                ? `मकान-मालिक: श्री ${landlord.name} · मोबाइल: ${formatIndianPhone(landlord.phone)} · 100% वैध ई-स्टाम्प किरायानामा एवं UPI ऑटो-कलेक्शन`
                : `Landlord: ${landlord.name} · Phone: ${formatIndianPhone(landlord.phone)} · 100% Legal e-Stamp Agreements & UPI auto-collection`}
            </p>
          </div>

          {/* Action Row */}
          <div className="flex flex-wrap items-center gap-2.5">
            
            {/* Share Monthly Summary */}
            <ShareButton
              payload={collectionSharePayload}
              language={language}
              variant="outline"
              size="md"
              label={language === 'hi' ? 'किराया रिपोर्ट शेयर करें' : 'Share Summary'}
            />

            {/* Add Tenant Button */}
            <button
              id="landlord-add-tenant-btn"
              onClick={() => setIsTenantModalOpen(true)}
              className="px-4 py-2.5 rounded-2xl bg-amber-950 hover:bg-slate-900 text-white font-bold text-xs flex items-center gap-1.5 shadow-md transition-all active:scale-98"
            >
              <Plus className="w-4 h-4 text-amber-300" />
              <span>{language === 'hi' ? 'नया किरायेदार जोड़ें' : 'Add Tenant'}</span>
            </button>
          </div>
        </div>

        {/* Ambient subtle glow */}
        <div className="absolute -bottom-16 -right-16 w-64 h-64 rounded-full bg-white/5 blur-3xl pointer-events-none" />
      </div>

      {/* Navigation Sub-Tabs */}
      <div className="flex items-center gap-2 bg-amber-100/70 p-1.5 rounded-2xl border border-amber-200 overflow-x-auto">
        <button
          onClick={() => setActiveTab('tracker')}
          className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap flex items-center gap-2 ${
            activeTab === 'tracker'
              ? 'bg-amber-600 text-white shadow-sm'
              : 'text-slate-700 hover:text-amber-900'
          }`}
        >
          <CreditCard className="w-3.5 h-3.5" />
          <span>{language === 'hi' ? 'मासिक किराया ट्रैकर' : 'Rent Tracker'}</span>
        </button>

        <button
          onClick={() => setActiveTab('agreement')}
          className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap flex items-center gap-2 ${
            activeTab === 'agreement'
              ? 'bg-amber-600 text-white shadow-sm'
              : 'text-slate-700 hover:text-amber-900'
          }`}
        >
          <FileText className="w-3.5 h-3.5" />
          <span>{language === 'hi' ? 'ई-स्टाम्प किरायानामा (Lease)' : 'Rental Agreements'}</span>
        </button>

        <button
          onClick={() => setActiveTab('tenants')}
          className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap flex items-center gap-2 ${
            activeTab === 'tenants'
              ? 'bg-amber-600 text-white shadow-sm'
              : 'text-slate-700 hover:text-amber-900'
          }`}
        >
          <Users className="w-3.5 h-3.5" />
          <span>{language === 'hi' ? 'किरायेदार सूची' : 'Tenants Directory'}</span>
          <span className="bg-amber-200 text-amber-950 px-1.5 py-0.2 rounded-full text-[10px]">
            {tenants.length}
          </span>
        </button>

        <button
          onClick={() => setActiveTab('rent_increases')}
          className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap flex items-center gap-2 ${
            activeTab === 'rent_increases'
              ? 'bg-amber-600 text-white shadow-sm'
              : 'text-slate-700 hover:text-amber-900'
          }`}
        >
          <TrendingUp className="w-3.5 h-3.5" />
          <span>{language === 'hi' ? 'किराया वृद्धि (10% Notice)' : 'Rent Increases'}</span>
          {pendingRentIncreases.length > 0 && (
            <span className="bg-orange-500 text-white px-1.5 py-0.2 rounded-full text-[10px]">
              {pendingRentIncreases.length}
            </span>
          )}
        </button>

        <button
          onClick={() => setActiveTab('reports')}
          className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap flex items-center gap-2 ${
            activeTab === 'reports'
              ? 'bg-amber-600 text-white shadow-sm'
              : 'text-slate-700 hover:text-amber-900'
          }`}
        >
          <Download className="w-3.5 h-3.5" />
          <span>{language === 'hi' ? 'मासिक रिपोर्ट व आय' : 'Reports & Tax'}</span>
        </button>

        <button
          onClick={() => setActiveTab('bank_settings')}
          className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap flex items-center gap-2 ${
            activeTab === 'bank_settings'
              ? 'bg-amber-600 text-white shadow-sm'
              : 'text-slate-700 hover:text-amber-900'
          }`}
        >
          <Settings className="w-3.5 h-3.5" />
          <span>{language === 'hi' ? 'बैंक व UPI खाता' : 'Bank & UPI'}</span>
        </button>
      </div>

      {/* RENTAL AGREEMENT SECTION */}
      {activeTab === 'agreement' && (
        <RentalAgreementSection />
      )}

      {/* TENANT LIST */}
      {activeTab === 'tenants' && (
        <TenantList
          onOpenAddTenant={() => setIsTenantModalOpen(true)}
          onOpenPayment={(cycle) => handleOpenPayment(cycle)}
        />
      )}

      {/* RENT INCREASE MANAGER */}
      {activeTab === 'rent_increases' && (
        <RentIncreaseManager onOpenNewIncrease={() => setIsIncreaseModalOpen(true)} />
      )}

      {/* REPORTS VIEW */}
      {activeTab === 'reports' && (
        <ReportsView />
      )}

      {/* BANK & UPI SETTINGS */}
      {activeTab === 'bank_settings' && (
        <PaymentBankSettings />
      )}

      {/* DEFAULT: TRACKER TAB */}
      {activeTab === 'tracker' && (
        <>
          {/* Top Month Selector & 4 High-Impact KPI Cards */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-4 rounded-3xl border-2 border-amber-100 shadow-xs">
            <div>
              <h3 className="font-bold text-slate-900 text-base font-heading-hindi">
                {language === 'hi' ? 'किराया संग्रह सारांश' : 'Rent Collection Overview'}
              </h3>
              <p className="text-xs text-slate-500">
                {language === 'hi' ? 'माह अनुसार कुल प्राप्ति एवं बकाया किराया' : 'Month-wise collection & pending dues'}
              </p>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-slate-600">{language === 'hi' ? 'माह चुनें:' : 'Month:'}</span>
              <select
                value={selectedMonth}
                onChange={(e) => setSelectedMonth(e.target.value)}
                className="bg-amber-50 border-2 border-amber-200 text-amber-950 font-bold text-xs rounded-xl px-3 py-2 focus:outline-hidden focus:border-amber-600"
              >
                {months.map((m) => (
                  <option key={m} value={m}>
                    {m === '2026-08' ? 'अगस्त 2026' : m === '2026-07' ? 'जुलाई 2026' : m === '2026-06' ? 'जून 2026' : m}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* 4 Indian KPI Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            
            {/* Total Expected */}
            <div className="bg-white rounded-3xl p-5 border-2 border-amber-100 shadow-xs">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block">
                {language === 'hi' ? 'कुल देय किराया' : 'Total Expected'}
              </span>
              <div className="text-2xl font-black text-slate-900 mt-1 font-mono">
                {formatIndianRupees(totalExpected)}
              </div>
              <p className="text-[11px] text-slate-500 mt-2">
                {currentMonthCycles.length} {language === 'hi' ? 'सक्रिय फ्लैट्स' : 'active units'}
              </p>
            </div>

            {/* Total Collected */}
            <div className="bg-white rounded-3xl p-5 border-2 border-amber-100 shadow-xs">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block">
                {language === 'hi' ? 'कुल प्राप्त राशि' : 'Total Collected'}
              </span>
              <div className="text-2xl font-black text-emerald-700 mt-1 font-mono">
                {formatIndianRupees(totalCollected)}
              </div>
              <div className="mt-2 flex items-center justify-between text-[11px]">
                <span className="text-emerald-700 font-bold">{collectionRate}% प्राप्त</span>
                <span className="text-slate-400">मासिक प्रगति</span>
              </div>
            </div>

            {/* Total Outstanding */}
            <div className="bg-white rounded-3xl p-5 border-2 border-amber-100 shadow-xs">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block">
                {language === 'hi' ? 'कुल बकाया किराया' : 'Outstanding Rent'}
              </span>
              <div
                className={`text-2xl font-black mt-1 font-mono ${
                  totalOutstanding > 0 ? 'text-orange-700' : 'text-emerald-700'
                }`}
              >
                {formatIndianRupees(totalOutstanding)}
              </div>
              <p className="text-[11px] text-slate-500 mt-2">
                {overdueCycles.length} {language === 'hi' ? 'किरायेदारों का बाकी' : 'tenants pending'}
              </p>
            </div>

            {/* Overdue Alert */}
            <div className="bg-white rounded-3xl p-5 border-2 border-amber-100 shadow-xs">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block">
                {language === 'hi' ? 'समयसीमा पार (Overdue)' : 'Overdue Cases'}
              </span>
              <div
                className={`text-2xl font-black mt-1 ${
                  overdueCycles.length > 0 ? 'text-rose-600' : 'text-slate-900'
                }`}
              >
                {overdueCycles.length}
              </div>
              <p className="text-[11px] text-slate-500 mt-2">
                {language === 'hi' ? 'व्हाट्सएप पर 1-क्लिक नोटिस भेजें' : 'Send WhatsApp notices'}
              </p>
            </div>

          </div>

          {/* Tenants Collection Table & Quick Actions */}
          <div className="bg-white rounded-3xl p-6 border-2 border-amber-100 shadow-xs space-y-4">
            
            {/* Filter & Search Bar */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="relative flex-1 max-w-sm">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                <input
                  type="text"
                  placeholder={language === 'hi' ? 'किरायेदार या फ्लैट खोजें...' : 'Search tenant or unit...'}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-4 py-2 rounded-2xl border border-slate-200 text-xs bg-amber-50/40 focus:outline-hidden focus:border-amber-600"
                />
              </div>

              <div className="flex items-center gap-2 overflow-x-auto">
                {(['all', 'paid', 'partial', 'overdue', 'pending'] as const).map((st) => (
                  <button
                    key={st}
                    onClick={() => setStatusFilter(st)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap capitalize ${
                      statusFilter === st
                        ? 'bg-amber-600 text-white'
                        : 'bg-slate-100 text-slate-600 hover:bg-amber-50'
                    }`}
                  >
                    {st === 'all'
                      ? 'सभी (All)'
                      : st === 'paid'
                      ? 'पूर्ण चुकता'
                      : st === 'partial'
                      ? 'आंशिक'
                      : st === 'overdue'
                      ? 'बकाया'
                      : 'लंबित'}
                  </button>
                ))}
              </div>
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left">
                <thead>
                  <tr className="border-b-2 border-amber-100 text-slate-500 font-bold">
                    <th className="py-3 px-3">{language === 'hi' ? 'किरायेदार व फ्लैट' : 'Tenant & Unit'}</th>
                    <th className="py-3 px-3">{language === 'hi' ? 'कुल देय' : 'Rent Due'}</th>
                    <th className="py-3 px-3">{language === 'hi' ? 'जमा राशि' : 'Paid'}</th>
                    <th className="py-3 px-3">{language === 'hi' ? 'बकाया' : 'Balance'}</th>
                    <th className="py-3 px-3">{language === 'hi' ? 'स्थिति' : 'Status'}</th>
                    <th className="py-3 px-3 text-right">{language === 'hi' ? 'त्वरित कार्यवाही' : 'Actions'}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredCycles.map((cycle) => {
                    const tenant = tenants.find((t) => t.id === cycle.tenantId);
                    if (!tenant) return null;

                    const isPaid = cycle.balanceDue <= 0;
                    const isPart = cycle.amountPaid > 0 && cycle.balanceDue > 0;

                    // WhatsApp reminder text for tenant
                    const reminderSharePayload = {
                      title: `किराया स्मरण पत्र - ${tenant.name}`,
                      text: `नमस्ते ${tenant.name} जी, माह ${cycle.monthName} का किराया ${formatIndianRupees(cycle.balanceDue)} बकाया है। कृपया समय पर भुगतान करें। UPI ID: ${landlord.bankDetails?.upiId}`,
                      whatsappText: `🙏 *नमस्ते ${tenant.name} जी,*\n\n` +
                        `आपके फ्लैट *${tenant.unitNumber} (${tenant.propertyName})* का माह *${cycle.monthName}* का किराया विवरण:\n\n` +
                        `💰 *कुल किराया:* ${formatIndianRupees(cycle.totalDue)}\n` +
                        `✅ *जमा:* ${formatIndianRupees(cycle.amountPaid)}\n` +
                        `⏳ *शेष बकाया:* ${formatIndianRupees(cycle.balanceDue)}\n` +
                        `📅 *अंतिम तिथि:* ${formatIndianDate(cycle.dueDate)}\n\n` +
                        `कृपया नीचे दी गई UPI आईडी पर भुगतान करें:\n` +
                        `⚡ *${landlord.bankDetails?.upiId || 'sharma.properties@okaxis'}*\n\n` +
                        `धन्यवाद,\n*${landlord.name}* (${formatIndianPhone(landlord.phone)})`,
                      documentType: 'other' as const,
                    };

                    return (
                      <tr key={cycle.id} className="hover:bg-amber-50/40 transition-colors">
                        <td className="py-3.5 px-3">
                          <div className="font-bold text-slate-900 text-xs">{tenant.name}</div>
                          <div className="text-[11px] text-slate-500 font-mono">
                            {tenant.unitNumber} · {formatIndianPhone(tenant.phone)}
                          </div>
                        </td>
                        <td className="py-3.5 px-3 font-mono font-bold text-slate-900">
                          {formatIndianRupees(cycle.totalDue)}
                        </td>
                        <td className="py-3.5 px-3 font-mono font-bold text-emerald-700">
                          {formatIndianRupees(cycle.amountPaid)}
                        </td>
                        <td className="py-3.5 px-3 font-mono font-bold">
                          <span className={cycle.balanceDue > 0 ? 'text-orange-700' : 'text-emerald-700'}>
                            {formatIndianRupees(cycle.balanceDue)}
                          </span>
                        </td>
                        <td className="py-3.5 px-3">
                          <span
                            className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                              isPaid
                                ? 'bg-emerald-50 text-emerald-800 border border-emerald-300'
                                : isPart
                                ? 'bg-amber-50 text-amber-800 border border-amber-300'
                                : 'bg-rose-50 text-rose-800 border border-rose-300'
                            }`}
                          >
                            {isPaid ? 'पूर्ण चुकता ✔' : isPart ? 'आंशिक' : 'बकाया'}
                          </span>
                        </td>
                        <td className="py-3.5 px-3 text-right">
                          <div className="flex items-center justify-end gap-1.5">
                            
                            {/* WhatsApp Share Reminder */}
                            {cycle.balanceDue > 0 && (
                              <ShareButton
                                payload={reminderSharePayload}
                                language={language}
                                variant="ghost"
                                size="sm"
                              />
                            )}

                            {/* Record / Make Payment */}
                            {cycle.balanceDue > 0 ? (
                              <button
                                onClick={() => handleOpenPayment(cycle)}
                                className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-2xs transition-all"
                              >
                                {language === 'hi' ? 'भुगतान दर्ज करें' : 'Record Pay'}
                              </button>
                            ) : (
                              <button
                                onClick={() => {
                                  const lastPay = payments.find((p) => p.cycleId === cycle.id);
                                  if (lastPay) setSelectedReceiptPayment(lastPay);
                                }}
                                className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-amber-950 hover:bg-slate-900 text-white font-bold text-xs shadow-2xs transition-all"
                              >
                                <Eye className="w-3.5 h-3.5 text-amber-300" />
                                <span>{language === 'hi' ? 'रसीद' : 'Receipt'}</span>
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

          </div>
        </>
      )}

      {/* Tenant Modal */}
      {isTenantModalOpen && (
        <TenantModal
          isOpen={isTenantModalOpen}
          onClose={() => setIsTenantModalOpen(false)}
        />
      )}

      {/* Rent Increase Modal */}
      {isIncreaseModalOpen && (
        <RentIncreaseModal
          isOpen={isIncreaseModalOpen}
          onClose={() => setIsIncreaseModalOpen(false)}
        />
      )}

      {/* Payment Modal */}
      {isPaymentModalOpen && selectedCycleForPayment && selectedTenantForPayment && (
        <PaymentModal
          isOpen={isPaymentModalOpen}
          onClose={() => setIsPaymentModalOpen(false)}
          cycle={selectedCycleForPayment}
          tenant={selectedTenantForPayment}
          onPaymentSuccess={(newPayment) => {
            setSelectedReceiptPayment(newPayment);
          }}
        />
      )}

      {/* Receipt Modal */}
      {selectedReceiptPayment && (
        <ReceiptModal
          isOpen={!!selectedReceiptPayment}
          onClose={() => setSelectedReceiptPayment(null)}
          payment={selectedReceiptPayment}
        />
      )}

    </div>
  );
};
