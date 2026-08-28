import React, { useState } from 'react';
import {
  X,
  CreditCard,
  QrCode,
  Building,
  CheckCircle2,
  Copy,
  Check,
  ArrowRight,
  Sparkles,
  Info,
  Smartphone,
  ShieldCheck,
  Zap,
} from 'lucide-react';
import { useRent } from '../context/RentContext';
import { RentCycleRecord, TenantProfile, PaymentRecord } from '../types';
import { formatIndianRupees, formatIndianDate, formatIndianPhone, numberToHindiWords } from '../utils/indianFormatters';

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  cycle: RentCycleRecord;
  tenant: TenantProfile;
  onPaymentSuccess?: (payment: PaymentRecord) => void;
}

export const PaymentModal: React.FC<PaymentModalProps> = ({
  isOpen,
  onClose,
  cycle,
  tenant,
  onPaymentSuccess,
}) => {
  const { landlord, language, makePayment } = useRent();

  const [payType, setPayType] = useState<'full' | 'partial'>('full');
  const [partialAmount, setPartialAmount] = useState<string>(
    cycle.balanceDue > 0 ? (cycle.balanceDue / 2).toString() : '5000'
  );
  const [paymentMethod, setPaymentMethod] = useState<'upi' | 'bank_transfer' | 'cash' | 'card'>(
    'upi'
  );
  const [transactionRef, setTransactionRef] = useState('');
  const [notes, setNotes] = useState('');
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) return null;

  const currentPayAmount =
    payType === 'full'
      ? cycle.balanceDue
      : Math.min(cycle.balanceDue, Math.max(1, parseFloat(partialAmount) || 0));

  const remainingAfterPayment = Math.max(0, cycle.balanceDue - currentPayAmount);

  const handleCopy = (text: string, fieldId: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(fieldId);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (currentPayAmount <= 0) return;

    setIsSubmitting(true);
    setTimeout(() => {
      const payment = makePayment({
        tenantId: tenant.id,
        cycleId: cycle.id,
        amount: currentPayAmount,
        paymentMethod,
        transactionRef: transactionRef.trim() || `UPI-${Date.now().toString().slice(-8)}`,
        notes: notes || (payType === 'partial' ? 'आंशिक किराया भुगतान' : 'मासिक किराया भुगतान'),
      });

      setIsSubmitting(false);
      onClose();
      if (onPaymentSuccess) {
        onPaymentSuccess(payment);
      }
    }, 400);
  };

  const upiId = landlord.bankDetails?.upiId || 'sharma.properties@okaxis';
  const upiPayUrl = `upi://pay?pa=${encodeURIComponent(upiId)}&pn=${encodeURIComponent(
    landlord.businessName
  )}&am=${currentPayAmount}&cu=INR&tn=${encodeURIComponent(
    `Rent ${cycle.monthName} - ${tenant.unitNumber}`
  )}`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs animate-in fade-in overflow-y-auto font-devanagari">
      <div className="bg-[#FFFDF9] rounded-3xl shadow-2xl border-2 border-amber-200 max-w-lg w-full my-6 overflow-hidden animate-in zoom-in-95">
        
        {/* Header */}
        <div className="p-5 bg-gradient-to-r from-amber-600 via-orange-600 to-amber-700 text-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-white/20 backdrop-blur border border-white/30 flex items-center justify-center">
              <Smartphone className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="font-bold text-base">
                {language === 'hi' ? 'किराया भुगतान (Pay Rent Online)' : 'Pay Rent via UPI & Banking'}
              </h3>
              <p className="text-[11px] text-amber-100 font-mono">
                {tenant.unitNumber} · {cycle.monthName}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          
          {/* Amount Due Summary Banner */}
          <div className="bg-amber-50/70 border border-amber-200 rounded-2xl p-4 flex items-center justify-between">
            <div>
              <span className="text-[11px] font-bold text-amber-800 uppercase tracking-wider block">
                {language === 'hi' ? 'कुल देय किराया' : 'Total Rent Due'}
              </span>
              <span className="text-2xl font-black text-amber-900 font-mono">
                {formatIndianRupees(cycle.balanceDue)}
              </span>
              <p className="text-[10px] text-amber-700 mt-0.5">
                अंतिम तिथि: {formatIndianDate(cycle.dueDate)}
              </p>
            </div>

            <div className="text-right">
              <span className="text-[10px] font-bold text-slate-500 uppercase block">मकान-मालिक</span>
              <span className="text-xs font-bold text-slate-800">{landlord.name}</span>
              <span className="text-[10px] text-emerald-700 block font-bold">100% सुरक्षित UPI</span>
            </div>
          </div>

          {/* Full vs Partial Payment Selector */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-700 block">
              {language === 'hi' ? 'भुगतान विकल्प चुनें' : 'Select Payment Option'}
            </label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setPayType('full')}
                className={`py-2.5 px-3 rounded-2xl border text-xs font-bold transition-all flex flex-col items-center justify-center ${
                  payType === 'full'
                    ? 'bg-amber-600 text-white border-amber-600 shadow-sm'
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                }`}
              >
                <span>{language === 'hi' ? 'पूर्ण भुगतान' : 'Pay Full Rent'}</span>
                <span className="font-mono text-xs">{formatIndianRupees(cycle.balanceDue)}</span>
              </button>

              <button
                type="button"
                onClick={() => setPayType('partial')}
                className={`py-2.5 px-3 rounded-2xl border text-xs font-bold transition-all flex flex-col items-center justify-center ${
                  payType === 'partial'
                    ? 'bg-amber-600 text-white border-amber-600 shadow-sm'
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                }`}
              >
                <span>{language === 'hi' ? 'आंशिक (किस्त) भुगतान' : 'Custom / Partial'}</span>
                <span className="text-[10px] font-mono text-amber-200">Custom Amount</span>
              </button>
            </div>

            {payType === 'partial' && (
              <div className="mt-2 bg-amber-50/50 p-3 rounded-xl border border-amber-200">
                <label className="text-[11px] font-bold text-amber-900 block mb-1">
                  {language === 'hi' ? 'भुगतान की जाने वाली राशि (₹)' : 'Amount to Pay (INR)'}
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-2.5 font-bold text-slate-500">₹</span>
                  <input
                    type="number"
                    min="1"
                    max={cycle.balanceDue}
                    value={partialAmount}
                    onChange={(e) => setPartialAmount(e.target.value)}
                    className="w-full pl-8 pr-3 py-2 rounded-xl border border-slate-300 font-mono font-bold text-sm bg-white"
                  />
                </div>
                {remainingAfterPayment > 0 && (
                  <p className="text-[10px] text-amber-700 mt-1">
                    शेष बकाया राशि: <strong>{formatIndianRupees(remainingAfterPayment)}</strong>
                  </p>
                )}
              </div>
            )}
          </div>

          {/* Payment Method Selector (UPI / Bank NEFT / Cash) */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-700 block">
              {language === 'hi' ? 'भुगतान माध्यम (Payment Method)' : 'Payment Method'}
            </label>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => setPaymentMethod('upi')}
                className={`p-2.5 rounded-2xl border text-center transition-all ${
                  paymentMethod === 'upi'
                    ? 'bg-emerald-50 text-emerald-900 border-emerald-500 font-bold ring-2 ring-emerald-500/20'
                    : 'bg-white text-slate-700 border-slate-200'
                }`}
              >
                <Smartphone className="w-4 h-4 mx-auto mb-1 text-emerald-600" />
                <span className="text-xs block">UPI / QR</span>
              </button>

              <button
                type="button"
                onClick={() => setPaymentMethod('bank_transfer')}
                className={`p-2.5 rounded-2xl border text-center transition-all ${
                  paymentMethod === 'bank_transfer'
                    ? 'bg-blue-50 text-blue-900 border-blue-500 font-bold ring-2 ring-blue-500/20'
                    : 'bg-white text-slate-700 border-slate-200'
                }`}
              >
                <Building className="w-4 h-4 mx-auto mb-1 text-blue-600" />
                <span className="text-xs block">NEFT / IMPS</span>
              </button>

              <button
                type="button"
                onClick={() => setPaymentMethod('cash')}
                className={`p-2.5 rounded-2xl border text-center transition-all ${
                  paymentMethod === 'cash'
                    ? 'bg-amber-50 text-amber-900 border-amber-500 font-bold ring-2 ring-amber-500/20'
                    : 'bg-white text-slate-700 border-slate-200'
                }`}
              >
                <CreditCard className="w-4 h-4 mx-auto mb-1 text-amber-600" />
                <span className="text-xs block">{language === 'hi' ? 'नकद (Cash)' : 'Cash / Cheque'}</span>
              </button>
            </div>
          </div>

          {/* UPI Live Details & Instant Pay Links */}
          {paymentMethod === 'upi' && (
            <div className="bg-emerald-50/50 border border-emerald-200 rounded-2xl p-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-emerald-900 flex items-center gap-1.5">
                  <Zap className="w-3.5 h-3.5 text-emerald-600" />
                  मकान-मालिक की UPI VPA आईडी
                </span>
                <span className="text-[10px] bg-emerald-200 text-emerald-900 font-bold px-2 py-0.5 rounded-full">
                  Instant Auto-Reconcile
                </span>
              </div>

              {/* UPI ID Copy Box */}
              <div className="flex items-center justify-between bg-white border border-emerald-200 rounded-xl p-2.5">
                <span className="font-mono font-bold text-xs text-slate-800">{upiId}</span>
                <button
                  type="button"
                  onClick={() => handleCopy(upiId, 'upi')}
                  className="flex items-center gap-1 text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-lg hover:bg-emerald-100 transition-colors"
                >
                  {copiedField === 'upi' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedField === 'upi' ? 'कॉपी हुआ!' : 'कॉपी करें'}</span>
                </button>
              </div>

              {/* Popular Indian UPI Apps 1-Click Launch */}
              <div className="space-y-1.5">
                <span className="text-[10px] text-slate-500 font-bold uppercase block">
                  1-क्लिक में पसंदीदा UPI ऍप खोलें:
                </span>
                <div className="grid grid-cols-4 gap-1.5 text-center">
                  <a
                    href={upiPayUrl}
                    className="p-2 rounded-xl bg-white border border-slate-200 hover:border-emerald-500 text-xs font-bold text-slate-800 shadow-2xs transition-all hover:scale-105"
                  >
                    <span className="text-[#4285F4] font-black block">GPay</span>
                    <span className="text-[9px] text-slate-400">Google Pay</span>
                  </a>
                  <a
                    href={upiPayUrl}
                    className="p-2 rounded-xl bg-white border border-slate-200 hover:border-emerald-500 text-xs font-bold text-slate-800 shadow-2xs transition-all hover:scale-105"
                  >
                    <span className="text-[#5f259f] font-black block">PhonePe</span>
                    <span className="text-[9px] text-slate-400">फोनपे</span>
                  </a>
                  <a
                    href={upiPayUrl}
                    className="p-2 rounded-xl bg-white border border-slate-200 hover:border-emerald-500 text-xs font-bold text-slate-800 shadow-2xs transition-all hover:scale-105"
                  >
                    <span className="text-[#002e6e] font-black block">Paytm</span>
                    <span className="text-[9px] text-slate-400">पेटीएम</span>
                  </a>
                  <a
                    href={upiPayUrl}
                    className="p-2 rounded-xl bg-white border border-slate-200 hover:border-emerald-500 text-xs font-bold text-slate-800 shadow-2xs transition-all hover:scale-105"
                  >
                    <span className="text-[#e25c00] font-black block">BHIM</span>
                    <span className="text-[9px] text-slate-400">भीम UPI</span>
                  </a>
                </div>
              </div>

            </div>
          )}

          {/* Bank NEFT Details */}
          {paymentMethod === 'bank_transfer' && (
            <div className="bg-blue-50/50 border border-blue-200 rounded-2xl p-4 space-y-2 text-xs">
              <span className="font-bold text-blue-900 block">मकान-मालिक का बैंक खाता विवरण:</span>
              <p><strong>खाताधारक:</strong> {landlord.bankDetails?.accountName || landlord.businessName}</p>
              <p><strong>खाता संख्या:</strong> <span className="font-mono font-bold">{landlord.bankDetails?.accountNumber || '987654321098'}</span></p>
              <p><strong>बैंक:</strong> {landlord.bankDetails?.bankName || 'Axis Bank / ICICI Bank'}</p>
              <p><strong>IFSC कोड:</strong> <span className="font-mono font-bold text-amber-900">{landlord.bankDetails?.ifscCode || 'UTIB0001234'}</span></p>
            </div>
          )}

          {/* Transaction UTR Input */}
          <div>
            <label className="text-xs font-bold text-slate-700 block mb-1">
              {language === 'hi' ? 'UPI रेफरेंस संख्या / UTR नंबर दर्ज करें' : 'UPI Reference / UTR Number'}
            </label>
            <input
              type="text"
              placeholder="e.g. 482910938472 या TXN-8902"
              value={transactionRef}
              onChange={(e) => setTransactionRef(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 font-mono text-xs font-bold bg-white focus:outline-hidden focus:border-amber-600 focus:ring-1 focus:ring-amber-500"
            />
          </div>

          {/* Submit / Confirm Payment */}
          <div className="flex items-center gap-2 pt-2 border-t border-slate-100">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-100 transition-colors"
            >
              रद्द करें
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-700 hover:to-orange-700 text-white font-bold text-xs shadow-md transition-all flex items-center justify-center gap-2"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>
                {isSubmitting
                  ? 'भुगतान दर्ज हो रहा है...'
                  : `${formatIndianRupees(currentPayAmount)} का भुगतान दर्ज करें`}
              </span>
            </button>
          </div>

        </form>

      </div>
    </div>
  );
};
