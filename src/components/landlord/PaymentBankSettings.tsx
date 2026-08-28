import React, { useState } from 'react';
import {
  CreditCard,
  Building,
  QrCode,
  CheckCircle2,
  Save,
  Copy,
  Check,
  Info,
  ShieldCheck,
  Smartphone,
} from 'lucide-react';
import { useRent } from '../../context/RentContext';
import { BankDetails } from '../../types';

export const PaymentBankSettings: React.FC = () => {
  const { landlord, updateBankDetails, updateLandlordProfile } = useRent();

  const [upiId, setUpiId] = useState(landlord.bankDetails.upiId);
  const [accountName, setAccountName] = useState(landlord.bankDetails.accountName);
  const [accountNumber, setAccountNumber] = useState(landlord.bankDetails.accountNumber);
  const [bankName, setBankName] = useState(landlord.bankDetails.bankName);
  const [ifscCode, setIfscCode] = useState(landlord.bankDetails.ifscCode || '');
  const [routingNumber, setRoutingNumber] = useState(landlord.bankDetails.routingNumber || '');
  const [instructions, setInstructions] = useState(landlord.bankDetails.instructions || '');

  const [businessName, setBusinessName] = useState(landlord.businessName);
  const [address, setAddress] = useState(landlord.address);
  const [phone, setPhone] = useState(landlord.phone);
  const [email, setEmail] = useState(landlord.email);

  const [isSaved, setIsSaved] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateBankDetails({
      upiId,
      accountName,
      accountNumber,
      bankName,
      ifscCode,
      routingNumber,
      instructions,
    });
    updateLandlordProfile({
      businessName,
      address,
      phone,
      email,
    });
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 3000);
  };

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-lg bg-blue-50 text-blue-700 border border-blue-200">
              <CreditCard className="w-4 h-4" />
            </span>
            <h2 className="text-lg font-bold text-slate-900">Payment & Bank Transfer Settings</h2>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Configure the UPI ID, QR Code, and Bank Account details presented to tenants for online payments and official receipts.
          </p>
        </div>

        {isSaved && (
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-bold animate-in fade-in">
            <CheckCircle2 className="w-4 h-4" />
            <span>Settings Saved!</span>
          </div>
        )}
      </div>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Left Column: UPI & Bank Transfer Settings */}
        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-5">
          <div className="flex items-center gap-2 pb-3 border-b border-slate-100">
            <Smartphone className="w-4 h-4 text-emerald-600" />
            <h3 className="font-bold text-slate-900 text-sm">Online UPI & QR Details</h3>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Landlord UPI VPA ID (For Instant App Payments) *
            </label>
            <input
              type="text"
              required
              value={upiId}
              onChange={(e) => setUpiId(e.target.value)}
              placeholder="e.g. yourname@okaxis or business@upi"
              className="w-full px-3 py-2 text-xs font-mono font-bold rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-slate-900 bg-slate-50/50"
            />
            <p className="text-[11px] text-slate-400 mt-1">
              This ID is embedded into the QR code and copyable for Google Pay, PhonePe, Paytm, and BHIM.
            </p>
          </div>

          <div className="pt-2 border-t border-slate-100 flex items-center gap-2 pb-2">
            <Building className="w-4 h-4 text-blue-600" />
            <h3 className="font-bold text-slate-900 text-sm">Bank Wire / ACH / NEFT Details</h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Account Holder Name *
              </label>
              <input
                type="text"
                required
                value={accountName}
                onChange={(e) => setAccountName(e.target.value)}
                placeholder="e.g. Sterling Living LLC"
                className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 focus:ring-2 focus:ring-slate-900 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Bank Account Number *
              </label>
              <input
                type="text"
                required
                value={accountNumber}
                onChange={(e) => setAccountNumber(e.target.value)}
                placeholder="e.g. 987654321098"
                className="w-full px-3 py-2 text-xs font-mono font-bold rounded-lg border border-slate-300 focus:ring-2 focus:ring-slate-900 focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Bank Name *
              </label>
              <input
                type="text"
                required
                value={bankName}
                onChange={(e) => setBankName(e.target.value)}
                placeholder="e.g. Chase Bank / HDFC Bank"
                className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 focus:ring-2 focus:ring-slate-900 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                IFSC / Routing / Sort Code
              </label>
              <input
                type="text"
                value={ifscCode || routingNumber}
                onChange={(e) => {
                  setIfscCode(e.target.value);
                  setRoutingNumber(e.target.value);
                }}
                placeholder="e.g. UTIB0001234 or 122000496"
                className="w-full px-3 py-2 text-xs font-mono font-bold rounded-lg border border-slate-300 focus:ring-2 focus:ring-slate-900 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Payment Instructions for Tenants
            </label>
            <textarea
              rows={2}
              value={instructions}
              onChange={(e) => setInstructions(e.target.value)}
              placeholder="e.g. Please include your unit number in the transfer remarks."
              className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 focus:ring-2 focus:ring-slate-900 focus:outline-none"
            />
          </div>
        </div>

        {/* Right Column: Landlord Company Details for Receipts */}
        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-5">
          <div className="flex items-center gap-2 pb-3 border-b border-slate-100">
            <ShieldCheck className="w-4 h-4 text-slate-800" />
            <h3 className="font-bold text-slate-900 text-sm">Receipt Branding & Official Info</h3>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Business / Property Management Name *
            </label>
            <input
              type="text"
              required
              value={businessName}
              onChange={(e) => setBusinessName(e.target.value)}
              placeholder="e.g. Sterling Living & Properties Ltd."
              className="w-full px-3 py-2 text-xs font-bold text-slate-900 rounded-lg border border-slate-300 focus:ring-2 focus:ring-slate-900 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Office Mailing Address *
            </label>
            <input
              type="text"
              required
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="e.g. 742 Evergreen Blvd, Suite 400"
              className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 focus:ring-2 focus:ring-slate-900 focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Contact Phone
              </label>
              <input
                type="text"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 focus:ring-2 focus:ring-slate-900 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Official Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 focus:ring-2 focus:ring-slate-900 focus:outline-none"
              />
            </div>
          </div>

          {/* Preview of Verified Receipt Stamp */}
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 space-y-2">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
              Receipt Header Preview
            </span>
            <div className="bg-white p-3 rounded-lg border border-slate-200 text-xs">
              <p className="font-bold text-slate-900">{businessName || 'Property Management'}</p>
              <p className="text-[11px] text-slate-500">{address}</p>
              <p className="text-[11px] text-slate-500">{email} · {phone}</p>
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs flex items-center justify-center gap-2 transition-colors shadow-sm"
          >
            <Save className="w-4 h-4 text-emerald-400" />
            <span>Save Payment & Bank Information</span>
          </button>
        </div>

      </form>
    </div>
  );
};
