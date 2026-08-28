import React, { useState } from 'react';
import {
  FileText,
  Download,
  Calendar,
  DollarSign,
  TrendingUp,
  CreditCard,
  PieChart,
  CheckCircle2,
  AlertCircle,
  FileSpreadsheet,
  Building,
} from 'lucide-react';
import { useRent } from '../../context/RentContext';
import { formatCurrency, generateMonthlyReportPDF, exportToCSV } from '../../utils/pdfGenerator';

export const ReportsView: React.FC = () => {
  const { cycles, tenants, landlord, currency, selectedMonth, setSelectedMonth } = useRent();

  // Distinct months available in cycles
  const months = Array.from(new Set<string>(cycles.map((c) => c.month))).sort((a, b) => b.localeCompare(a));
  const currentMonthCycles = cycles.filter((c) => c.month === selectedMonth);

  const totalExpected = currentMonthCycles.reduce((sum, c) => sum + c.totalDue, 0);
  const totalCollected = currentMonthCycles.reduce((sum, c) => sum + c.amountPaid, 0);
  const totalOutstanding = currentMonthCycles.reduce((sum, c) => sum + c.balanceDue, 0);
  const collectionRate = totalExpected > 0 ? Math.round((totalCollected / totalExpected) * 100) : 0;

  const paidCount = currentMonthCycles.filter((c) => c.status === 'paid').length;
  const partialCount = currentMonthCycles.filter((c) => c.status === 'partial').length;
  const overdueCount = currentMonthCycles.filter((c) => c.status === 'overdue').length;

  const monthLabel = currentMonthCycles[0]?.monthName || selectedMonth;

  const handleExportPDF = () => {
    const doc = generateMonthlyReportPDF(monthLabel, currentMonthCycles, tenants, landlord);
    doc.save(`Rent_Report_${selectedMonth}_${landlord.businessName.replace(/\s+/g, '_')}.pdf`);
  };

  const handleExportCSV = () => {
    exportToCSV(currentMonthCycles, tenants, currency);
  };

  return (
    <div className="space-y-6">
      
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-200">
              <FileText className="w-4 h-4" />
            </span>
            <h2 className="text-lg font-bold text-slate-900">Financial Reports & PDF Export</h2>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Generate printable PDF revenue statements and CSV spreadsheets for audit & tax reconciliation.
          </p>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          {/* Month Selector */}
          <select
            value={selectedMonth}
            onChange={(e) => setSelectedMonth(e.target.value)}
            className="px-3 py-2 text-xs font-semibold rounded-xl border border-slate-300 bg-white text-slate-800 shadow-xs focus:ring-2 focus:ring-slate-900 cursor-pointer"
          >
            {months.map((m) => (
              <option key={m} value={m}>
                {m === '2026-08' ? 'August 2026 (Current)' : m === '2026-07' ? 'July 2026' : m}
              </option>
            ))}
          </select>

          {/* Export CSV */}
          <button
            onClick={handleExportCSV}
            className="px-3.5 py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 font-semibold text-xs flex items-center gap-1.5 transition-colors shadow-xs"
          >
            <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-600" />
            <span>Export CSV</span>
          </button>

          {/* Export PDF */}
          <button
            onClick={handleExportPDF}
            className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs flex items-center gap-1.5 transition-colors shadow-sm"
          >
            <Download className="w-3.5 h-3.5 text-emerald-400" />
            <span>Download PDF Report</span>
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm">
          <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Total Expected Rent</p>
          <p className="text-2xl font-black text-slate-900 mt-1">{formatCurrency(totalExpected, currency)}</p>
          <p className="text-xs text-slate-500 mt-2">{currentMonthCycles.length} Total Units</p>
        </div>

        <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm">
          <p className="text-[11px] font-bold text-emerald-600 uppercase tracking-wider">Collected Revenue</p>
          <p className="text-2xl font-black text-emerald-600 mt-1">{formatCurrency(totalCollected, currency)}</p>
          <p className="text-xs text-emerald-700 font-medium mt-2">{collectionRate}% collected</p>
        </div>

        <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm">
          <p className="text-[11px] font-bold text-rose-500 uppercase tracking-wider">Outstanding Balance</p>
          <p className="text-2xl font-black text-rose-600 mt-1">{formatCurrency(totalOutstanding, currency)}</p>
          <p className="text-xs text-rose-600 font-medium mt-2">{overdueCount} overdue units</p>
        </div>

        <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm">
          <p className="text-[11px] font-bold text-blue-500 uppercase tracking-wider">Collection Progress</p>
          <div className="w-full bg-slate-100 rounded-full h-3 mt-3 overflow-hidden">
            <div
              className="bg-emerald-500 h-full rounded-full transition-all duration-500"
              style={{ width: `${collectionRate}%` }}
            />
          </div>
          <div className="flex justify-between text-xs text-slate-600 mt-2">
            <span>{paidCount} Fully Paid</span>
            <span>{partialCount} Partial</span>
          </div>
        </div>
      </div>

      {/* Report Breakdown Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-5 border-b border-slate-100 flex items-center justify-between">
          <h3 className="font-bold text-slate-900 text-sm">
            Detailed Statement Breakdown — {monthLabel}
          </h3>
          <span className="text-xs text-slate-500 font-mono">
            {currentMonthCycles.length} Records
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead>
              <tr className="border-b border-slate-200 text-slate-500 font-semibold bg-slate-50">
                <th className="py-3 px-4">Tenant / Unit</th>
                <th className="py-3 px-4">Property</th>
                <th className="py-3 px-4">Due Date</th>
                <th className="py-3 px-4 text-right">Rent Total</th>
                <th className="py-3 px-4 text-right">Paid So Far</th>
                <th className="py-3 px-4 text-right">Balance Due</th>
                <th className="py-3 px-4 text-center">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {currentMonthCycles.map((c) => {
                const tenant = tenants.find((t) => t.id === c.tenantId);
                return (
                  <tr key={c.id} className="hover:bg-slate-50/60 transition-colors">
                    <td className="py-3 px-4">
                      <p className="font-bold text-slate-900">{tenant?.name || 'Unknown'}</p>
                      <p className="text-[11px] text-slate-500">{tenant?.unitNumber}</p>
                    </td>
                    <td className="py-3 px-4 text-slate-600">{tenant?.propertyName}</td>
                    <td className="py-3 px-4 font-mono text-slate-700">{c.dueDate}</td>
                    <td className="py-3 px-4 text-right font-semibold text-slate-900">
                      {formatCurrency(c.totalDue, currency)}
                    </td>
                    <td className="py-3 px-4 text-right font-bold text-emerald-700">
                      {formatCurrency(c.amountPaid, currency)}
                    </td>
                    <td className="py-3 px-4 text-right font-bold">
                      <span className={c.balanceDue > 0 ? 'text-rose-600' : 'text-slate-400'}>
                        {formatCurrency(c.balanceDue, currency)}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-center">
                      <span
                        className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                          c.status === 'paid'
                            ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                            : c.status === 'partial'
                            ? 'bg-amber-50 text-amber-700 border border-amber-200'
                            : 'bg-rose-50 text-rose-700 border border-rose-200'
                        }`}
                      >
                        {c.status}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
            <tfoot>
              <tr className="bg-slate-50 border-t-2 border-slate-200 font-bold text-slate-900">
                <td className="py-3 px-4" colSpan={3}>
                  TOTALS ({monthLabel})
                </td>
                <td className="py-3 px-4 text-right">{formatCurrency(totalExpected, currency)}</td>
                <td className="py-3 px-4 text-right text-emerald-700">
                  {formatCurrency(totalCollected, currency)}
                </td>
                <td className="py-3 px-4 text-right text-rose-600">
                  {formatCurrency(totalOutstanding, currency)}
                </td>
                <td className="py-3 px-4 text-center text-xs text-slate-600">
                  {collectionRate}%
                </td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>

    </div>
  );
};
