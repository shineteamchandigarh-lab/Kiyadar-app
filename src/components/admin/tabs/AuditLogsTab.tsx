import React, { useState } from 'react';
import {
  ShieldAlert,
  Search,
  Filter,
  Clock,
  User,
  Shield,
  FileCode,
  AlertTriangle,
  CheckCircle,
  X,
  Code,
  Terminal,
} from 'lucide-react';
import { useRent } from '../../../context/RentContext';
import { AuditLogEntry } from '../../../types';

export const AuditLogsTab: React.FC = () => {
  const { auditLogs } = useRent();

  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [severityFilter, setSeverityFilter] = useState<string>('all');
  const [selectedLogForDetails, setSelectedLogForDetails] = useState<AuditLogEntry | null>(null);

  const filteredLogs = auditLogs.filter((log) => {
    const matchesSearch =
      log.action.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.details.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.actorName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (log.targetResource && log.targetResource.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesCategory = categoryFilter === 'all' || log.category === categoryFilter;
    const matchesSeverity = severityFilter === 'all' || log.severity === severityFilter;

    return matchesSearch && matchesCategory && matchesSeverity;
  });

  const severityBadge = {
    info: 'bg-blue-50 text-blue-700 border-blue-200',
    warning: 'bg-amber-50 text-amber-700 border-amber-200',
    critical: 'bg-rose-50 text-rose-700 border-rose-200',
  };

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900 tracking-tight">
            Immutable Security & Audit Trail Vault
          </h2>
          <p className="text-xs text-slate-500">
            Cryptographically sealed timeline of all administrative operations, payment overrides, role modifications, and logins.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 font-semibold flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            Audit Daemon Active
          </span>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          
          <div className="flex items-center gap-2">
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="bg-slate-50 border border-slate-200 text-slate-700 rounded-lg px-2.5 py-1.5 text-xs font-medium focus:outline-none"
            >
              <option value="all">All Event Categories</option>
              <option value="PAYMENT_OP">Payment Operations</option>
              <option value="USER_MANAGEMENT">User Management</option>
              <option value="RENT_ADJUSTMENT">Rent Adjustments & Hikes</option>
              <option value="TEMPLATE_EDIT">Template & Broadcasts</option>
              <option value="RBAC_CHANGE">RBAC Permissions</option>
              <option value="SECURITY_AUTH">Security & Authentication</option>
              <option value="SYSTEM_SETTING">System Settings</option>
            </select>

            <select
              value={severityFilter}
              onChange={(e) => setSeverityFilter(e.target.value)}
              className="bg-slate-50 border border-slate-200 text-slate-700 rounded-lg px-2.5 py-1.5 text-xs font-medium focus:outline-none"
            >
              <option value="all">All Severity Levels</option>
              <option value="info">Info</option>
              <option value="warning">Warning</option>
              <option value="critical">Critical</option>
            </select>
          </div>

          <div className="text-xs text-slate-500 font-medium">
            Showing <strong className="text-slate-900">{filteredLogs.length}</strong> of {auditLogs.length} logs
          </div>
        </div>

        {/* Search */}
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search action keyword, actor, target resource (e.g. TENANT:tenant_1), or detail..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-slate-900"
          />
        </div>
      </div>

      {/* Logs Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-600 border-b border-slate-200 uppercase font-semibold text-[11px]">
              <tr>
                <th className="px-5 py-3.5">Timestamp & IP</th>
                <th className="px-4 py-3.5">Actor Identity</th>
                <th className="px-4 py-3.5">Action Identifier</th>
                <th className="px-4 py-3.5">Category</th>
                <th className="px-4 py-3.5">Severity</th>
                <th className="px-4 py-3.5">Target Resource</th>
                <th className="px-5 py-3.5 text-right">Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium">
              {filteredLogs.length === 0 ? (
                <tr>
                  <td colSpan={7} className="text-center py-12 text-slate-400 text-xs">
                    No audit records matching your filter criteria.
                  </td>
                </tr>
              ) : (
                filteredLogs.map((log) => (
                  <tr key={log.id} className="hover:bg-slate-50/80 transition-colors">
                    
                    {/* Timestamp & IP */}
                    <td className="px-5 py-4">
                      <div className="font-mono text-slate-900 text-[11px]">{log.timestamp}</div>
                      <div className="text-[10px] text-slate-400 font-mono mt-0.5">{log.ipAddress || '192.0.2.45'}</div>
                    </td>

                    {/* Actor */}
                    <td className="px-4 py-4">
                      <div className="font-bold text-slate-900">{log.actorName}</div>
                      <div className="text-[10px] text-slate-400">{log.actorRole}</div>
                    </td>

                    {/* Action */}
                    <td className="px-4 py-4 font-mono font-bold text-slate-800 text-[11px]">
                      {log.action}
                    </td>

                    {/* Category */}
                    <td className="px-4 py-4">
                      <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded bg-slate-100 text-slate-700 border border-slate-200">
                        {log.category.replace(/_/g, ' ')}
                      </span>
                    </td>

                    {/* Severity */}
                    <td className="px-4 py-4">
                      <span
                        className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded border ${
                          severityBadge[log.severity]
                        }`}
                      >
                        {log.severity}
                      </span>
                    </td>

                    {/* Target */}
                    <td className="px-4 py-4 font-mono text-[11px] text-slate-500">
                      {log.targetResource || 'GLOBAL'}
                    </td>

                    {/* Action Details button */}
                    <td className="px-5 py-4 text-right">
                      <button
                        onClick={() => setSelectedLogForDetails(log)}
                        className="px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-[11px] font-semibold transition-colors"
                      >
                        Inspect Diff
                      </button>
                    </td>

                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Log Detail / Diff Payload Modal */}
      {selectedLogForDetails && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-slate-900 text-slate-100 rounded-2xl shadow-2xl border border-slate-700 max-w-xl w-full overflow-hidden font-mono text-xs">
            <div className="p-4 bg-slate-800 border-b border-slate-700 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Terminal className="w-4 h-4 text-emerald-400" />
                <span className="font-bold text-white">Audit Event Dossier</span>
              </div>
              <button
                onClick={() => setSelectedLogForDetails(null)}
                className="p-1 rounded-lg text-slate-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 space-y-4 max-h-[450px] overflow-y-auto font-sans">
              <div className="space-y-1">
                <div className="text-[11px] text-slate-400 uppercase font-semibold">Action Summary</div>
                <p className="text-sm font-bold text-white font-mono">{selectedLogForDetails.action}</p>
                <p className="text-xs text-slate-300 mt-1 leading-relaxed bg-slate-800/60 p-3 rounded-xl border border-slate-700">
                  {selectedLogForDetails.details}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs bg-slate-950 p-3.5 rounded-xl border border-slate-800 font-mono">
                <div>
                  <span className="text-slate-500">Actor:</span>{' '}
                  <span className="text-emerald-400">{selectedLogForDetails.actorName}</span>
                </div>
                <div>
                  <span className="text-slate-500">Timestamp:</span>{' '}
                  <span className="text-slate-300">{selectedLogForDetails.timestamp}</span>
                </div>
                <div>
                  <span className="text-slate-500">Target:</span>{' '}
                  <span className="text-indigo-400">{selectedLogForDetails.targetResource || 'N/A'}</span>
                </div>
                <div>
                  <span className="text-slate-500">Client IP:</span>{' '}
                  <span className="text-slate-300">{selectedLogForDetails.ipAddress || '192.0.2.45'}</span>
                </div>
              </div>

              {selectedLogForDetails.diffPayload && (
                <div className="space-y-1 font-mono">
                  <div className="text-[11px] text-slate-400 uppercase font-semibold">State Mutation Diff</div>
                  <pre className="p-3 rounded-xl bg-slate-950 text-emerald-300 text-[11px] overflow-x-auto border border-slate-800">
                    {JSON.stringify(selectedLogForDetails.diffPayload, null, 2)}
                  </pre>
                </div>
              )}
            </div>

            <div className="p-3 bg-slate-800 border-t border-slate-700 flex items-center justify-end">
              <button
                onClick={() => setSelectedLogForDetails(null)}
                className="px-4 py-1.5 rounded-xl bg-slate-700 hover:bg-slate-600 text-white font-sans text-xs font-semibold"
              >
                Dismiss
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
