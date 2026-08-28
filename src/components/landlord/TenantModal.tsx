import React, { useState, useEffect } from 'react';
import { X, UserPlus, Building, Mail, Phone, Calendar, DollarSign, Shield } from 'lucide-react';
import { TenantProfile } from '../../types';
import { useRent } from '../../context/RentContext';

interface TenantModalProps {
  isOpen: boolean;
  onClose: () => void;
  tenantToEdit?: TenantProfile | null;
}

export const TenantModal: React.FC<TenantModalProps> = ({ isOpen, onClose, tenantToEdit }) => {
  const { addTenant, updateTenant, currency } = useRent();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [unitNumber, setUnitNumber] = useState('');
  const [propertyName, setPropertyName] = useState('Highline Heights');
  const [propertyAddress, setPropertyAddress] = useState('120 West End Ave, Metro City');
  const [rentAmount, setRentAmount] = useState('1500');
  const [depositAmount, setDepositAmount] = useState('1500');
  const [leaseStart, setLeaseStart] = useState('2026-08-01');
  const [leaseEnd, setLeaseEnd] = useState('2027-07-31');
  const [dueDay, setDueDay] = useState('1');
  const [emergencyContact, setEmergencyContact] = useState('');
  const [notes, setNotes] = useState('');

  useEffect(() => {
    if (tenantToEdit) {
      setName(tenantToEdit.name);
      setEmail(tenantToEdit.email);
      setPhone(tenantToEdit.phone);
      setUnitNumber(tenantToEdit.unitNumber);
      setPropertyName(tenantToEdit.propertyName);
      setPropertyAddress(tenantToEdit.propertyAddress);
      setRentAmount(tenantToEdit.rentAmount.toString());
      setDepositAmount(tenantToEdit.depositAmount.toString());
      setLeaseStart(tenantToEdit.leaseStart);
      setLeaseEnd(tenantToEdit.leaseEnd);
      setDueDay(tenantToEdit.dueDay.toString());
      setEmergencyContact(tenantToEdit.emergencyContact || '');
      setNotes(tenantToEdit.notes || '');
    } else {
      setName('');
      setEmail('');
      setPhone('');
      setUnitNumber('');
      setRentAmount('1500');
      setDepositAmount('1500');
      setLeaseStart('2026-08-01');
      setLeaseEnd('2027-07-31');
      setDueDay('1');
      setEmergencyContact('');
      setNotes('');
    }
  }, [tenantToEdit, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !unitNumber || !rentAmount) return;

    if (tenantToEdit) {
      updateTenant(tenantToEdit.id, {
        name,
        email,
        phone,
        unitNumber,
        propertyName,
        propertyAddress,
        rentAmount: parseFloat(rentAmount) || 0,
        depositAmount: parseFloat(depositAmount) || 0,
        leaseStart,
        leaseEnd,
        dueDay: parseInt(dueDay, 10) || 1,
        emergencyContact,
        notes,
      });
    } else {
      addTenant({
        name,
        email,
        phone,
        unitNumber,
        propertyName,
        propertyAddress,
        rentAmount: parseFloat(rentAmount) || 0,
        depositAmount: parseFloat(depositAmount) || 0,
        leaseStart,
        leaseEnd,
        dueDay: parseInt(dueDay, 10) || 1,
        status: 'active',
        emergencyContact,
        notes,
      });
    }
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200 overflow-y-auto">
      <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 max-w-lg w-full my-6 overflow-hidden">
        
        <div className="p-5 bg-slate-900 text-white flex items-center justify-between">
          <div className="flex items-center gap-2">
            <UserPlus className="w-5 h-5 text-emerald-400" />
            <h3 className="font-bold text-sm">
              {tenantToEdit ? 'Edit Tenant Profile' : 'Add New Tenant'}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[80vh] overflow-y-auto">
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Tenant Full Name *
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. John Doe"
                className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 focus:ring-2 focus:ring-slate-900 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Unit / Apartment Number *
              </label>
              <input
                type="text"
                required
                value={unitNumber}
                onChange={(e) => setUnitNumber(e.target.value)}
                placeholder="e.g. Apt 304"
                className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 focus:ring-2 focus:ring-slate-900 focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Email Address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="e.g. john@example.com"
                className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 focus:ring-2 focus:ring-slate-900 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Phone Number
              </label>
              <input
                type="text"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="e.g. +1 (555) 019-2834"
                className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 focus:ring-2 focus:ring-slate-900 focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Property / Building Name
              </label>
              <input
                type="text"
                value={propertyName}
                onChange={(e) => setPropertyName(e.target.value)}
                placeholder="e.g. Highline Heights"
                className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 focus:ring-2 focus:ring-slate-900 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Property Address
              </label>
              <input
                type="text"
                value={propertyAddress}
                onChange={(e) => setPropertyAddress(e.target.value)}
                placeholder="e.g. 120 West End Ave"
                className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 focus:ring-2 focus:ring-slate-900 focus:outline-none"
              />
            </div>
          </div>

          {/* Financials */}
          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
            <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
              Rent & Lease Details ({currency})
            </h4>

            <div className="grid grid-cols-3 gap-2">
              <div>
                <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                  Monthly Rent *
                </label>
                <input
                  type="number"
                  required
                  min="1"
                  value={rentAmount}
                  onChange={(e) => setRentAmount(e.target.value)}
                  className="w-full px-2.5 py-1.5 text-xs font-bold rounded-lg border border-slate-300 bg-white"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                  Security Deposit
                </label>
                <input
                  type="number"
                  min="0"
                  value={depositAmount}
                  onChange={(e) => setDepositAmount(e.target.value)}
                  className="w-full px-2.5 py-1.5 text-xs rounded-lg border border-slate-300 bg-white"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                  Due Day of Month
                </label>
                <input
                  type="number"
                  min="1"
                  max="31"
                  value={dueDay}
                  onChange={(e) => setDueDay(e.target.value)}
                  className="w-full px-2.5 py-1.5 text-xs rounded-lg border border-slate-300 bg-white"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-[11px] text-slate-500 mb-1">Lease Start</label>
                <input
                  type="date"
                  value={leaseStart}
                  onChange={(e) => setLeaseStart(e.target.value)}
                  className="w-full px-2 py-1 text-xs rounded border border-slate-300 bg-white"
                />
              </div>
              <div>
                <label className="block text-[11px] text-slate-500 mb-1">Lease End</label>
                <input
                  type="date"
                  value={leaseEnd}
                  onChange={(e) => setLeaseEnd(e.target.value)}
                  className="w-full px-2 py-1 text-xs rounded border border-slate-300 bg-white"
                />
              </div>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Emergency Contact (Optional)
            </label>
            <input
              type="text"
              value={emergencyContact}
              onChange={(e) => setEmergencyContact(e.target.value)}
              placeholder="e.g. Mary Doe (Mother) - +1 (555) 992-1100"
              className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 focus:ring-2 focus:ring-slate-900 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Notes
            </label>
            <textarea
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Add any specific lease covenants or preferred payment mode..."
              className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 focus:ring-2 focus:ring-slate-900 focus:outline-none"
            />
          </div>

          <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-100">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-slate-900 text-white font-semibold text-xs hover:bg-slate-800 transition-colors shadow-sm"
            >
              {tenantToEdit ? 'Save Changes' : 'Create Tenant Profile'}
            </button>
          </div>

        </form>
      </div>
    </div>
  );
};
