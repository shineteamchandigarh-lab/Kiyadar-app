import React, { useState } from 'react';
import {
  Headphones,
  LifeBuoy,
  MessageSquare,
  AlertCircle,
  CheckCircle2,
  Clock,
  Send,
  User,
  Building2,
  Shield,
  Search,
  Filter,
  ArrowUpRight,
  Phone,
  Mail,
  FileText,
  BadgeAlert,
  HelpCircle,
  Tag,
  Share2,
  Check,
} from 'lucide-react';
import { useRent } from '../../context/RentContext';
import { SupportTicket } from '../../types';

export const CustomerCareDashboard: React.FC = () => {
  const {
    supportTickets,
    customerCareAgents,
    addTicketMessage,
    updateTicketStatus,
    escalateTicketToSuperAdmin,
    createSupportTicket,
    tenants,
    landlords,
    superAdminRegisteredMobile,
  } = useRent();

  const [selectedTicketId, setSelectedTicketId] = useState<string>(
    supportTickets[0]?.id || ''
  );
  const [replyText, setReplyText] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeAgentId, setActiveAgentId] = useState(customerCareAgents[0]?.id || 'cc_1');
  const [showNewTicketModal, setShowNewTicketModal] = useState(false);
  const [escalateModalOpen, setEscalateModalOpen] = useState(false);
  const [escalateReason, setEscalateReason] = useState('');

  // New ticket form
  const [newSubject, setNewSubject] = useState('');
  const [newCategory, setNewCategory] = useState<SupportTicket['category']>('rent_dispute');
  const [newPriority, setNewPriority] = useState<SupportTicket['priority']>('high');
  const [newUserName, setNewUserName] = useState(tenants[0]?.name || 'Sarah Jenkins');
  const [newUserRole, setNewUserRole] = useState<'tenant' | 'landlord'>('tenant');
  const [newDescription, setNewDescription] = useState('');

  const currentAgent = customerCareAgents.find((a) => a.id === activeAgentId) || customerCareAgents[0];
  const selectedTicket = supportTickets.find((t) => t.id === selectedTicketId) || supportTickets[0];

  const filteredTickets = supportTickets.filter((t) => {
    const matchesStatus = statusFilter === 'all' || t.status === statusFilter;
    const matchesSearch =
      t.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.createdByName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.ticketNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  const handleSendMessage = () => {
    if (!replyText.trim() || !selectedTicket) return;
    addTicketMessage(selectedTicket.id, replyText.trim(), currentAgent.name, 'customer_care');
    setReplyText('');
  };

  const handleCreateTicket = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSubject.trim() || !newDescription.trim()) return;

    const createdId = createSupportTicket(
      {
        subject: newSubject,
        category: newCategory,
        priority: newPriority,
        status: 'open',
        createdByRole: newUserRole,
        createdByName: newUserName,
        assignedToAgentId: currentAgent.id,
        assignedToAgentName: currentAgent.name,
      },
      newDescription
    );

    setShowNewTicketModal(false);
    setSelectedTicketId(createdId);
    setNewSubject('');
    setNewDescription('');
  };

  const handleEscalate = () => {
    if (!escalateReason.trim() || !selectedTicket) return;
    escalateTicketToSuperAdmin(selectedTicket.id, escalateReason);
    setEscalateModalOpen(false);
    setEscalateReason('');
  };

  const getPriorityBadge = (priority: SupportTicket['priority']) => {
    switch (priority) {
      case 'urgent':
        return 'bg-red-100 text-red-700 border-red-200';
      case 'high':
        return 'bg-amber-100 text-amber-700 border-amber-200';
      case 'medium':
        return 'bg-blue-100 text-blue-700 border-blue-200';
      default:
        return 'bg-slate-100 text-slate-700 border-slate-200';
    }
  };

  const getStatusBadge = (status: SupportTicket['status']) => {
    switch (status) {
      case 'open':
        return 'bg-amber-100 text-amber-800 border-amber-200';
      case 'in_progress':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'waiting_user':
        return 'bg-purple-100 text-purple-800 border-purple-200';
      case 'escalated_to_admin':
        return 'bg-red-100 text-red-800 border-red-200 animate-pulse';
      case 'resolved':
        return 'bg-emerald-100 text-emerald-800 border-emerald-200';
      case 'closed':
        return 'bg-slate-100 text-slate-700 border-slate-200';
      default:
        return 'bg-slate-100 text-slate-800 border-slate-200';
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Header Banner */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="p-1.5 rounded-lg bg-purple-100 text-purple-700">
              <Headphones className="w-5 h-5" />
            </span>
            <h1 className="text-xl font-bold text-slate-900">
              Customer Care & Helpdesk Center
            </h1>
            <span className="px-2.5 py-0.5 text-xs font-semibold bg-purple-100 text-purple-800 rounded-full border border-purple-200">
              Agent Portal
            </span>
          </div>
          <p className="text-xs text-slate-500">
            Omnichannel resolution desk for Tenant rent disputes, KYC verification, payment confirmation, and maintenance escalations.
          </p>
        </div>

        {/* Agent Switcher & New Ticket Action */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-xl px-3 py-1.5">
            <User className="w-4 h-4 text-slate-400" />
            <span className="text-xs text-slate-500">Logged in Agent:</span>
            <select
              value={activeAgentId}
              onChange={(e) => setActiveAgentId(e.target.value)}
              className="bg-transparent text-xs font-bold text-slate-900 focus:outline-hidden cursor-pointer"
            >
              {customerCareAgents.map((agent) => (
                <option key={agent.id} value={agent.id}>
                  {agent.name} ({agent.department})
                </option>
              ))}
            </select>
          </div>

          <button
            onClick={() => setShowNewTicketModal(true)}
            className="px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold shadow-xs transition-colors flex items-center gap-1.5"
          >
            <LifeBuoy className="w-4 h-4" />
            <span>Raise Ticket</span>
          </button>
        </div>
      </div>

      {/* Metric Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs">
          <p className="text-xs text-slate-500 font-medium">Total Support Tickets</p>
          <p className="text-2xl font-bold text-slate-900 mt-1">{supportTickets.length}</p>
          <p className="text-[11px] text-purple-600 mt-0.5 font-semibold">Across all channels</p>
        </div>
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs">
          <p className="text-xs text-slate-500 font-medium">Open & In Progress</p>
          <p className="text-2xl font-bold text-amber-600 mt-1">
            {supportTickets.filter((t) => t.status === 'open' || t.status === 'in_progress').length}
          </p>
          <p className="text-[11px] text-amber-700 mt-0.5">Requiring attention</p>
        </div>
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs">
          <p className="text-xs text-slate-500 font-medium">Escalated to Super Admin</p>
          <p className="text-2xl font-bold text-red-600 mt-1">
            {supportTickets.filter((t) => t.status === 'escalated_to_admin').length}
          </p>
          <p className="text-[11px] text-red-700 mt-0.5">High authority queue</p>
        </div>
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs">
          <p className="text-xs text-slate-500 font-medium">Resolved by Care Team</p>
          <p className="text-2xl font-bold text-emerald-600 mt-1">
            {supportTickets.filter((t) => t.status === 'resolved' || t.status === 'closed').length}
          </p>
          <p className="text-[11px] text-emerald-700 mt-0.5">99.2% satisfaction</p>
        </div>
      </div>

      {/* Main 2-Column Split: Ticket List (Left) + Active Conversation / Action View (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left Column: Tickets Queue */}
        <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
          
          {/* Filter Bar */}
          <div className="p-4 border-b border-slate-200 space-y-3">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="text"
                placeholder="Search ticket #, subject, tenant..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-hidden focus:border-purple-500"
              />
            </div>

            {/* Status Pills */}
            <div className="flex flex-wrap gap-1.5">
              {[
                { id: 'all', label: 'All' },
                { id: 'open', label: 'Open' },
                { id: 'in_progress', label: 'In Progress' },
                { id: 'escalated_to_admin', label: 'Escalated' },
                { id: 'resolved', label: 'Resolved' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setStatusFilter(tab.id)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-colors ${
                    statusFilter === tab.id
                      ? 'bg-purple-600 text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Tickets List */}
          <div className="divide-y divide-slate-100 max-h-[600px] overflow-y-auto">
            {filteredTickets.length === 0 ? (
              <div className="p-8 text-center text-slate-400">
                <LifeBuoy className="w-8 h-8 mx-auto mb-2 text-slate-300" />
                <p className="text-xs">No support tickets found matching filters.</p>
              </div>
            ) : (
              filteredTickets.map((t) => (
                <div
                  key={t.id}
                  onClick={() => setSelectedTicketId(t.id)}
                  className={`p-4 cursor-pointer transition-colors ${
                    selectedTicket?.id === t.id
                      ? 'bg-purple-50/70 border-l-4 border-purple-600'
                      : 'hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="text-[11px] font-mono font-bold text-purple-700">
                      {t.ticketNumber}
                    </span>
                    <div className="flex items-center gap-1.5">
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded border uppercase ${getPriorityBadge(t.priority)}`}>
                        {t.priority}
                      </span>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded border ${getStatusBadge(t.status)}`}>
                        {t.status.replace('_', ' ')}
                      </span>
                    </div>
                  </div>

                  <h4 className="text-xs font-bold text-slate-900 line-clamp-1 mb-1">
                    {t.subject}
                  </h4>

                  <div className="flex items-center justify-between text-[11px] text-slate-500">
                    <span className="flex items-center gap-1">
                      <User className="w-3 h-3 text-slate-400" />
                      <span>{t.createdByName} ({t.createdByRole})</span>
                    </span>
                    <span className="text-[10px] text-slate-400">{t.updatedAt}</span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Right Column: Active Ticket Thread & Control Box */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
          {selectedTicket ? (
            <div>
              {/* Ticket Detail Header */}
              <div className="p-5 border-b border-slate-200 bg-slate-50/60">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs font-mono font-extrabold text-purple-700 bg-purple-100 px-2 py-0.5 rounded">
                        {selectedTicket.ticketNumber}
                      </span>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded border ${getStatusBadge(selectedTicket.status)}`}>
                        {selectedTicket.status.toUpperCase().replace('_', ' ')}
                      </span>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded border ${getPriorityBadge(selectedTicket.priority)}`}>
                        {selectedTicket.priority.toUpperCase()} PRIORITY
                      </span>
                    </div>
                    <h3 className="text-base font-bold text-slate-900">
                      {selectedTicket.subject}
                    </h3>
                  </div>

                  {/* Quick Action Toggles */}
                  <div className="flex items-center gap-2">
                    {selectedTicket.status !== 'resolved' && (
                      <button
                        onClick={() => updateTicketStatus(selectedTicket.id, 'resolved', 'Resolved by Customer Care desk.')}
                        className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-colors flex items-center gap-1"
                      >
                        <Check className="w-3.5 h-3.5" />
                        <span>Resolve</span>
                      </button>
                    )}

                    {selectedTicket.status !== 'escalated_to_admin' && (
                      <button
                        onClick={() => setEscalateModalOpen(true)}
                        className="px-3 py-1.5 rounded-lg bg-red-50 hover:bg-red-100 text-red-700 border border-red-200 text-xs font-bold transition-colors flex items-center gap-1"
                      >
                        <BadgeAlert className="w-3.5 h-3.5 text-red-600" />
                        <span>Escalate to Super Admin</span>
                      </button>
                    )}
                  </div>
                </div>

                {/* Metadata row */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px] pt-3 border-t border-slate-200 text-slate-600">
                  <div>
                    <span className="text-slate-400 block text-[10px]">RAISED BY</span>
                    <span className="font-bold text-slate-800">{selectedTicket.createdByName}</span> ({selectedTicket.createdByRole})
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[10px]">CATEGORY</span>
                    <span className="font-bold text-slate-800 uppercase">{selectedTicket.category.replace('_', ' ')}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[10px]">ASSIGNED AGENT</span>
                    <span className="font-bold text-purple-700">{selectedTicket.assignedToAgentName}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[10px]">REGISTERED CARE MOBILE</span>
                    <span className="font-mono font-bold text-emerald-700">+91 {superAdminRegisteredMobile}</span>
                  </div>
                </div>
              </div>

              {/* Conversation Messages Thread */}
              <div className="p-5 space-y-4 max-h-[380px] overflow-y-auto bg-slate-50/30">
                {selectedTicket.messages.length === 0 ? (
                  <p className="text-xs text-slate-400 italic text-center py-6">
                    No replies yet on this ticket thread.
                  </p>
                ) : (
                  selectedTicket.messages.map((msg) => (
                    <div
                      key={msg.id}
                      className={`flex flex-col ${
                        msg.senderRole === 'customer_care' || msg.senderRole === 'super_admin'
                          ? 'items-end'
                          : 'items-start'
                      }`}
                    >
                      <div className="flex items-center gap-2 mb-1 text-[11px] text-slate-500">
                        <span className="font-bold text-slate-800">{msg.senderName}</span>
                        <span className="text-[10px] px-1.5 py-0.2 rounded bg-slate-200 uppercase font-semibold">
                          {msg.senderRole.replace('_', ' ')}
                        </span>
                        <span className="text-[10px] text-slate-400">{msg.timestamp}</span>
                      </div>
                      <div
                        className={`p-3.5 rounded-2xl max-w-lg text-xs leading-relaxed ${
                          msg.senderRole === 'customer_care'
                            ? 'bg-purple-600 text-white rounded-tr-xs'
                            : msg.senderRole === 'super_admin'
                            ? 'bg-slate-900 text-white rounded-tr-xs border border-indigo-500'
                            : 'bg-white text-slate-900 border border-slate-200 rounded-tl-xs shadow-xs'
                        }`}
                      >
                        {msg.text}
                      </div>
                    </div>
                  ))
                )}
              </div>

              {/* Reply Input Box */}
              <div className="p-4 border-t border-slate-200 bg-white">
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    placeholder={`Reply as ${currentAgent.name} (Customer Care Desk)...`}
                    value={replyText}
                    onChange={(e) => setReplyText(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && !e.shiftKey) {
                        e.preventDefault();
                        handleSendMessage();
                      }
                    }}
                    className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 focus:outline-hidden focus:border-purple-600"
                  />
                  <button
                    onClick={handleSendMessage}
                    disabled={!replyText.trim()}
                    className="px-4 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-700 disabled:opacity-50 text-white text-xs font-bold transition-colors flex items-center gap-1.5"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Send</span>
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="p-12 text-center text-slate-400">
              <LifeBuoy className="w-12 h-12 mx-auto mb-3 text-slate-300" />
              <h3 className="font-bold text-sm text-slate-700">Select a ticket</h3>
              <p className="text-xs mt-1">Choose a ticket from the left queue to view messages and respond.</p>
            </div>
          )}
        </div>

      </div>

      {/* Escalate to Super Admin Modal */}
      {escalateModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in">
          <div className="bg-white rounded-2xl shadow-xl border border-slate-200 max-w-md w-full p-6 space-y-4">
            <div className="flex items-center gap-2 text-red-600 font-bold text-base">
              <BadgeAlert className="w-5 h-5" />
              <h3>Escalate Ticket to Root Super Admin</h3>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              This ticket (#{selectedTicket?.ticketNumber}) will be flagged as an executive escalation. The Root Super Admin at <span className="font-mono font-bold text-slate-900">+91 {superAdminRegisteredMobile}</span> will receive a high-priority security alert in their audit console.
            </p>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Reason for Escalation
              </label>
              <textarea
                rows={3}
                value={escalateReason}
                onChange={(e) => setEscalateReason(e.target.value)}
                placeholder="e.g. Unresolved rent dispute exceeding threshold, requires manual gateway refund override by Super Admin."
                className="w-full p-3 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-hidden focus:border-red-500"
              />
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={() => setEscalateModalOpen(false)}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100"
              >
                Cancel
              </button>
              <button
                onClick={handleEscalate}
                disabled={!escalateReason.trim()}
                className="px-4 py-2 rounded-xl bg-red-600 hover:bg-red-700 disabled:opacity-50 text-white text-xs font-bold"
              >
                Confirm Escalation
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Raise New Ticket Modal */}
      {showNewTicketModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in">
          <div className="bg-white rounded-2xl shadow-xl border border-slate-200 max-w-lg w-full p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <LifeBuoy className="w-5 h-5 text-purple-600" />
                <h3 className="font-bold text-base text-slate-900">Create Support Ticket</h3>
              </div>
              <button
                onClick={() => setShowNewTicketModal(false)}
                className="text-slate-400 hover:text-slate-600"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleCreateTicket} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Subject / Issue Title
                </label>
                <input
                  type="text"
                  required
                  value={newSubject}
                  onChange={(e) => setNewSubject(e.target.value)}
                  placeholder="e.g. UPI payment debited but receipt pending"
                  className="w-full p-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-hidden focus:border-purple-600"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Category
                  </label>
                  <select
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value as any)}
                    className="w-full p-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-hidden"
                  >
                    <option value="rent_dispute">Rent Dispute</option>
                    <option value="payment_gateway">Payment Gateway</option>
                    <option value="maintenance">Maintenance</option>
                    <option value="kyc_verification">KYC Verification</option>
                    <option value="lease_agreement">Lease Agreement</option>
                    <option value="general">General Help</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Priority
                  </label>
                  <select
                    value={newPriority}
                    onChange={(e) => setNewPriority(e.target.value as any)}
                    className="w-full p-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-hidden"
                  >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                    <option value="urgent">Urgent</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Requester Role
                  </label>
                  <select
                    value={newUserRole}
                    onChange={(e) => setNewUserRole(e.target.value as any)}
                    className="w-full p-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-hidden"
                  >
                    <option value="tenant">Tenant</option>
                    <option value="landlord">Landlord</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Requester Name
                  </label>
                  <input
                    type="text"
                    required
                    value={newUserName}
                    onChange={(e) => setNewUserName(e.target.value)}
                    className="w-full p-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-hidden"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Detailed Description & Message
                </label>
                <textarea
                  rows={3}
                  required
                  value={newDescription}
                  onChange={(e) => setNewDescription(e.target.value)}
                  placeholder="Provide transaction IDs, unit numbers, or grievance details..."
                  className="w-full p-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-hidden"
                />
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setShowNewTicketModal(false)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold"
                >
                  Create & Assign Ticket
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
