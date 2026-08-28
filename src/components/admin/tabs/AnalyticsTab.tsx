import React from 'react';
import {
  TrendingUp,
  BarChart3,
  Smartphone,
  ShieldCheck,
  Zap,
  Activity,
  Layers,
  ArrowUpRight,
  Building,
} from 'lucide-react';
import { useRent } from '../../../context/RentContext';
import {
  BarChart,
  Bar,
  LineChart,
  Line,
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

export const AnalyticsTab: React.FC = () => {
  const { platformMetrics, currency, tenants, landlords, payments, cycles } = useRent();

  // Weekly payment velocity
  const velocityData = [
    { day: 'Mon', onTime: 3200, delayed: 400 },
    { day: 'Tue', onTime: 4100, delayed: 300 },
    { day: 'Wed', onTime: 5300, delayed: 600 },
    { day: 'Thu', onTime: 4800, delayed: 200 },
    { day: 'Fri', onTime: 6200, delayed: 500 },
    { day: 'Sat', onTime: 2100, delayed: 100 },
    { day: 'Sun', onTime: 1800, delayed: 150 },
  ];

  // Mobile App Operating System & Version distribution
  const deviceData = [
    { name: 'iOS App (v3.4.1)', count: 8, color: '#3B82F6' },
    { name: 'Android App (v3.4.0)', count: 4, color: '#10B981' },
    { name: 'Web PWA Client', count: 2, color: '#8B5CF6' },
  ];

  // Payment Health Distribution
  const healthDistribution = [
    { range: '90-100 (Prime)', count: 5, color: '#10B981' },
    { range: '75-89 (Good)', count: 3, color: '#3B82F6' },
    { range: '50-74 (Fair)', count: 1, color: '#F59E0B' },
    { range: '<50 (High Risk)', count: 0, color: '#EF4444' },
  ];

  // Property performance breakdown
  const propertyStats = [
    { name: 'Highline Heights', units: 4, occupied: 4, collected: 6200, rate: '100%' },
    { name: 'Sunset Ridge Estates', units: 2, occupied: 2, collected: 2950, rate: '100%' },
    { name: 'Grand Central Lofts', units: 3, occupied: 3, collected: 3600, rate: '92%' },
  ];

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div>
        <h2 className="text-xl font-bold text-slate-900 tracking-tight">
          System Analytics & Telemetry Intelligence
        </h2>
        <p className="text-xs text-slate-500">
          In-depth insights on cash collection velocity, payment health scores, and client device infrastructure.
        </p>
      </div>

      {/* Grid: 2 Major Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Weekly Rent Inflow Velocity */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-bold text-slate-900 text-sm">
                Rent Inflow Velocity (Daily)
              </h3>
              <p className="text-xs text-slate-500">On-time settlements vs grace-period collections</p>
            </div>
            <span className="text-xs font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
              Peak: Friday ($6.2k)
            </span>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={velocityData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
                <XAxis dataKey="day" stroke="#94A3B8" fontSize={12} tickLine={false} />
                <YAxis stroke="#94A3B8" fontSize={12} tickLine={false} tickFormatter={(v) => `$${v}`} />
                <Tooltip
                  formatter={(val: any) => [`$${Number(val).toLocaleString()}`, '']}
                  contentStyle={{ backgroundColor: '#1E293B', borderColor: '#334155', borderRadius: '12px', color: '#fff', fontSize: '12px' }}
                />
                <Legend wrapperStyle={{ fontSize: '12px' }} />
                <Bar dataKey="onTime" name="On-Time Settlement" fill="#10B981" radius={[4, 4, 0, 0]} />
                <Bar dataKey="delayed" name="Delayed / Follow-up" fill="#F59E0B" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Tenant Payment Health Scores */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-bold text-slate-900 text-sm">
                Tenant Credit & Reliability Matrix
              </h3>
              <p className="text-xs text-slate-500">Distribution of internal health scores across rent rolls</p>
            </div>
            <span className="text-xs font-semibold text-blue-600 bg-blue-50 px-2 py-0.5 rounded border border-blue-200">
              Avg Score: 88/100
            </span>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={healthDistribution} layout="vertical" margin={{ top: 10, right: 20, left: 40, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
                <XAxis type="number" stroke="#94A3B8" fontSize={12} />
                <YAxis type="category" dataKey="range" stroke="#94A3B8" fontSize={11} tickLine={false} />
                <Tooltip
                  formatter={(val: any) => [`${val} Tenants`, 'Count']}
                  contentStyle={{ backgroundColor: '#1E293B', borderColor: '#334155', borderRadius: '12px', color: '#fff', fontSize: '12px' }}
                />
                <Bar dataKey="count" fill="#3B82F6" radius={[0, 6, 6, 0]}>
                  {healthDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

      {/* Bottom Row: Mobile App Versions & Property Occupancy */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Device Adoption Breakdown (1 col) */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
          <h3 className="font-bold text-slate-900 text-sm flex items-center gap-2">
            <Smartphone className="w-4 h-4 text-emerald-600" />
            Client OS & App Distribution
          </h3>

          <div className="space-y-3">
            {deviceData.map((d) => (
              <div key={d.name} className="space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-slate-700">{d.name}</span>
                  <span className="font-bold text-slate-900">{d.count} Devices ({Math.round((d.count / 14) * 100)}%)</span>
                </div>
                <div className="w-full h-2 rounded-full bg-slate-100 overflow-hidden">
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: `${(d.count / 14) * 100}%`,
                      backgroundColor: d.color,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-[11px] text-slate-600 space-y-1">
            <div className="font-bold text-slate-900">Push Notification Gateway</div>
            <p>APNS & FCM push delivery success rate: <strong>98.4%</strong> with 0.8s avg transit time.</p>
          </div>
        </div>

        {/* Property Portfolio Yield Table (2 cols) */}
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold text-slate-900 text-sm flex items-center gap-2">
                <Building className="w-4 h-4 text-indigo-600" />
                Portfolio Yield & Occupancy Metrics
              </h3>
              <p className="text-xs text-slate-500">Rent roll performance across managed properties</p>
            </div>
            <span className="text-xs font-semibold text-slate-700 bg-slate-100 px-2 py-0.5 rounded">
              3 Managed Properties
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-500 uppercase font-semibold text-[10px] border-b border-slate-200">
                <tr>
                  <th className="px-4 py-2.5">Property Name</th>
                  <th className="px-4 py-2.5">Units / Occupancy</th>
                  <th className="px-4 py-2.5">Total Month Rent</th>
                  <th className="px-4 py-2.5">On-Time Rate</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-medium">
                {propertyStats.map((p) => (
                  <tr key={p.name} className="hover:bg-slate-50">
                    <td className="px-4 py-3 font-bold text-slate-900">{p.name}</td>
                    <td className="px-4 py-3 text-slate-600">
                      {p.occupied}/{p.units} Units (100%)
                    </td>
                    <td className="px-4 py-3 font-bold text-slate-900">
                      {currency} {p.collected.toLocaleString()}
                    </td>
                    <td className="px-4 py-3">
                      <span className="px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 font-bold text-[11px] border border-emerald-200">
                        {p.rate}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>

    </div>
  );
};
