import React from 'react';
import {
  DollarSign,
  TrendingUp,
  Users,
  Building2,
  AlertTriangle,
  CheckCircle2,
  Clock,
  ShieldCheck,
  Zap,
  ArrowUpRight,
  ArrowDownRight,
  Smartphone,
  Send,
  Download,
  Eye,
  RefreshCw,
} from 'lucide-react';
import { useRent } from '../../../context/RentContext';
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';

interface OverviewTabProps {
  onNavigateTab: (tab: any) => void;
  onOpenMobilePreview: (userType: 'tenant' | 'landlord', id: string) => void;
}

export const OverviewTab: React.FC<OverviewTabProps> = ({
  onNavigateTab,
  onOpenMobilePreview,
}) => {
  const {
    platformMetrics,
    currency,
    payments,
    cycles,
    tenants,
    landlords,
    auditLogs,
    reconcilePayment,
    verifyLandlordKYC,
    verifyTenantKYC,
  } = useRent();

  // Monthly Revenue Trend Data
  const monthlyRevenueData = [
    { month: 'Mar 2026', revenue: 8400, payout: 8100, volume: 6 },
    { month: 'Apr 2026', revenue: 9800, payout: 9400, volume: 7 },
    { month: 'May 2026', revenue: 10400, payout: 10000, volume: 7 },
    { month: 'Jun 2026', revenue: 11200, payout: 10800, volume: 8 },
    { month: 'Jul 2026', revenue: 12500, payout: 12050, volume: 9 },
    { month: 'Aug 2026', revenue: platformMetrics.totalPlatformGMV, payout: platformMetrics.totalPlatformGMV * 0.96, volume: 11 },
  ];

  // Payment Method Breakdown
  const methodCounts = payments.reduce(
    (acc, p) => {
      acc[p.paymentMethod] = (acc[p.paymentMethod] || 0) + p.amount;
      return acc;
    },
    {} as Record<string, number>
  );

  const paymentMethodData = [
    { name: 'UPI (Instant Net)', value: methodCounts['upi'] || 3100, color: '#10B981' },
    { name: 'Bank Transfer (ACH/Wire)', value: methodCounts['bank_transfer'] || 5150, color: '#3B82F6' },
    { name: 'Card Gateway', value: methodCounts['card'] || 1750, color: '#8B5CF6' },
    { name: 'Cash at Office', value: methodCounts['cash'] || 1650, color: '#F59E0B' },
  ];

  // Pending Actions
  const pendingKycUsers = [
    ...landlords.filter((l) => l.kycStatus === 'pending').map((l) => ({ type: 'landlord' as const, id: l.id, name: l.name, sub: l.businessName })),
    ...tenants.filter((t) => t.kycStatus === 'pending').map((t) => ({ type: 'tenant' as const, id: t.id, name: t.name, sub: `${t.unitNumber} (${t.propertyName})` })),
  ];

  const overdueCycles = cycles.filter((c) => c.status === 'overdue');

  return (
    <div className="space-y-6">
      
      {/* Top Banner with System Status */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-indigo-950 text-white rounded-2xl p-6 shadow-xl border border-slate-700/60 relative overflow-hidden">
        <div className="absolute right-0 top-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20" />
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2.5">
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 text-xs font-semibold flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                Root Live Stream Active
              </span>
              <span className="text-slate-400 text-xs font-mono">Platform v3.4.2 · Production</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
              Super Admin Executive Control Center
            </h1>
            <p className="text-sm text-slate-300 max-w-2xl">
              Global oversight for tenant-landlord mobile operations. Managing multi-property rent rolls, instant UPI & bank reconciliations, 30-day statutory hike notices, and security compliance.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => onNavigateTab('templates')}
              className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold transition-colors shadow-sm"
            >
              <Send className="w-3.5 h-3.5" />
              Broadcast Alert
            </button>
            <button
              onClick={() => onNavigateTab('exports')}
              className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-700 hover:bg-slate-600 text-white text-xs font-semibold transition-colors border border-slate-600 shadow-sm"
            >
              <Download className="w-3.5 h-3.5" />
              Export Reports
            </button>
            <button
              onClick={() => onOpenMobilePreview('tenant', tenants[0].id)}
              className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold transition-colors shadow-sm"
            >
              <Smartphone className="w-3.5 h-3.5" />
              Test Mobile App
            </button>
          </div>
        </div>
      </div>

      {/* KPI Metric Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Card 1: GMV */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              Total Platform GMV
            </span>
            <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <DollarSign className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-2xl font-bold text-slate-900">
              {currency} {platformMetrics.totalPlatformGMV.toLocaleString()}
            </span>
            <span className="text-xs font-semibold text-emerald-600 flex items-center">
              <ArrowUpRight className="w-3.5 h-3.5" /> +18.4%
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Across {payments.length} verified transactions
          </p>
        </div>

        {/* Card 2: Collection Rate */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              Collection Rate (Aug)
            </span>
            <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
              <TrendingUp className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-2xl font-bold text-slate-900">
              {platformMetrics.collectionSuccessRate}%
            </span>
            <span className="text-xs font-semibold text-emerald-600 flex items-center">
              <ArrowUpRight className="w-3.5 h-3.5" /> +2.1% MoM
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            {currency} {platformMetrics.monthlyRevenue.toLocaleString()} collected of expected
          </p>
        </div>

        {/* Card 3: Overdue Amount */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              Overdue Delinquency
            </span>
            <div className="w-9 h-9 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center">
              <AlertTriangle className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-2xl font-bold text-rose-600">
              {currency} {platformMetrics.totalOverdueAmount.toLocaleString()}
            </span>
            <span className="text-xs font-semibold text-rose-600 flex items-center">
              {platformMetrics.overdueCasesCount} cases
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Auto-escalations active for &gt;5 day delays
          </p>
        </div>

        {/* Card 4: Platform Health */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              System SLA & Nodes
            </span>
            <div className="w-9 h-9 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center">
              <Zap className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-2xl font-bold text-slate-900">
              {platformMetrics.platformUptimePercent}%
            </span>
            <span className="text-xs font-semibold text-emerald-600 flex items-center">
              Avg 1.2h Payout
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Push delivery rate: {platformMetrics.pushNotificationDeliveryRate}%
          </p>
        </div>

      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Revenue & Disbursement Area Chart (2 cols) */}
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
            <div>
              <h3 className="font-bold text-slate-900 text-base">
                Gross Rent Volume & Landlord Disbursements
              </h3>
              <p className="text-xs text-slate-500">
                Monthly historical collections vs net settled payouts (6-month view)
              </p>
            </div>
            <div className="flex items-center gap-2">
              <span className="flex items-center gap-1 text-xs text-slate-600">
                <span className="w-3 h-3 rounded bg-emerald-500 inline-block" /> Gross Rent
              </span>
              <span className="flex items-center gap-1 text-xs text-slate-600">
                <span className="w-3 h-3 rounded bg-blue-500 inline-block" /> Payout
              </span>
            </div>
          </div>

          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={monthlyRevenueData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorGross" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10B981" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#10B981" stopOpacity={0.0} />
                  </linearGradient>
                  <linearGradient id="colorPayout" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#3B82F6" stopOpacity={0.0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
                <XAxis dataKey="month" stroke="#94A3B8" fontSize={12} tickLine={false} />
                <YAxis stroke="#94A3B8" fontSize={12} tickLine={false} tickFormatter={(val) => `$${val}`} />
                <Tooltip
                  formatter={(val: any) => [`$${Number(val).toLocaleString()}`, '']}
                  contentStyle={{ backgroundColor: '#1E293B', borderColor: '#334155', borderRadius: '12px', color: '#fff', fontSize: '12px' }}
                />
                <Area type="monotone" dataKey="revenue" name="Gross Rent" stroke="#10B981" strokeWidth={2.5} fillOpacity={1} fill="url(#colorGross)" />
                <Area type="monotone" dataKey="payout" name="Landlord Payout" stroke="#3B82F6" strokeWidth={2} fillOpacity={1} fill="url(#colorPayout)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Payment Channels Pie Chart (1 col) */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between">
          <div>
            <h3 className="font-bold text-slate-900 text-base">
              Payment Rail Breakdown
            </h3>
            <p className="text-xs text-slate-500 mb-4">
              Real-time payment volume split by rails
            </p>

            <div className="h-52 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={paymentMethodData}
                    cx="50%"
                    cy="50%"
                    innerRadius={55}
                    outerRadius={80}
                    paddingAngle={4}
                    dataKey="value"
                  >
                    {paymentMethodData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    formatter={(val: any) => [`$${Number(val).toLocaleString()}`, '']}
                    contentStyle={{ backgroundColor: '#1E293B', borderColor: '#334155', borderRadius: '12px', color: '#fff', fontSize: '12px' }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="space-y-2 pt-2 border-t border-slate-100">
            {paymentMethodData.map((item) => (
              <div key={item.name} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="text-slate-700 font-medium">{item.name}</span>
                </div>
                <span className="font-bold text-slate-900">{currency} {item.value.toLocaleString()}</span>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Critical Actions & Audit Trail Stream Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left: Pending Super Admin Approvals & Overdue Alerts (1 col) */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-slate-900 text-sm flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-indigo-600" />
              Pending Compliance & KYC
            </h3>
            <span className="text-xs bg-amber-50 text-amber-700 font-semibold px-2 py-0.5 rounded border border-amber-200">
              {pendingKycUsers.length} Pending
            </span>
          </div>

          {pendingKycUsers.length === 0 ? (
            <div className="py-8 text-center text-xs text-slate-400">
              All landlord & tenant identities verified.
            </div>
          ) : (
            <div className="space-y-2.5">
              {pendingKycUsers.map((u) => (
                <div
                  key={u.id}
                  className="p-3 rounded-xl border border-slate-200 bg-slate-50 flex items-center justify-between gap-3 text-xs"
                >
                  <div>
                    <div className="flex items-center gap-1.5">
                      <span className="font-bold text-slate-900">{u.name}</span>
                      <span className="text-[10px] uppercase font-bold px-1.5 py-0.5 rounded bg-slate-200 text-slate-700">
                        {u.type}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500">{u.sub}</p>
                  </div>
                  <button
                    onClick={() => {
                      if (u.type === 'landlord') verifyLandlordKYC(u.id, 'verified');
                      else verifyTenantKYC(u.id, 'verified');
                    }}
                    className="px-2.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-[11px] transition-colors whitespace-nowrap shadow-sm"
                  >
                    Approve KYC
                  </button>
                </div>
              ))}
            </div>
          )}

          {/* Overdue Delinquencies */}
          <div className="pt-3 border-t border-slate-100">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-rose-700 flex items-center gap-1">
                <AlertTriangle className="w-3.5 h-3.5" /> Overdue Escalations
              </span>
              <button
                onClick={() => onNavigateTab('payments')}
                className="text-[11px] text-blue-600 hover:underline font-semibold"
              >
                Manage &rarr;
              </button>
            </div>
            <div className="space-y-2">
              {overdueCycles.map((c) => {
                const t = tenants.find((item) => item.id === c.tenantId);
                return (
                  <div
                    key={c.id}
                    className="p-2.5 rounded-lg bg-rose-50/60 border border-rose-200/80 flex items-center justify-between text-xs"
                  >
                    <div>
                      <p className="font-bold text-slate-900">{t?.name}</p>
                      <p className="text-[11px] text-slate-500">{t?.unitNumber} · Due {c.dueDate}</p>
                    </div>
                    <span className="font-bold text-rose-700">
                      {currency} {c.balanceDue}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right: Live Audit Log Stream (2 cols) */}
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold text-slate-900 text-base flex items-center gap-2">
                <Clock className="w-4 h-4 text-emerald-600" />
                Live System Audit & Security Trail
              </h3>
              <p className="text-xs text-slate-500">
                Immutable, real-time records of all administrative actions and payments
              </p>
            </div>
            <button
              onClick={() => onNavigateTab('audit_logs')}
              className="text-xs text-blue-600 font-semibold hover:text-blue-700 flex items-center gap-1"
            >
              Full Audit Vault &rarr;
            </button>
          </div>

          <div className="space-y-2.5 max-h-80 overflow-y-auto">
            {auditLogs.slice(0, 6).map((log) => {
              const badgeColors = {
                info: 'bg-blue-50 text-blue-700 border-blue-200',
                warning: 'bg-amber-50 text-amber-700 border-amber-200',
                critical: 'bg-rose-50 text-rose-700 border-rose-200',
              };

              return (
                <div
                  key={log.id}
                  className="p-3 rounded-xl border border-slate-100 bg-slate-50/50 hover:bg-slate-50 transition-colors text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                >
                  <div className="space-y-0.5">
                    <div className="flex items-center gap-2">
                      <span className={`text-[10px] font-bold uppercase px-1.5 py-0.5 rounded border ${badgeColors[log.severity]}`}>
                        {log.category.replace('_', ' ')}
                      </span>
                      <span className="font-semibold text-slate-900 font-mono text-[11px]">
                        {log.action}
                      </span>
                    </div>
                    <p className="text-slate-600 text-[11px] leading-relaxed">
                      {log.details}
                    </p>
                  </div>
                  <div className="text-right sm:min-w-28 text-[10px] text-slate-400 font-mono">
                    <div>{log.timestamp}</div>
                    <div className="text-slate-500">{log.actorName}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>

    </div>
  );
};
