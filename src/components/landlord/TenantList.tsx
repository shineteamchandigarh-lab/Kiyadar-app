import React, { useState } from 'react';
import {
  Users,
  UserPlus,
  Search,
  Building,
  Phone,
  Mail,
  Calendar,
  DollarSign,
  TrendingUp,
  CreditCard,
  Edit2,
  Trash2,
  Receipt,
  Download,
  Eye,
  ShieldCheck,
  Plus,
} from 'lucide-react';
import { useRent } from '../../context/RentContext';
import { TenantProfile, PaymentRecord } from '../../types';
import { formatCurrency, generateRentReceiptPDF } from '../../utils/pdfGenerator';
import { TenantModal } from './TenantModal';
import { RentIncreaseModal } from './RentIncreaseModal';
import { ReceiptModal } from '../ReceiptModal';

export const TenantList: React.FC = () => {
  const {
    tenants,
    deleteTenant,
    currency,
    payments,
    cycles,
    landlord,
  } = useRent();

  const [searchQuery, setSearchQuery] = useState('');
  const [isTenantModalOpen, setIsTenantModalOpen] = useState(false);
  const [tenantToEdit, setTenantToEdit] = useState<TenantProfile | null>(null);
  const [isIncreaseModalOpen, setIsIncreaseModalOpen] = useState(false);
  const [selectedTenantForHike, setSelectedTenantForHike] = useState<string | undefined>(undefined);
  const [selectedTenantForHistory, setSelectedTenantForHistory] = useState<TenantProfile | null>(null);
  const [selectedReceiptPayment, setSelectedReceiptPayment] = useState<PaymentRecord | null>(null);

  const filteredTenants = tenants.filter((t) => {
    const q = searchQuery.toLowerCase();
    return (
      t.name.toLowerCase().includes(q) ||
      t.unitNumber.toLowerCase().includes(q) ||
      t.propertyName.toLowerCase().includes(q) ||
      t.email.toLowerCase().includes(q)
    );
  });

  const handleDownloadReceipt = (payment: PaymentRecord, tenant: TenantProfile) => {
    const cycle = cycles.find((c) => c.id === payment.cycleId) || cycles[0];
    const doc = generateRentReceiptPDF(payment, cycle, tenant, landlord);
    doc.save(`Receipt_${payment.receiptNumber}_${tenant.name.replace(/\s+/g, '_')}.pdf`);
  };

  return (
    <div className="space-y-6">
      
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-lg bg-blue-50 text-blue-700 border border-blue-200">
              <Users className="w-4 h-4" />
            </span>
            <h2 className="text-lg font-bold text-slate-900">Tenant Profiles & Directory</h2>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Manage active leases, contact info, payment histories, and rent records across all units.
          </p>
        </div>

        <button
          onClick={() => {
            setTenantToEdit(null);
            setIsTenantModalOpen(true);
          }}
          className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs flex items-center gap-2 transition-colors shadow-sm self-start sm:self-auto"
        >
          <UserPlus className="w-4 h-4 text-emerald-400" />
          <span>Add New Tenant</span>
        </button>
      </div>

      {/* Search and Filters */}
      <div className="flex items-center gap-3 bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          <input
            type="text"
            placeholder="Search by tenant name, unit number, property, or email..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 text-xs rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-slate-900"
          />
        </div>
        <span className="text-xs font-semibold text-slate-500 whitespace-nowrap">
          {filteredTenants.length} {filteredTenants.length === 1 ? 'Tenant' : 'Tenants'}
        </span>
      </div>

      {/* Tenants Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredTenants.map((t) => {
          const tenantPayments = payments.filter((p) => p.tenantId === t.id);
          const latestPayment = tenantPayments[0];

          return (
            <div
              key={t.id}
              className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div>
                {/* Header */}
                <div className="flex items-start justify-between gap-2 pb-3 border-b border-slate-100">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-slate-100 text-slate-800 font-bold text-sm flex items-center justify-center border border-slate-200">
                      {t.name.charAt(0)}
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-900 text-sm">{t.name}</h3>
                      <p className="text-xs font-semibold text-blue-700">
                        {t.unitNumber} · {t.propertyName}
                      </p>
                    </div>
                  </div>

                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-emerald-50 text-emerald-700 border border-emerald-200">
                    {t.status}
                  </span>
                </div>

                {/* Info List */}
                <div className="py-3.5 space-y-2 text-xs text-slate-600">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-400">Monthly Rent:</span>
                    <span className="font-bold text-slate-900 text-sm">
                      {formatCurrency(t.rentAmount, currency)}
                    </span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-slate-400">Due Day:</span>
                    <span className="font-semibold text-slate-800">
                      {t.dueDay}th of month
                    </span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-slate-400">Deposit Held:</span>
                    <span className="font-medium text-slate-700">
                      {formatCurrency(t.depositAmount, currency)}
                    </span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-slate-400">Lease Term:</span>
                    <span className="font-mono text-[11px] text-slate-600">
                      {t.leaseStart.slice(5)} to {t.leaseEnd.slice(5)}
                    </span>
                  </div>

                  <div className="pt-2 border-t border-slate-100 text-[11px] space-y-1">
                    <p className="flex items-center gap-1.5 text-slate-600 truncate">
                      <Mail className="w-3 h-3 text-slate-400 shrink-0" />
                      <span>{t.email}</span>
                    </p>
                    <p className="flex items-center gap-1.5 text-slate-600">
                      <Phone className="w-3 h-3 text-slate-400 shrink-0" />
                      <span>{t.phone}</span>
                    </p>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-1">
                <button
                  onClick={() => setSelectedTenantForHistory(t)}
                  className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold text-blue-700 bg-blue-50 hover:bg-blue-100 transition-colors"
                  title="View Receipts & History"
                >
                  <Receipt className="w-3.5 h-3.5" />
                  <span>Receipts ({tenantPayments.length})</span>
                </button>

                <div className="flex items-center gap-1">
                  <button
                    onClick={() => {
                      setSelectedTenantForHike(t.id);
                      setIsIncreaseModalOpen(true);
                    }}
                    className="p-1.5 rounded-lg text-slate-500 hover:text-amber-700 hover:bg-amber-50 transition-colors"
                    title="Schedule Rent Increase"
                  >
                    <TrendingUp className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => {
                      setTenantToEdit(t);
                      setIsTenantModalOpen(true);
                    }}
                    className="p-1.5 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors"
                    title="Edit Profile"
                  >
                    <Edit2 className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => {
                      if (confirm(`Are you sure you want to remove ${t.name}?`)) {
                        deleteTenant(t.id);
                      }
                    }}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors"
                    title="Delete Tenant"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Tenant History Drawer / Modal */}
      {selectedTenantForHistory && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200 overflow-y-auto">
          <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 max-w-xl w-full my-6 overflow-hidden">
            <div className="p-5 bg-slate-900 text-white flex items-center justify-between">
              <div>
                <h3 className="font-bold text-sm">
                  {selectedTenantForHistory.name} · Payment History
                </h3>
                <p className="text-xs text-slate-300">
                  {selectedTenantForHistory.unitNumber} ({selectedTenantForHistory.propertyName})
                </p>
              </div>
              <button
                onClick={() => setSelectedTenantForHistory(null)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
              >
                ✕
              </button>
            </div>

            <div className="p-6 space-y-4 max-h-[70vh] overflow-y-auto">
              {payments.filter((p) => p.tenantId === selectedTenantForHistory.id).length === 0 ? (
                <div className="py-8 text-center text-xs text-slate-400">
                  No payment records found for this tenant.
                </div>
              ) : (
                <div className="space-y-2">
                  {payments
                    .filter((p) => p.tenantId === selectedTenantForHistory.id)
                    .map((p) => (
                      <div
                        key={p.id}
                        className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between text-xs"
                      >
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-mono font-bold text-slate-900">{p.receiptNumber}</span>
                            <span className="px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-800 text-[10px] font-bold">
                              {p.paymentMethod.toUpperCase().replace('_', ' ')}
                            </span>
                          </div>
                          <p className="text-[11px] text-slate-500 mt-0.5">
                            Date: {p.paymentDate} · Ref: {p.transactionRef}
                          </p>
                        </div>

                        <div className="flex items-center gap-3">
                          <span className="font-bold text-emerald-700 text-sm">
                            {formatCurrency(p.amount, currency)}
                          </span>
                          <button
                            onClick={() => setSelectedReceiptPayment(p)}
                            className="p-1.5 rounded-lg text-slate-600 hover:bg-white hover:shadow-xs"
                            title="Preview"
                          >
                            <Eye className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => handleDownloadReceipt(p, selectedTenantForHistory)}
                            className="p-1.5 rounded-lg bg-slate-900 text-white hover:bg-slate-800 text-[11px] font-semibold flex items-center gap-1"
                            title="Download PDF"
                          >
                            <Download className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Modals */}
      {isTenantModalOpen && (
        <TenantModal
          isOpen={isTenantModalOpen}
          onClose={() => {
            setIsTenantModalOpen(false);
            setTenantToEdit(null);
          }}
          tenantToEdit={tenantToEdit}
        />
      )}

      {isIncreaseModalOpen && (
        <RentIncreaseModal
          isOpen={isIncreaseModalOpen}
          onClose={() => {
            setIsIncreaseModalOpen(false);
            setSelectedTenantForHike(undefined);
          }}
          defaultTenantId={selectedTenantForHike}
        />
      )}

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
