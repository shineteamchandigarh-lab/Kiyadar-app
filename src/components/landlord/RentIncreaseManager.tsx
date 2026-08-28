import React, { useState } from 'react';
import {
  TrendingUp,
  Calendar,
  AlertCircle,
  CheckCircle2,
  Clock,
  Plus,
  Send,
  Sparkles,
  Info,
  ArrowRight,
  ShieldCheck,
  XCircle,
} from 'lucide-react';
import { useRent } from '../../context/RentContext';
import { RentIncreaseSchedule } from '../../types';
import { formatCurrency } from '../../utils/pdfGenerator';
import { RentIncreaseModal } from './RentIncreaseModal';

export const RentIncreaseManager: React.FC = () => {
  const {
    rentIncreases,
    tenants,
    currency,
    sendRentIncreaseNotice,
    applyRentIncrease,
    cancelRentIncrease,
  } = useRent();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedTenantForModal, setSelectedTenantForModal] = useState<string | undefined>(undefined);

  return (
    <div className="space-y-6">
      
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-lg bg-amber-50 text-amber-700 border border-amber-200">
              <TrendingUp className="w-4 h-4" />
            </span>
            <h2 className="text-lg font-bold text-slate-900">Rent Increase Scheduling & 30-Day Notice Tracker</h2>
          </div>
          <p className="text-xs text-slate-500 mt-1 max-w-2xl">
            Schedule future rent adjustments with automated 30-day advance notice calculations, tenant reminders, and automatic base rent updates on the effective date.
          </p>
        </div>

        <button
          onClick={() => {
            setSelectedTenantForModal(undefined);
            setIsModalOpen(true);
          }}
          className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs flex items-center gap-2 transition-colors shadow-sm self-start sm:self-auto"
        >
          <Plus className="w-4 h-4 text-emerald-400" />
          <span>Schedule New Increase</span>
        </button>
      </div>

      {/* 30-Day Advance Notice Policy Guidance */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-2xl p-5 text-xs text-blue-900 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="w-9 h-9 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center shrink-0 mt-0.5">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div className="space-y-1">
            <p className="font-bold text-sm text-blue-950">
              Automated 30-Day Legal Notice Automation
            </p>
            <p className="text-blue-800 leading-relaxed max-w-2xl text-[11px]">
              Tenants receive an official in-app notice, email & SMS alert exactly 30 days before their scheduled effective date. On the effective date, the rent is automatically updated across all open billing cycles.
            </p>
          </div>
        </div>
      </div>

      {/* Schedules List */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-5 border-b border-slate-100 flex items-center justify-between">
          <h3 className="font-bold text-slate-900 text-sm">
            Active & Scheduled Increases ({rentIncreases.length})
          </h3>
        </div>

        {rentIncreases.length === 0 ? (
          <div className="py-12 text-center text-xs text-slate-400 space-y-3">
            <TrendingUp className="w-8 h-8 text-slate-300 mx-auto" />
            <p>No rent increases scheduled yet.</p>
            <button
              onClick={() => setIsModalOpen(true)}
              className="px-4 py-2 rounded-xl bg-slate-100 text-slate-700 hover:bg-slate-200 font-semibold text-xs"
            >
              Schedule an increase for a tenant
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead>
                <tr className="border-b border-slate-200 text-slate-500 font-semibold bg-slate-50">
                  <th className="py-3 px-4">Tenant & Unit</th>
                  <th className="py-3 px-4">Current Rent</th>
                  <th className="py-3 px-4">New Rent (+Hike)</th>
                  <th className="py-3 px-4">Effective Date</th>
                  <th className="py-3 px-4">30-Day Notice Status</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {rentIncreases.map((schedule) => {
                  const tenant = tenants.find((t) => t.id === schedule.tenantId);
                  const diff = schedule.newRent - schedule.currentRent;

                  return (
                    <tr key={schedule.id} className="hover:bg-slate-50/60 transition-colors">
                      <td className="py-3.5 px-4">
                        <p className="font-bold text-slate-900">{tenant?.name || 'Unknown'}</p>
                        <p className="text-[11px] text-slate-500">
                          {tenant?.unitNumber} · {tenant?.propertyName}
                        </p>
                      </td>

                      <td className="py-3.5 px-4 font-semibold text-slate-700">
                        {formatCurrency(schedule.currentRent, currency)}
                      </td>

                      <td className="py-3.5 px-4">
                        <div className="font-bold text-slate-900">
                          {formatCurrency(schedule.newRent, currency)}
                        </div>
                        <span className="text-[10px] font-semibold text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-200">
                          +{formatCurrency(diff, currency)}
                        </span>
                      </td>

                      <td className="py-3.5 px-4">
                        <div className="flex items-center gap-1.5 font-semibold text-slate-900">
                          <Calendar className="w-3.5 h-3.5 text-blue-600" />
                          <span>{schedule.effectiveDate}</span>
                        </div>
                        <p className="text-[10px] text-slate-400">
                          Notice Due: {schedule.noticeDueDate}
                        </p>
                      </td>

                      <td className="py-3.5 px-4">
                        {schedule.status === 'applied' && (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                            <CheckCircle2 className="w-3 h-3" /> Active & Applied
                          </span>
                        )}
                        {schedule.status === 'notice_sent' && (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-blue-50 text-blue-700 border border-blue-200">
                            <Send className="w-3 h-3" /> 30-Day Notice Dispatched
                          </span>
                        )}
                        {schedule.status === 'scheduled' && (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-amber-50 text-amber-700 border border-amber-200">
                            <Clock className="w-3 h-3" /> Notice Pending
                          </span>
                        )}
                        {schedule.status === 'cancelled' && (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-slate-100 text-slate-500">
                            <XCircle className="w-3 h-3" /> Cancelled
                          </span>
                        )}
                      </td>

                      <td className="py-3.5 px-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          {schedule.status === 'scheduled' && (
                            <button
                              onClick={() => sendRentIncreaseNotice(schedule.id)}
                              className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-700 text-xs font-semibold border border-blue-200 transition-colors"
                              title="Send 30-Day Notice to Tenant Now"
                            >
                              <Send className="w-3 h-3" />
                              <span>Dispatch Notice</span>
                            </button>
                          )}

                          {schedule.status !== 'applied' && schedule.status !== 'cancelled' && (
                            <button
                              onClick={() => applyRentIncrease(schedule.id)}
                              className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold transition-colors shadow-xs"
                              title="Simulate Effective Date: Apply update to tenant base rent and cycles"
                            >
                              <Sparkles className="w-3 h-3 text-emerald-200" />
                              <span>Apply Now</span>
                            </button>
                          )}

                          {schedule.status !== 'applied' && schedule.status !== 'cancelled' && (
                            <button
                              onClick={() => cancelRentIncrease(schedule.id)}
                              className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors"
                              title="Cancel Schedule"
                            >
                              <XCircle className="w-3.5 h-3.5" />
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
        )}
      </div>

      {/* Modal */}
      {isModalOpen && (
        <RentIncreaseModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          defaultTenantId={selectedTenantForModal}
        />
      )}

    </div>
  );
};
