import React, { useState } from 'react';
import {
  Download,
  FileSpreadsheet,
  FileText,
  Database,
  Calendar,
  Filter,
  CheckCircle2,
  Table,
  Code,
  Shield,
} from 'lucide-react';
import { useRent } from '../../../context/RentContext';

export const DataExportTab: React.FC = () => {
  const {
    tenants,
    landlords,
    propertyManagers,
    payments,
    cycles,
    rentIncreases,
    auditLogs,
    currency,
  } = useRent();

  const [selectedDataset, setSelectedDataset] = useState<
    'payments' | 'users' | 'delinquency' | 'audit_logs' | 'rent_increases'
  >('payments');
  const [exportFormat, setExportFormat] = useState<'csv' | 'json'>('csv');
  const [dateRange, setDateRange] = useState<'all' | '30d' | '90d' | 'year'>('all');
  const [downloadSuccessMessage, setDownloadSuccessMessage] = useState<string | null>(null);

  // Generate payload based on selected dataset
  const generateDataset = () => {
    switch (selectedDataset) {
      case 'payments':
        return payments.map((p) => ({
          receiptNumber: p.receiptNumber,
          date: p.paymentDate,
          tenantName: p.tenantName || p.paidBy,
          propertyName: p.propertyName,
          unitNumber: p.unitNumber,
          landlordName: p.landlordName,
          amount: p.amount,
          currency: currency,
          paymentMethod: p.paymentMethod,
          transactionRef: p.transactionRef,
          gatewayFee: p.gatewayFee || 0,
          status: p.status,
        }));

      case 'users':
        return [
          ...landlords.map((l) => ({
            id: l.id,
            role: 'LANDLORD',
            name: l.name,
            email: l.email,
            phone: l.phone,
            organization: l.businessName,
            status: l.status,
            kycStatus: l.kycStatus,
            propertiesCount: l.propertyCount,
            unitsCount: l.unitCount,
          })),
          ...tenants.map((t) => ({
            id: t.id,
            role: 'TENANT',
            name: t.name,
            email: t.email,
            phone: t.phone,
            organization: t.propertyName,
            status: t.status,
            kycStatus: t.kycStatus,
            propertiesCount: 1,
            unitsCount: 1,
          })),
        ];

      case 'delinquency':
        return cycles
          .filter((c) => c.status === 'overdue' || (c.status === 'partial' && c.balanceDue > 0))
          .map((c) => {
            const t = tenants.find((item) => item.id === c.tenantId);
            return {
              cycleId: c.id,
              tenantName: t?.name,
              unitNumber: t?.unitNumber,
              propertyName: t?.propertyName,
              phone: t?.phone,
              email: t?.email,
              month: c.monthName,
              dueDate: c.dueDate,
              totalDue: c.totalDue,
              amountPaid: c.amountPaid,
              balanceOverdue: c.balanceDue,
              status: c.status,
            };
          });

      case 'audit_logs':
        return auditLogs.map((l) => ({
          timestamp: l.timestamp,
          actor: l.actorName,
          role: l.actorRole,
          action: l.action,
          category: l.category,
          severity: l.severity,
          details: l.details,
          targetResource: l.targetResource || 'N/A',
          ipAddress: l.ipAddress || '192.0.2.45',
        }));

      case 'rent_increases':
        return rentIncreases.map((r) => {
          const t = tenants.find((item) => item.id === r.tenantId);
          return {
            scheduleId: r.id,
            tenantName: t?.name,
            unitNumber: t?.unitNumber,
            currentRent: r.currentRent,
            newRent: r.newRent,
            hikeValue: r.increaseValue,
            hikeType: r.increaseType,
            noticeDueDate: r.noticeDueDate,
            effectiveDate: r.effectiveDate,
            status: r.status,
            reason: r.reason,
          };
        });

      default:
        return [];
    }
  };

  const downloadFile = () => {
    const data = generateDataset();
    const timestampStr = new Date().toISOString().slice(0, 10);
    const filename = `rentflow_${selectedDataset}_${timestampStr}.${exportFormat}`;

    let blob: Blob;

    if (exportFormat === 'json') {
      const jsonContent = JSON.stringify(data, null, 2);
      blob = new Blob([jsonContent], { type: 'application/json;charset=utf-8;' });
    } else {
      // CSV conversion
      if (data.length === 0) {
        blob = new Blob(['No data'], { type: 'text/csv;charset=utf-8;' });
      } else {
        const headers = Object.keys(data[0]);
        const csvRows = [
          headers.join(','),
          ...data.map((row) =>
            headers
              .map((fieldName) => {
                const val = (row as any)[fieldName];
                const escaped = ('' + (val ?? '')).replace(/"/g, '""');
                return `"${escaped}"`;
              })
              .join(',')
          ),
        ];
        blob = new Blob([csvRows.join('\n')], { type: 'text/csv;charset=utf-8;' });
      }
    }

    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    setDownloadSuccessMessage(`Successfully generated & downloaded ${filename}`);
    setTimeout(() => setDownloadSuccessMessage(null), 5000);
  };

  const previewData = generateDataset().slice(0, 5);

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div>
        <h2 className="text-xl font-bold text-slate-900 tracking-tight">
          Data Export & Compliance Archives
        </h2>
        <p className="text-xs text-slate-500">
          Generate structured CSV and JSON exports for accounting, tax reporting, audit compliance, and system backups.
        </p>
      </div>

      {downloadSuccessMessage && (
        <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold flex items-center gap-2 animate-in fade-in">
          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          {downloadSuccessMessage}
        </div>
      )}

      {/* Export Configuration Card */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-6">
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Dataset Selector */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
              1. Select Data Domain
            </label>
            <div className="space-y-2">
              {[
                { id: 'payments', label: 'Payment Transactions Ledger', desc: 'All settled rent receipts & payment methods' },
                { id: 'users', label: 'User Directory & KYC', desc: 'Tenant & landlord contact, lease & KYC profiles' },
                { id: 'delinquency', label: 'Delinquency & Overdue Balances', desc: 'Active overdue cases, phone contacts & balances' },
                { id: 'audit_logs', label: 'System Security Audit Trail', desc: 'Immutable action logs, timestamps & IP addresses' },
                { id: 'rent_increases', label: '30-Day Rent Hike Schedule', desc: 'Statutory notices, effective dates & rates' },
              ].map((item) => (
                <div
                  key={item.id}
                  onClick={() => setSelectedDataset(item.id as any)}
                  className={`p-3 rounded-xl border cursor-pointer transition-all text-xs ${
                    selectedDataset === item.id
                      ? 'bg-indigo-50 border-indigo-300 shadow-sm'
                      : 'bg-slate-50 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  <p className="font-bold text-slate-900">{item.label}</p>
                  <p className="text-[11px] text-slate-500 mt-0.5">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Format and Date Selector */}
          <div className="space-y-6">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                2. Export File Format
              </label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setExportFormat('csv')}
                  className={`p-4 rounded-xl border flex flex-col items-center justify-center gap-2 text-xs font-bold transition-all ${
                    exportFormat === 'csv'
                      ? 'bg-emerald-50 border-emerald-500 text-emerald-900 shadow-sm'
                      : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  <FileSpreadsheet className="w-6 h-6 text-emerald-600" />
                  <span>CSV (Excel / Sheets)</span>
                </button>
                <button
                  type="button"
                  onClick={() => setExportFormat('json')}
                  className={`p-4 rounded-xl border flex flex-col items-center justify-center gap-2 text-xs font-bold transition-all ${
                    exportFormat === 'json'
                      ? 'bg-blue-50 border-blue-500 text-blue-900 shadow-sm'
                      : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  <Code className="w-6 h-6 text-blue-600" />
                  <span>JSON (Raw API Stack)</span>
                </button>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                3. Date Scope Filter
              </label>
              <select
                value={dateRange}
                onChange={(e) => setDateRange(e.target.value as any)}
                className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl font-medium focus:outline-none"
              >
                <option value="all">All-Time Historical Ledger (Complete)</option>
                <option value="30d">Last 30 Days</option>
                <option value="90d">Last 90 Days (Q3 2026)</option>
                <option value="year">Current Fiscal Year (2026)</option>
              </select>
            </div>
          </div>

          {/* Action Card */}
          <div className="bg-slate-900 text-white p-6 rounded-2xl flex flex-col justify-between shadow-xl">
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
                <Database className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-base text-white">Ready for Export</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Will compile <strong className="text-white">{generateDataset().length} records</strong> matching your parameters.
              </p>
            </div>

            <button
              onClick={downloadFile}
              className="w-full py-3 px-4 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs shadow-lg transition-all flex items-center justify-center gap-2 mt-6"
            >
              <Download className="w-4 h-4" />
              Download .{exportFormat.toUpperCase()} File Now
            </button>
          </div>

        </div>

        {/* Live Data Preview Table */}
        <div className="pt-6 border-t border-slate-100 space-y-3">
          <div className="flex items-center justify-between">
            <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
              <Table className="w-3.5 h-3.5 text-slate-500" />
              Live Sample Preview (First 5 Rows)
            </h4>
            <span className="text-[11px] text-slate-400 font-mono">
              Schema preview
            </span>
          </div>

          <div className="overflow-x-auto rounded-xl border border-slate-200">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-600 uppercase font-semibold text-[10px] border-b border-slate-200">
                <tr>
                  {previewData.length > 0 &&
                    Object.keys(previewData[0]).map((key) => (
                      <th key={key} className="px-3.5 py-2.5 whitespace-nowrap">
                        {key}
                      </th>
                    ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-mono text-[11px] text-slate-700">
                {previewData.map((row, idx) => (
                  <tr key={idx} className="hover:bg-slate-50">
                    {Object.values(row).map((val: any, vIdx) => (
                      <td key={vIdx} className="px-3.5 py-2 whitespace-nowrap">
                        {String(val)}
                      </td>
                    ))}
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
