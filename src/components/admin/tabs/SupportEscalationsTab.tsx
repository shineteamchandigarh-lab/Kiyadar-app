import React, { useState } from 'react';
import {
  Headphones,
  LifeBuoy,
  BadgeAlert,
  CheckCircle2,
  Clock,
  Send,
  User,
  Shield,
  Search,
  Filter,
  Check,
  AlertTriangle,
  FileText,
} from 'lucide-react';
import { useRent } from '../../../context/RentContext';
import { SupportTicket } from '../../../types';

export const SupportEscalationsTab: React.FC = () => {
  const {
    supportTickets,
    customerCareAgents,
    addTicketMessage,
    updateTicketStatus,
    superAdmin,
    superAdminRegisteredMobile,
  } = useRent();

  const [selectedTicketId, setSelectedTicketId] = useState<string>(
    supportTickets[0]?.id || ''
  );
  const [adminReply, setAdminReply] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'escalated' | 'open' | 'resolved'>('all');

  const selectedTicket = supportTickets.find((t) => t.id === selectedTicketId) || supportTickets[0];

  const filteredTickets = supportTickets.filter((t) => {
    if (statusFilter === 'escalated') return t.status === 'escalated_to_admin';
    if (statusFilter === 'open') return t.status === 'open' || t.status === 'in_progress';
    if (statusFilter === 'resolved') return t.status === 'resolved' || t.status === 'closed';
    return true;
  });

  const handleSendAdminReply = () => {
    if (!adminReply.trim() || !selectedTicket) return;
    addTicketMessage(selectedTicket.id, adminReply.trim(), `${superAdmin.name} (Root Super Admin)`, 'super_admin');
    setAdminReply('');
  };

  const handleResolveTicket = () => {
    if (!selectedTicket) return;
    updateTicketStatus(selectedTicket.id, 'resolved', 'Resolved by Root Super Admin override.');
  };

  return (
    <div className="space-y-6">
      
      {/* Header Banner */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="p-1.5 rounded-lg bg-red-100 text-red-700">
              <BadgeAlert className="w-5 h-5" />
            </span>
            <h2 className="text-xl font-bold text-slate-900">
              Customer Care Support & Escalation Queue
            </h2>
          </div>
          <p className="text-xs text-slate-500">
            High-priority disputes and escalations forwarded by customer care agents to the root Super Admin mobile line (+91 {superAdminRegisteredMobile}).
          </p>
        </div>

        {/* Filter Badges */}
        <div className="flex items-center gap-1.5 bg-slate-100 p-1 rounded-xl">
          {[
            { id: 'all', label: 'All Tickets' },
            { id: 'escalated', label: 'Escalated Only' },
            { id: 'open', label: 'Open' },
            { id: 'resolved', label: 'Resolved' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setStatusFilter(tab.id as any)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                statusFilter === tab.id
                  ? 'bg-slate-900 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Ticket List */}
        <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
          <div className="p-4 border-b border-slate-100 font-bold text-xs text-slate-900 flex items-center justify-between">
            <span>Support Queue ({filteredTickets.length})</span>
            <span className="text-[10px] text-red-600 font-mono">
              {supportTickets.filter((t) => t.status === 'escalated_to_admin').length} Escalated
            </span>
          </div>

          <div className="divide-y divide-slate-100 max-h-[550px] overflow-y-auto">
            {filteredTickets.map((t) => (
              <div
                key={t.id}
                onClick={() => setSelectedTicketId(t.id)}
                className={`p-4 cursor-pointer transition-colors ${
                  selectedTicket?.id === t.id
                    ? 'bg-indigo-50/70 border-l-4 border-indigo-600'
                    : 'hover:bg-slate-50'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[11px] font-mono font-bold text-indigo-700">
                    {t.ticketNumber}
                  </span>
                  <span
                    className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase ${
                      t.status === 'escalated_to_admin'
                        ? 'bg-red-100 text-red-800 animate-pulse'
                        : t.status === 'resolved'
                        ? 'bg-emerald-100 text-emerald-800'
                        : 'bg-amber-100 text-amber-800'
                    }`}
                  >
                    {t.status.replace('_', ' ')}
                  </span>
                </div>

                <h4 className="text-xs font-bold text-slate-900 line-clamp-1 mb-1">
                  {t.subject}
                </h4>

                <div className="flex items-center justify-between text-[11px] text-slate-500">
                  <span>{t.createdByName} ({t.createdByRole})</span>
                  <span className="text-[10px] text-slate-400">{t.updatedAt}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Selected Ticket Thread */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
          {selectedTicket ? (
            <div>
              {/* Header */}
              <div className="p-5 border-b border-slate-200 bg-slate-50/60">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-mono font-bold text-indigo-700 bg-indigo-100 px-2 py-0.5 rounded">
                    {selectedTicket.ticketNumber}
                  </span>
                  <button
                    onClick={handleResolveTicket}
                    className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center gap-1 shadow-xs"
                  >
                    <Check className="w-3.5 h-3.5" />
                    <span>Super Admin Resolve</span>
                  </button>
                </div>
                <h3 className="text-sm font-bold text-slate-900">{selectedTicket.subject}</h3>
                <p className="text-xs text-slate-500 mt-1">
                  Raised by {selectedTicket.createdByName} · Category: {selectedTicket.category} · Priority: {selectedTicket.priority.toUpperCase()}
                </p>
              </div>

              {/* Message Thread */}
              <div className="p-5 space-y-3 max-h-[350px] overflow-y-auto bg-slate-50/20">
                {selectedTicket.messages.map((m) => (
                  <div
                    key={m.id}
                    className={`p-3 rounded-xl text-xs ${
                      m.senderRole === 'super_admin'
                        ? 'bg-slate-900 text-white ml-6'
                        : m.senderRole === 'customer_care'
                        ? 'bg-purple-100 text-purple-950 ml-6'
                        : 'bg-white border border-slate-200 mr-6 shadow-xs'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1 opacity-80 text-[10px]">
                      <span className="font-bold">{m.senderName}</span>
                      <span>{m.timestamp}</span>
                    </div>
                    <p className="leading-relaxed">{m.text}</p>
                  </div>
                ))}
              </div>

              {/* Input */}
              <div className="p-4 border-t border-slate-200 flex items-center gap-2">
                <input
                  type="text"
                  placeholder="Post executive reply as Super Admin..."
                  value={adminReply}
                  onChange={(e) => setAdminReply(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      handleSendAdminReply();
                    }
                  }}
                  className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 focus:outline-hidden focus:border-indigo-600"
                />
                <button
                  onClick={handleSendAdminReply}
                  disabled={!adminReply.trim()}
                  className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 disabled:opacity-50 text-white text-xs font-bold flex items-center gap-1.5"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Send</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="p-12 text-center text-slate-400">
              <p className="text-xs">No ticket selected.</p>
            </div>
          )}
        </div>

      </div>

    </div>
  );
};
