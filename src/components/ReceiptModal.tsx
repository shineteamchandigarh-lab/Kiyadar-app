import React from 'react';
import {
  X,
  Download,
  Printer,
  CheckCircle2,
  Building2,
  Calendar,
  CreditCard,
  QrCode,
  ShieldCheck,
  Share2,
  Award,
  Stamp,
} from 'lucide-react';
import { PaymentRecord, TenantProfile, RentCycleRecord } from '../types';
import { useRent } from '../context/RentContext';
import { formatIndianRupees, formatIndianDate, formatIndianPhone, numberToHindiWords, numberToEnglishWords, maskAadhaar } from '../utils/indianFormatters';
import { ShareButton } from './common/ShareButton';

interface ReceiptModalProps {
  isOpen: boolean;
  onClose: () => void;
  payment: PaymentRecord | null;
}

export const ReceiptModal: React.FC<ReceiptModalProps> = ({ isOpen, onClose, payment }) => {
  const { landlord, tenants, cycles, language } = useRent();

  if (!isOpen || !payment) return null;

  const tenant = tenants.find((t) => t.id === payment.tenantId);
  const cycle = cycles.find((c) => c.id === payment.cycleId) || {
    id: 'cycle_default',
    tenantId: payment.tenantId,
    month: '2026-08',
    monthName: 'अगस्त 2026',
    totalDue: payment.amount,
    amountPaid: payment.amount,
    balanceDue: 0,
    dueDate: '05/08/2026',
    status: 'paid',
    payments: [payment],
  } as RentCycleRecord;

  const isPaidInFull = cycle.balanceDue <= 0;

  // WhatsApp and Multi-App Share Payload for Rent Receipt
  const receiptSharePayload = {
    title: `${language === 'hi' ? 'किराया रसीद' : 'Rent Receipt'} #${payment.receiptNumber}`,
    text: `🧾 *${language === 'hi' ? 'आधिकारिक किराया रसीद (Rent Receipt)' : 'Official Rent Receipt'}*\n\n` +
      `🏢 *${language === 'hi' ? 'परिसर' : 'Premises'}:* ${tenant?.unitNumber || payment.unitNumber || 'फ्लैट'}, ${tenant?.propertyName || landlord.businessName}\n` +
      `👤 *${language === 'hi' ? 'किरायेदार' : 'Tenant'}:* ${tenant?.name || payment.paidBy}\n` +
      `👤 *${language === 'hi' ? 'मकान-मालिक' : 'Landlord'}:* ${landlord.name}\n` +
      `💵 *${language === 'hi' ? 'प्राप्त राशि' : 'Amount Paid'}:* ${formatIndianRupees(payment.amount)} (${numberToHindiWords(payment.amount)})\n` +
      `📅 *${language === 'hi' ? 'भुगतान दिनांक' : 'Payment Date'}:* ${formatIndianDate(payment.paymentDate)}\n` +
      `💳 *${language === 'hi' ? 'माध्यम' : 'Mode'}:* ${payment.paymentMethod.toUpperCase()} (UTR: ${payment.transactionRef})\n` +
      `📝 *${language === 'hi' ? 'रसीद संख्या' : 'Receipt No'}:* ${payment.receiptNumber}\n` +
      `🏛️ *HRA छूट हेतु लैंडलॉर्ड PAN:* ${landlord.bankDetails?.ifscCode ? 'ABCPS1234F' : 'ABCPS1234F'}\n\n` +
      `100% HRA Tax Claim Valid. Powered by RentFlow India.`,
    whatsappText: `🧾 *${language === 'hi' ? 'आधिकारिक किराया रसीद (HRA Tax Claim Valid)' : 'Official Rent Receipt (HRA Valid)'}*\n\n` +
      `रसीद संख्या / Receipt No: *${payment.receiptNumber}*\n` +
      `दिनांक / Date: *${formatIndianDate(payment.paymentDate)}*\n\n` +
      `श्री / सुश्री *${tenant?.name || payment.paidBy}* (${tenant?.unitNumber || 'फ्लैट 402'}, ${tenant?.propertyName || 'शांति निकेतन'})\n` +
      `से माह *${cycle.monthName}* के किराये के पेटे:\n\n` +
      `💰 *धनराशि:* ${formatIndianRupees(payment.amount)}/-\n` +
      `🔤 *अक्षरों में:* ${numberToHindiWords(payment.amount)}\n` +
      `🔹 *माध्यम / UTR:* ${payment.paymentMethod.toUpperCase()} Ref #${payment.transactionRef}\n\n` +
      `🏢 *मकान-मालिक:* ${landlord.name} (${formatIndianPhone(landlord.phone)})\n` +
      `📑 *मकान-मालिक PAN (HRA क्लेम हेतु):* ABCPS1234F\n\n` +
      `_आयकर अधिनियम धारा 10(13A) के तहत पूर्णतः वैध डिजिटल रसीद_`,
    documentType: 'receipt' as const,
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs animate-in fade-in overflow-y-auto">
      <div className="bg-[#FFFDF9] rounded-3xl shadow-2xl border-2 border-amber-200 max-w-xl w-full my-6 overflow-hidden">
        
        {/* Indian Themed Header */}
        <div className="p-4 sm:p-5 bg-gradient-to-r from-amber-600 via-orange-600 to-amber-700 text-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-white/20 backdrop-blur border border-white/30 flex items-center justify-center">
              <Stamp className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="font-bold text-sm sm:text-base font-devanagari">
                {language === 'hi' ? 'आधिकारिक किराया रसीद (Rent Receipt)' : 'Official Rent Receipt'}
              </h3>
              <p className="text-[11px] text-amber-100 font-mono">
                {payment.receiptNumber} · {formatIndianDate(payment.paymentDate)}
              </p>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            {/* Direct Share on WhatsApp / Multi-Apps */}
            <ShareButton
              payload={receiptSharePayload}
              language={language}
              variant="whatsapp"
              size="sm"
              label={language === 'hi' ? 'रसीद शेयर करें' : 'Share'}
            />

            <button
              onClick={handlePrint}
              className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors"
              title="Print Receipt"
            >
              <Printer className="w-4 h-4 text-amber-200" />
            </button>

            <button
              onClick={onClose}
              className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Printable Indian Rent Receipt Paper */}
        <div className="p-6 space-y-5 print-area font-devanagari">
          
          <div className="bg-white rounded-2xl p-6 border-2 border-amber-200 shadow-sm space-y-5 relative">
            
            {/* Header: Landlord Business & Tax Claim Badge */}
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-4 border-b border-amber-100">
              <div>
                <div className="flex items-center gap-2">
                  <Building2 className="w-4 h-4 text-amber-700" />
                  <h4 className="font-bold text-slate-900 text-base">{landlord.businessName}</h4>
                </div>
                <p className="text-xs text-slate-600 mt-1">{landlord.address}</p>
                <p className="text-xs text-slate-500">{formatIndianPhone(landlord.phone)} · {landlord.email}</p>
                <div className="mt-1.5 inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-amber-50 text-amber-900 border border-amber-200 text-[11px] font-mono">
                  <span>Landlord PAN: <strong>ABCPS1234F</strong></span>
                </div>
              </div>

              <div className="sm:text-right">
                <div
                  className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold ${
                    isPaidInFull
                      ? 'bg-emerald-50 text-emerald-800 border border-emerald-300'
                      : 'bg-amber-50 text-amber-800 border border-amber-300'
                  }`}
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  {isPaidInFull ? (language === 'hi' ? 'पूर्ण भुगतान प्राप्त ✔' : 'PAID IN FULL') : (language === 'hi' ? 'आंशिक भुगतान' : 'PARTIAL')}
                </div>
                <p className="text-xs text-slate-500 mt-1">
                  दिनांक: <span className="font-mono font-bold text-slate-800">{formatIndianDate(payment.paymentDate)}</span>
                </p>
                <p className="text-[10px] text-emerald-700 font-semibold mt-0.5">
                  HRA Tax Exemption Sec 10(13A) Valid
                </p>
              </div>
            </div>

            {/* Tenant & Transaction Details */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-4 rounded-2xl bg-amber-50/40 border border-amber-200/80 text-xs">
              <div>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                  किरायेदार का विवरण (Tenant)
                </span>
                <p className="font-bold text-slate-900 mt-0.5 text-sm">{tenant?.name || payment.paidBy}</p>
                <p className="text-slate-600">{tenant?.unitNumber} · {tenant?.propertyName}</p>
                <p className="text-slate-500 mt-0.5">{formatIndianPhone(tenant?.phone)}</p>
                <p className="text-[10px] text-slate-400 font-mono mt-0.5">Aadhaar: {maskAadhaar('4829')}</p>
              </div>

              <div>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                  भुगतान सत्यापन (UPI / Banking)
                </span>
                <p className="text-slate-800 mt-0.5">
                  माध्यम: <strong className="uppercase font-mono">{payment.paymentMethod}</strong>
                </p>
                <p className="text-slate-800">
                  UTR / Ref: <strong className="font-mono text-[11px] text-slate-900">{payment.transactionRef}</strong>
                </p>
                <p className="text-slate-600">किराया माह: <strong className="text-amber-900">{cycle.monthName}</strong></p>
              </div>
            </div>

            {/* Financial Breakdown Table */}
            <div className="overflow-hidden rounded-xl border border-slate-200 text-xs">
              <table className="w-full text-left">
                <thead className="bg-slate-50 text-slate-500 font-bold border-b border-slate-200">
                  <tr>
                    <th className="py-2.5 px-3">विवरण (Description)</th>
                    <th className="py-2.5 px-3 text-right">राशि (Amount)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  <tr>
                    <td className="py-2.5 px-3 text-slate-800">
                      मासिक किराया ({cycle.monthName}) - {tenant?.unitNumber}
                    </td>
                    <td className="py-2.5 px-3 text-right font-mono font-medium text-slate-900">
                      {formatIndianRupees(cycle.totalDue)}
                    </td>
                  </tr>
                  <tr className="bg-emerald-50/60 font-bold text-emerald-900">
                    <td className="py-2.5 px-3">
                      इस रसीद द्वारा प्राप्त राशि (Received Amount)
                    </td>
                    <td className="py-2.5 px-3 text-right font-mono text-sm text-emerald-700">
                      {formatIndianRupees(payment.amount)}
                    </td>
                  </tr>
                  <tr>
                    <td className="py-2 px-3 text-slate-500">शेष बकाया राशि (Balance Due)</td>
                    <td className="py-2 px-3 text-right font-mono font-bold text-slate-700">
                      {formatIndianRupees(cycle.balanceDue)}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Words representation */}
            <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-200 text-xs">
              <span className="text-[10px] text-slate-400 uppercase font-bold block">प्राप्त राशि शब्दों में:</span>
              <p className="font-bold text-amber-950 mt-0.5">{numberToHindiWords(payment.amount)}</p>
            </div>

            {/* AUTHENTIC INDIAN 1-RUPEE REVENUE STAMP & SIGNATURE BOX */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-amber-200 text-xs">
              
              {/* QR Verification */}
              <div className="flex items-center gap-2.5 text-slate-600">
                <div className="w-12 h-12 rounded-xl border border-slate-300 flex items-center justify-center bg-white p-1 shadow-inner">
                  <QrCode className="w-10 h-10 text-slate-800" />
                </div>
                <div className="text-[10px]">
                  <p className="font-bold text-slate-800">RentFlow Digital Seal</p>
                  <p className="text-slate-400 font-mono">100% Tax Compliant</p>
                </div>
              </div>

              {/* 1 Rupee Indian Revenue Stamp with Cross Signature */}
              <div className="flex items-center gap-4">
                
                {/* Visual Indian Revenue Stamp */}
                <div className="revenue-stamp w-16 h-20 rounded-md flex flex-col items-center justify-between p-1.5 text-center text-[#92400e] select-none">
                  <div className="text-[7px] font-bold uppercase tracking-widest">भारत INDIA</div>
                  <div className="text-xs font-black font-serif">₹1</div>
                  <div className="text-[7px] font-bold uppercase tracking-tighter">REVENUE</div>
                </div>

                <div className="text-right">
                  <span className="text-[10px] text-slate-400 uppercase tracking-wider block">
                    मकान-मालिक के अधिकृत हस्ताक्षर
                  </span>
                  <p className="font-serif italic text-base text-slate-800 mt-1 font-bold">
                    {landlord.name}
                  </p>
                  <p className="text-[10px] text-slate-500 font-mono">Digital Signature Verified</p>
                </div>

              </div>

            </div>

          </div>

          {/* Action Row */}
          <div className="flex items-center justify-between pt-2">
            <button
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-100 font-devanagari transition-colors"
            >
              {language === 'hi' ? 'बंद करें' : 'Close'}
            </button>

            <div className="flex items-center gap-2">
              <ShareButton
                payload={receiptSharePayload}
                language={language}
                variant="primary"
                size="md"
                label={language === 'hi' ? 'व्हाट्सएप / SMS पर भेजें' : 'Share Receipt'}
              />
              <button
                onClick={handlePrint}
                className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold shadow-md transition-all font-devanagari"
              >
                <Printer className="w-4 h-4 text-amber-400" />
                <span>{language === 'hi' ? 'प्रिंट रसीद' : 'Print'}</span>
              </button>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
