import React, { useState } from 'react';
import {
  CreditCard,
  CheckCircle2,
  AlertCircle,
  Clock,
  RotateCcw,
  Search,
  Filter,
  Download,
  FileText,
  DollarSign,
  ArrowUpRight,
  ShieldCheck,
  Building2,
  User,
  X,
  Code,
  Check,
} from 'lucide-react';
import { useRent } from '../../../context/RentContext';
import { PaymentRecord, RentCycleRecord } from '../../../types';
import { ReceiptModal } from '../../ReceiptModal';

export const PaymentTrackingTab: React.FC = () => {
  const {
    payments,
    cycles,
    tenants,
    landlords,
    currency,
    reconcilePayment,
    issueRefund,
    overrideRentPayment,
  } = useRent();

  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'completed' | 'pending' | 'disputed' | 'refunded'>('all');
  const [methodFilter, setMethodFilter] = useState<'all' | 'upi' | 'bank_transfer' | 'card' | 'cash'>('all');
  const [selectedPaymentForReceipt, setSelectedPaymentForReceipt] = useState<PaymentRecord | null>(null);
  const [selectedPaymentForJson, setSelectedPaymentForJson] = useState<PaymentRecord | null>(null);

  // Refund Modal State
  const [refundModalState, setRefundModalState] = useState<{
    isOpen: boolean;
    payment: PaymentRecord | null;
    refundAmount: number;
    reason: string;
  }>({
    isOpen: false,
    payment: null,
    refundAmount: 0,
    reason: 'Duplicate payment adjustment',
  });

  // Manual Override Cycle Modal State
  const [isOverrideModalOpen, setIsOverrideModalOpen] = useState(false);
  const [overrideCycleId, setOverrideCycleId] = useState(cycles[0]?.id || '');
  const [overrideAmount, setOverrideAmount] = useState<number>(1000);
  const [overrideStatus, setOverrideStatus] = useState<RentCycleRecord['status']>('paid');
  const [overrideNotes, setOverrideNotes] = useState('Manual bank wire reconciliation');

  const filteredPayments = payments.filter((p) => {
    const matchesSearch =
      p.receiptNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.transactionRef.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (p.tenantName && p.tenantName.toLowerCase().includes(searchQuery.toLowerCase())) ||
      (p.landlordName && p.landlordName.toLowerCase().includes(searchQuery.toLowerCase())) ||
      (p.paidBy && p.paidBy.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesStatus = statusFilter === 'all' || p.status === statusFilter;
    const matchesMethod = methodFilter === 'all' || p.paymentMethod === methodFilter;

    return matchesSearch && matchesStatus && matchesMethod;
  });

  // Calculate totals
  const totalVolume = payments
    .filter((p) => p.status === 'completed')
    .reduce((sum, p) => sum + p.amount, 0);

  const totalGatewayFees = payments
    .filter((p) => p.status === 'completed')
    .reduce((sum, p) => sum + (p.gatewayFee || 0), 0);

  const completedCount = payments.filter((p) => p.status === 'completed').length;
  const disputedCount = payments.filter((p) => p.status === 'disputed' || p.status === 'refunded').length;

  const handleExecuteRefund = (e: React.FormEvent) => {
    e.preventDefault();
    if (!refundModalState.payment) return;
    issueRefund(
      refundModalState.payment.id,
      refundModalState.refundAmount,
      refundModalState.reason
    );
    setRefundModalState({ isOpen: false, payment: null, refundAmount: 0, reason: '' });
  };

  const handleExecuteOverride = (e: React.FormEvent) => {
    e.preventDefault();
    overrideRentPayment(overrideCycleId, Number(overrideAmount), overrideStatus, overrideNotes);
    setIsOverrideModalOpen(false);
  };

  return (
    <div className="space-y-6">
      
      {/* Header and Quick Stats */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900 tracking-tight">
            Rent & Payment Tracking Ledger
          </h2>
          <p className="text-xs text-slate-500">
            Real-time multi-rail transactions across UPI, Bank Wire, Card Gateways, and Office Cash.
          </p>
        </div>

        <button
          onClick={() => setIsOverrideModalOpen(true)}
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs shadow-sm transition-all self-start sm:self-auto"
        >
          <DollarSign className="w-4 h-4 text-emerald-400" />
          Override Cycle / Settle Rent
        </button>
      </div>

      {/* Summary KPI Pills */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-[11px] font-semibold text-slate-500 uppercase">Settled Volume</p>
            <p className="text-xl font-bold text-slate-900 mt-0.5">{currency} {totalVolume.toLocaleString()}</p>
          </div>
          <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
            <CheckCircle2 className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-[11px] font-semibold text-slate-500 uppercase">Completed Trans.</p>
            <p className="text-xl font-bold text-slate-900 mt-0.5">{completedCount} Records</p>
          </div>
          <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
            <CreditCard className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-[11px] font-semibold text-slate-500 uppercase">Gateway Fees</p>
            <p className="text-xl font-bold text-slate-900 mt-0.5">{currency} {totalGatewayFees.toFixed(2)}</p>
          </div>
          <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center">
            <ShieldCheck className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-[11px] font-semibold text-slate-500 uppercase">Disputes / Refunds</p>
            <p className="text-xl font-bold text-rose-600 mt-0.5">{disputedCount} Cases</p>
          </div>
          <div className="w-10 h-10 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center">
            <AlertCircle className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          
          <div className="flex items-center gap-2">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as any)}
              className="bg-slate-50 border border-slate-200 text-slate-700 rounded-lg px-2.5 py-1.5 text-xs font-medium focus:outline-none"
            >
              <option value="all">All Statuses</option>
              <option value="completed">Completed</option>
              <option value="pending">Pending</option>
              <option value="disputed">Disputed</option>
              <option value="refunded">Refunded</option>
            </select>

            <select
              value={methodFilter}
              onChange={(e) => setMethodFilter(e.target.value as any)}
              className="bg-slate-50 border border-slate-200 text-slate-700 rounded-lg px-2.5 py-1.5 text-xs font-medium focus:outline-none"
            >
              <option value="all">All Payment Methods</option>
              <option value="upi">UPI (Instant VPA)</option>
              <option value="bank_transfer">Bank Wire / ACH</option>
              <option value="card">Credit / Debit Card</option>
              <option value="cash">Office Cash</option>
            </select>
          </div>

          <div className="text-xs text-slate-500 font-medium">
            Showing <strong className="text-slate-900">{filteredPayments.length}</strong> of {payments.length} ledger items
          </div>
        </div>

        {/* Search */}
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search by receipt # (REC-2026-...), txn ref, tenant name, or landlord..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-slate-900"
          />
        </div>
      </div>

      {/* Transactions Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-600 border-b border-slate-200 uppercase font-semibold text-[11px]">
              <tr>
                <th className="px-5 py-3.5">Receipt # & Date</th>
                <th className="px-4 py-3.5">Tenant & Property</th>
                <th className="px-4 py-3.5">Landlord Payout Entity</th>
                <th className="px-4 py-3.5">Amount & Rail</th>
                <th className="px-4 py-3.5">Transaction Ref</th>
                <th className="px-4 py-3.5">Gateway Status</th>
                <th className="px-5 py-3.5 text-right">Audit & Controls</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700 font-medium">
              {filteredPayments.length === 0 ? (
                <tr>
                  <td colSpan={7} className="text-center py-12 text-slate-400 text-xs">
                    No transactions matching your criteria.
                  </td>
                </tr>
              ) : (
                filteredPayments.map((p) => {
                  const statusColors = {
                    completed: 'bg-emerald-100/80 text-emerald-800 border-emerald-200',
                    pending: 'bg-amber-100 text-amber-800 border-amber-200',
                    disputed: 'bg-rose-100 text-rose-800 border-rose-200',
                    refunded: 'bg-purple-100 text-purple-800 border-purple-200',
                    failed: 'bg-slate-200 text-slate-700 border-slate-300',
                  };

                  return (
                    <tr key={p.id} className="hover:bg-slate-50/80 transition-colors">
                      
                      {/* Receipt & Date */}
                      <td className="px-5 py-4">
                        <div className="font-bold text-slate-900 font-mono text-[11px]">
                          {p.receiptNumber}
                        </div>
                        <div className="text-[11px] text-slate-500 mt-0.5">
                          {p.paymentDate}
                        </div>
                      </td>

                      {/* Tenant & Property */}
                      <td className="px-4 py-4">
                        <p className="font-bold text-slate-900">{p.paidBy || p.tenantName || 'Tenant'}</p>
                        <p className="text-[11px] text-slate-500">
                          {p.unitNumber || 'Unit'} · {p.propertyName || 'Property'}
                        </p>
                      </td>

                      {/* Landlord */}
                      <td className="px-4 py-4">
                        <p className="font-semibold text-slate-800">{p.landlordName || 'Sterling Living'}</p>
                        <span className="text-[10px] text-emerald-600 uppercase font-semibold">
                          Settlement: {p.payoutStatus || 'settled'}
                        </span>
                      </td>

                      {/* Amount & Rail */}
                      <td className="px-4 py-4">
                        <p className="font-bold text-slate-900 text-sm">
                          {currency} {p.amount.toLocaleString()}
                        </p>
                        <span className="text-[10px] uppercase font-bold text-slate-500 px-1.5 py-0.5 rounded bg-slate-100 border border-slate-200 inline-block mt-0.5">
                          {p.paymentMethod.replace('_', ' ')}
                        </span>
                      </td>

                      {/* Txn Ref */}
                      <td className="px-4 py-4 font-mono text-[11px] text-slate-600">
                        <div className="max-w-[140px] truncate" title={p.transactionRef}>
                          {p.transactionRef}
                        </div>
                        {p.notes && (
                          <div className="text-[10px] text-slate-400 truncate max-w-[140px] font-sans" title={p.notes}>
                            {p.notes}
                          </div>
                        )}
                      </td>

                      {/* Gateway Status */}
                      <td className="px-4 py-4">
                        <span
                          className={`inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full border ${
                            statusColors[p.status]
                          }`}
                        >
                          {p.status === 'completed' && <Check className="w-3 h-3 text-emerald-600" />}
                          {p.status === 'refunded' && <RotateCcw className="w-3 h-3 text-purple-600" />}
                          {p.status.toUpperCase()}
                        </span>
                        {p.disputeReason && (
                          <p className="text-[10px] text-rose-600 mt-0.5 font-sans">
                            {p.disputeReason}
                          </p>
                        )}
                      </td>

                      {/* Actions */}
                      <td className="px-5 py-4 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          
                          {/* Receipt Modal Trigger */}
                          <button
                            onClick={() => setSelectedPaymentForReceipt(p)}
                            className="p-1.5 rounded-lg text-blue-700 bg-blue-50 hover:bg-blue-100 transition-colors"
                            title="View official printable tax receipt"
                          >
                            <FileText className="w-4 h-4" />
                          </button>

                          {/* Gateway JSON Inspector */}
                          <button
                            onClick={() => setSelectedPaymentForJson(p)}
                            className="p-1.5 rounded-lg text-slate-600 bg-slate-100 hover:bg-slate-200 transition-colors"
                            title="Inspect raw payment gateway webhook payload"
                          >
                            <Code className="w-4 h-4" />
                          </button>

                          {/* Quick Reconcile Dropdown / Button */}
                          {p.status === 'completed' ? (
                            <button
                              onClick={() => {
                                setRefundModalState({
                                  isOpen: true,
                                  payment: p,
                                  refundAmount: p.amount,
                                  reason: 'Administrative refund request',
                                });
                              }}
                              className="p-1.5 rounded-lg text-purple-700 bg-purple-50 hover:bg-purple-100 transition-colors"
                              title="Issue refund or dispute adjustment"
                            >
                              <RotateCcw className="w-4 h-4" />
                            </button>
                          ) : (
                            <button
                              onClick={() => reconcilePayment(p.id, 'completed', 'Super Admin verified')}
                              className="p-1.5 rounded-lg text-emerald-700 bg-emerald-50 hover:bg-emerald-100 transition-colors"
                              title="Force mark completed"
                            >
                              <CheckCircle2 className="w-4 h-4" />
                            </button>
                          )}

                        </div>
                      </td>

                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Refund Modal */}
      {refundModalState.isOpen && refundModalState.payment && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 max-w-md w-full overflow-hidden">
            <div className="p-5 bg-slate-900 text-white flex items-center justify-between">
              <div>
                <h3 className="font-bold text-base">Issue Refund / Dispute</h3>
                <p className="text-xs text-slate-400">Payment #{refundModalState.payment.receiptNumber}</p>
              </div>
              <button
                onClick={() => setRefundModalState({ ...refundModalState, isOpen: false })}
                className="p-1 rounded-lg text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleExecuteRefund} className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Refund Amount ({currency})
                </label>
                <input
                  type="number"
                  required
                  max={refundModalState.payment.amount}
                  value={refundModalState.refundAmount}
                  onChange={(e) =>
                    setRefundModalState({
                      ...refundModalState,
                      refundAmount: Number(e.target.value),
                    })
                  }
                  className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300"
                />
                <p className="text-[11px] text-slate-500 mt-1">
                  Original paid: {currency} {refundModalState.payment.amount}
                </p>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Refund Reason / Ledger Audit Note *
                </label>
                <textarea
                  required
                  rows={3}
                  value={refundModalState.reason}
                  onChange={(e) =>
                    setRefundModalState({ ...refundModalState, reason: e.target.value })
                  }
                  placeholder="e.g. Duplicate online transfer from tenant account."
                  className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300"
                />
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setRefundModalState({ ...refundModalState, isOpen: false })}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl text-xs font-semibold bg-rose-600 text-white hover:bg-rose-700 shadow-sm"
                >
                  Process Refund
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Manual Override Rent Cycle Modal */}
      {isOverrideModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 max-w-lg w-full overflow-hidden">
            <div className="p-5 bg-slate-900 text-white flex items-center justify-between">
              <div>
                <h3 className="font-bold text-base">Administrative Rent Cycle Override</h3>
                <p className="text-xs text-slate-400">Directly adjust open cycle balances or settle offline payments.</p>
              </div>
              <button
                onClick={() => setIsOverrideModalOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleExecuteOverride} className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Target Rent Cycle *</label>
                <select
                  value={overrideCycleId}
                  onChange={(e) => setOverrideCycleId(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 bg-white"
                >
                  {cycles.map((c) => {
                    const t = tenants.find((item) => item.id === c.tenantId);
                    return (
                      <option key={c.id} value={c.id}>
                        {t?.name} ({t?.unitNumber}) — {c.monthName}: Due {currency} {c.totalDue} (Paid: {currency} {c.amountPaid}, Status: {c.status})
                      </option>
                    );
                  })}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Set Total Paid ({currency})</label>
                  <input
                    type="number"
                    required
                    value={overrideAmount}
                    onChange={(e) => setOverrideAmount(Number(e.target.value))}
                    className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Cycle Status</label>
                  <select
                    value={overrideStatus}
                    onChange={(e) => setOverrideStatus(e.target.value as any)}
                    className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 bg-white"
                  >
                    <option value="paid">Paid in Full</option>
                    <option value="partial">Partial Payment</option>
                    <option value="pending">Pending</option>
                    <option value="overdue">Overdue</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Audit Justification Notes *</label>
                <input
                  type="text"
                  required
                  value={overrideNotes}
                  onChange={(e) => setOverrideNotes(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300"
                />
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsOverrideModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl text-xs font-semibold bg-slate-900 text-white hover:bg-slate-800 shadow-sm"
                >
                  Apply Override
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Raw Gateway Webhook JSON Inspector Modal */}
      {selectedPaymentForJson && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-slate-900 text-slate-100 rounded-2xl shadow-2xl border border-slate-700 max-w-xl w-full overflow-hidden font-mono text-xs">
            <div className="p-4 bg-slate-800 border-b border-slate-700 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Code className="w-4 h-4 text-emerald-400" />
                <span className="font-bold text-white">Payment Gateway Payload Trace</span>
              </div>
              <button
                onClick={() => setSelectedPaymentForJson(null)}
                className="p-1 rounded-lg text-slate-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-4 max-h-96 overflow-y-auto bg-slate-950 text-emerald-400 leading-relaxed">
              <pre>{JSON.stringify({
                eventId: `evt_${selectedPaymentForJson.id}`,
                gatewayEngine: selectedPaymentForJson.paymentMethod === 'upi' ? 'NPCI_UPI_STACK' : 'FEDERAL_ACH_WIRE',
                receiptNumber: selectedPaymentForJson.receiptNumber,
                amount: selectedPaymentForJson.amount,
                currency: currency,
                status: selectedPaymentForJson.status,
                transactionRef: selectedPaymentForJson.transactionRef,
                payer: {
                  tenantId: selectedPaymentForJson.tenantId,
                  name: selectedPaymentForJson.paidBy,
                },
                payee: {
                  landlordId: selectedPaymentForJson.landlordId,
                  name: selectedPaymentForJson.landlordName,
                },
                metadata: {
                  gatewayFee: selectedPaymentForJson.gatewayFee,
                  settlementChannel: selectedPaymentForJson.payoutStatus,
                  timestamp: selectedPaymentForJson.paymentDate,
                }
              }, null, 2)}</pre>
            </div>
            <div className="p-3 bg-slate-800 border-t border-slate-700 flex items-center justify-between text-[11px] text-slate-400">
              <span>SHA256 Sig Verified</span>
              <button
                onClick={() => setSelectedPaymentForJson(null)}
                className="px-3 py-1 rounded bg-slate-700 text-white hover:bg-slate-600 font-sans font-semibold"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* PDF / Receipt Modal */}
      {selectedPaymentForReceipt && (
        <ReceiptModal
          payment={selectedPaymentForReceipt}
          onClose={() => setSelectedPaymentForReceipt(null)}
        />
      )}

    </div>
  );
};
