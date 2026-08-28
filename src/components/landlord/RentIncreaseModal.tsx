import React, { useState } from 'react';
import { X, TrendingUp, Calendar, AlertCircle, Info, CheckCircle2, ArrowRight } from 'lucide-react';
import { useRent } from '../../context/RentContext';
import { formatCurrency } from '../../utils/pdfGenerator';

interface RentIncreaseModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultTenantId?: string;
}

export const RentIncreaseModal: React.FC<RentIncreaseModalProps> = ({
  isOpen,
  onClose,
  defaultTenantId,
}) => {
  const { tenants, currency, scheduleRentIncrease } = useRent();

  const [tenantId, setTenantId] = useState(defaultTenantId || tenants[0]?.id || '');
  const [increaseType, setIncreaseType] = useState<'fixed' | 'percentage'>('fixed');
  const [increaseValue, setIncreaseValue] = useState<string>('150');
  const [effectiveDate, setEffectiveDate] = useState<string>('2026-10-01');
  const [reason, setReason] = useState<string>(
    'Annual market rate index adjustment and building amenities maintenance.'
  );

  if (!isOpen) return null;

  const selectedTenant = tenants.find((t) => t.id === tenantId) || tenants[0];
  const currentRent = selectedTenant?.rentAmount || 0;
  const numValue = parseFloat(increaseValue) || 0;

  const newRent =
    increaseType === 'fixed'
      ? currentRent + numValue
      : Math.round(currentRent * (1 + numValue / 100));

  const increaseDiff = newRent - currentRent;

  // Calculate 30-day notice window
  const effObj = new Date(effectiveDate);
  const noticeDateObj = new Date(effObj);
  noticeDateObj.setDate(noticeDateObj.getDate() - 30);
  const noticeDueDateStr = !isNaN(noticeDateObj.getTime())
    ? noticeDateObj.toISOString().slice(0, 10)
    : '2026-09-01';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!tenantId || numValue <= 0 || !effectiveDate) return;

    scheduleRentIncrease({
      tenantId,
      increaseType,
      increaseValue: numValue,
      effectiveDate,
      reason,
    });

    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200 overflow-y-auto">
      <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 max-w-lg w-full my-6 overflow-hidden">
        
        {/* Header */}
        <div className="p-5 bg-slate-900 text-white flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-amber-500/20 text-amber-400 flex items-center justify-center">
              <TrendingUp className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-bold text-sm">Schedule Rent Increase</h3>
              <p className="text-[11px] text-slate-300">With automated 30-day advance notice alerts</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          
          {/* Select Tenant */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Select Tenant & Unit *
            </label>
            <select
              value={tenantId}
              onChange={(e) => setTenantId(e.target.value)}
              className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-slate-900"
            >
              {tenants.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.name} — {t.unitNumber} ({t.propertyName}) · Current: {formatCurrency(t.rentAmount, currency)}
                </option>
              ))}
            </select>
          </div>

          {/* Increase Type & Amount */}
          <div className="space-y-2">
            <label className="block text-xs font-semibold text-slate-700">
              Increase Method & Value *
            </label>
            
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setIncreaseType('fixed')}
                className={`py-2 px-3 rounded-lg text-xs font-semibold border transition-all ${
                  increaseType === 'fixed'
                    ? 'border-blue-600 bg-blue-50 text-blue-900'
                    : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                }`}
              >
                Fixed Amount (+{formatCurrency(numValue || 0, currency)})
              </button>

              <button
                type="button"
                onClick={() => setIncreaseType('percentage')}
                className={`py-2 px-3 rounded-lg text-xs font-semibold border transition-all ${
                  increaseType === 'percentage'
                    ? 'border-blue-600 bg-blue-50 text-blue-900'
                    : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                }`}
              >
                Percentage Increase (+{numValue || 0}%)
              </button>
            </div>

            <div className="relative">
              <input
                type="number"
                min="1"
                step="any"
                required
                value={increaseValue}
                onChange={(e) => setIncreaseValue(e.target.value)}
                className="w-full px-3 py-2 text-sm font-bold text-slate-900 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-slate-900"
                placeholder={increaseType === 'fixed' ? 'e.g. 150' : 'e.g. 5'}
              />
              <span className="absolute right-3 top-2.5 text-xs text-slate-400 font-semibold">
                {increaseType === 'fixed' ? currency : '%'}
              </span>
            </div>
          </div>

          {/* Effective Date */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Effective Date *
            </label>
            <input
              type="date"
              required
              value={effectiveDate}
              onChange={(e) => setEffectiveDate(e.target.value)}
              className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-slate-900 bg-white"
            />
          </div>

          {/* Calculated Impact Preview */}
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2 text-xs">
            <span className="font-bold text-slate-900 uppercase tracking-wider text-[10px]">
              Rent Calculation Summary
            </span>
            <div className="flex items-center justify-between text-slate-600">
              <span>Current Monthly Rent:</span>
              <span className="font-semibold text-slate-800">{formatCurrency(currentRent, currency)}</span>
            </div>
            <div className="flex items-center justify-between text-emerald-700 font-semibold">
              <span>Monthly Increase:</span>
              <span>+{formatCurrency(increaseDiff, currency)} ({increaseType === 'percentage' ? `${numValue}%` : `${Math.round((increaseDiff / (currentRent || 1)) * 100)}%`})</span>
            </div>
            <div className="flex items-center justify-between text-slate-900 font-bold pt-1 border-t border-slate-200">
              <span>New Monthly Rent:</span>
              <span className="text-base text-blue-700">{formatCurrency(newRent, currency)}</span>
            </div>
          </div>

          {/* 30-Day Reminder Notice Guarantee */}
          <div className="p-3 rounded-xl bg-blue-50/80 border border-blue-200 flex items-start gap-2.5 text-xs text-blue-900">
            <Info className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
            <div className="leading-relaxed">
              <p className="font-bold">30-Day Advance Notice Policy:</p>
              <p className="text-[11px] text-blue-800 mt-0.5">
                Notice will be sent to <strong>{selectedTenant?.name}</strong> on or before{' '}
                <strong>{noticeDueDateStr}</strong> (30 days in advance). On <strong>{effectiveDate}</strong>, the app will automatically update the tenant&apos;s base rent.
              </p>
            </div>
          </div>

          {/* Reason / Notes */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Reason / Lease Reference (Included in Notice)
            </label>
            <textarea
              rows={2}
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-slate-900"
              placeholder="e.g. Annual lease renewal adjustment as per clause 4.2..."
            />
          </div>

          {/* Actions */}
          <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl bg-slate-900 text-white font-bold text-xs hover:bg-slate-800 transition-colors shadow-sm flex items-center gap-1.5"
            >
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
              <span>Schedule Increase</span>
            </button>
          </div>

        </form>
      </div>
    </div>
  );
};
