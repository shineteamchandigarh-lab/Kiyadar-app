import React, { useState } from 'react';
import {
  CreditCard,
  Calendar,
  CheckCircle2,
  AlertCircle,
  Clock,
  Download,
  Eye,
  Building2,
  Phone,
  Mail,
  ShieldCheck,
  TrendingUp,
  Sparkles,
  QrCode,
  ArrowRight,
  Info,
  Share2,
  FileText,
  Stamp,
  User,
  Zap,
  MapPin,
} from 'lucide-react';
import { useRent } from '../../context/RentContext';
import { RentCycleRecord, PaymentRecord } from '../../types';
import { formatIndianRupees, formatIndianDate, formatIndianPhone, numberToHindiWords } from '../../utils/indianFormatters';
import { PaymentModal } from '../PaymentModal';
import { ReceiptModal } from '../ReceiptModal';
import { RentalAgreementSection } from '../agreement/RentalAgreementSection';
import { ShareButton } from '../common/ShareButton';

export const TenantDashboard: React.FC = () => {
  const {
    currentTenant,
    cycles,
    payments,
    rentIncreases,
    landlord,
    language,
    t,
    rentalAgreements,
  } = useRent();

  const [activeTab, setActiveTab] = useState<'overview' | 'agreement' | 'history'>('overview');
  const [isPayModalOpen, setIsPayModalOpen] = useState(false);
  const [selectedReceiptPayment, setSelectedReceiptPayment] = useState<PaymentRecord | null>(null);

  if (!currentTenant) {
    return (
      <div className="p-8 text-center bg-amber-50 rounded-3xl border border-amber-200 font-devanagari">
        <p className="text-slate-700">कोई किरायेदार प्रोफाइल चयनित नहीं है।</p>
      </div>
    );
  }

  // Get current tenant cycles (ordered latest first)
  const tenantCycles = cycles
    .filter((c) => c.tenantId === currentTenant.id)
    .sort((a, b) => b.month.localeCompare(a.month));

  const currentCycle = tenantCycles[0] || {
    id: `cycle_${currentTenant.id}_current`,
    tenantId: currentTenant.id,
    month: '2026-08',
    monthName: 'अगस्त 2026',
    totalDue: currentTenant.rentAmount,
    amountPaid: 0,
    balanceDue: currentTenant.rentAmount,
    dueDate: '05/08/2026',
    status: 'pending',
    payments: [],
  };

  const tenantPayments = payments.filter((p) => p.tenantId === currentTenant.id);

  const activeAgreement = rentalAgreements.find(
    (a) => a.tenantId === currentTenant.id || a.unitNumber === currentTenant.unitNumber
  ) || rentalAgreements[0];

  const isPaidInFull = currentCycle.balanceDue <= 0;
  const isPartial = currentCycle.amountPaid > 0 && currentCycle.balanceDue > 0;

  // Pre-generate rich Property & Payment Share Payload
  const rentDueSharePayload = {
    title: `${language === 'hi' ? 'किराया विवरण' : 'Rent Overview'} - ${currentTenant.unitNumber}`,
    text: `🏠 *${language === 'hi' ? 'मासिक किराया विवरण' : 'Monthly Rent Overview'} (${currentCycle.monthName})*\n\n` +
      `🏢 *${language === 'hi' ? 'परिसर' : 'Premises'}:* ${currentTenant.unitNumber}, ${currentTenant.propertyName}\n` +
      `👤 *${language === 'hi' ? 'किरायेदार' : 'Tenant'}:* ${currentTenant.name}\n` +
      `💰 *${language === 'hi' ? 'कुल देय किराया' : 'Total Rent Due'}:* ${formatIndianRupees(currentCycle.totalDue)}\n` +
      `✅ *${language === 'hi' ? 'भुगतान किया गया' : 'Amount Paid'}:* ${formatIndianRupees(currentCycle.amountPaid)}\n` +
      `⏳ *${language === 'hi' ? 'शेष बकाया' : 'Balance Due'}:* ${formatIndianRupees(currentCycle.balanceDue)}\n` +
      `📅 *${language === 'hi' ? 'अंतिम तिथि' : 'Due Date'}:* ${formatIndianDate(currentCycle.dueDate)}\n\n` +
      `UPI आईडी: ${landlord.bankDetails?.upiId || 'sharma.properties@okaxis'}`,
    whatsappText: `🏠 *${language === 'hi' ? 'मासिक किराया विवरण' : 'Monthly Rent Overview'} (${currentCycle.monthName})*\n\n` +
      `🏢 *${currentTenant.unitNumber}, ${currentTenant.propertyName}*\n` +
      `किरायेदार: *${currentTenant.name}*\n\n` +
      `💵 *कुल किराया:* ${formatIndianRupees(currentCycle.totalDue)}\n` +
      `✅ *जमा राशि:* ${formatIndianRupees(currentCycle.amountPaid)}\n` +
      `⏳ *शेष बकाया:* ${formatIndianRupees(currentCycle.balanceDue)}\n` +
      `📅 *अंतिम तिथि:* ${formatIndianDate(currentCycle.dueDate)}\n\n` +
      `⚡ UPI VPA: *${landlord.bankDetails?.upiId || 'sharma.properties@okaxis'}*`,
    documentType: 'property' as const,
  };

  return (
    <div className="space-y-6 font-devanagari animate-in fade-in duration-300">
      
      {/* Sub-Navigation Tabs: Overview vs Legal Agreement vs Payment History */}
      <div className="flex items-center gap-2 bg-amber-100/70 p-1.5 rounded-2xl border border-amber-200 max-w-md">
        <button
          onClick={() => setActiveTab('overview')}
          className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
            activeTab === 'overview'
              ? 'bg-amber-600 text-white shadow-sm'
              : 'text-slate-700 hover:text-amber-900'
          }`}
        >
          <Building2 className="w-3.5 h-3.5" />
          <span>{language === 'hi' ? 'किराया डैशबोर्ड' : 'Rent Overview'}</span>
        </button>

        <button
          onClick={() => setActiveTab('agreement')}
          className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
            activeTab === 'agreement'
              ? 'bg-amber-600 text-white shadow-sm'
              : 'text-slate-700 hover:text-amber-900'
          }`}
        >
          <FileText className="w-3.5 h-3.5" />
          <span>{language === 'hi' ? 'ई-स्टाम्प किरायानामा' : 'Rent Agreement'}</span>
        </button>

        <button
          onClick={() => setActiveTab('history')}
          className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
            activeTab === 'history'
              ? 'bg-amber-600 text-white shadow-sm'
              : 'text-slate-700 hover:text-amber-900'
          }`}
        >
          <Clock className="w-3.5 h-3.5" />
          <span>{language === 'hi' ? 'रसीदें व इतिहास' : 'History'}</span>
        </button>
      </div>

      {/* RENTAL AGREEMENT TAB */}
      {activeTab === 'agreement' && (
        <RentalAgreementSection />
      )}

      {/* OVERVIEW & HISTORY TABS */}
      {activeTab !== 'agreement' && (
        <>
          {/* Top Indian Cultural Hero Card */}
          <div className="bg-gradient-to-r from-amber-700 via-orange-600 to-amber-800 rounded-3xl p-6 sm:p-8 text-white shadow-xl relative overflow-hidden">
            <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="px-3 py-0.5 rounded-full bg-white/20 backdrop-blur-xs border border-white/30 text-xs font-bold text-amber-100 flex items-center gap-1">
                    <Building2 className="w-3 h-3 text-amber-200" />
                    {currentTenant.propertyName} · {currentTenant.unitNumber}
                  </span>
                  {activeAgreement?.isAadhaarSigned && (
                    <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/40 text-emerald-100 text-[10px] font-bold">
                      {language === 'hi' ? 'आधार e-Sign सत्यापित ✔' : 'Aadhaar e-Signed ✔'}
                    </span>
                  )}
                </div>
                <h1 className="text-2xl sm:text-3xl font-black font-heading-hindi tracking-tight">
                  {language === 'hi' ? `नमस्ते, ${currentTenant.name}` : `Namaste, ${currentTenant.name}`}
                </h1>
                <p className="text-xs sm:text-sm text-amber-100 mt-1 max-w-xl">
                  {language === 'hi'
                    ? 'आपका मासिक किराया, UPI भुगतान, 1₹ रेवेन्यू रसीदें और ई-स्टाम्प किरायानामा।'
                    : 'Your monthly rent overview, UPI payments, 1₹ revenue receipts, and e-Stamp lease.'}
                </p>
              </div>

              {/* Action Buttons: Pay Rent & Share */}
              <div className="flex flex-wrap items-center gap-3">
                <ShareButton
                  payload={rentDueSharePayload}
                  language={language}
                  variant="outline"
                  size="md"
                  label={language === 'hi' ? 'किराया विवरण शेयर करें' : 'Share Details'}
                />

                {currentCycle.balanceDue > 0 ? (
                  <button
                    id="tenant-pay-rent-btn"
                    onClick={() => setIsPayModalOpen(true)}
                    className="px-6 py-3 rounded-2xl bg-emerald-500 hover:bg-emerald-600 text-white font-black text-sm flex items-center justify-center gap-2 shadow-lg hover:shadow-xl transition-all active:scale-98 animate-pulse hover:animate-none"
                  >
                    <Zap className="w-4 h-4" />
                    <span>
                      {language === 'hi'
                        ? `किराया चुकाएं (${formatIndianRupees(currentCycle.balanceDue)})`
                        : `Pay Rent (${formatIndianRupees(currentCycle.balanceDue)})`}
                    </span>
                  </button>
                ) : (
                  <div className="flex items-center gap-2 bg-emerald-500/30 border border-emerald-400/40 px-4 py-2.5 rounded-2xl text-emerald-100 text-xs font-bold">
                    <CheckCircle2 className="w-4 h-4 text-emerald-300" />
                    <span>{language === 'hi' ? `${currentCycle.monthName} का किराया चुकता ✔` : 'Rent Paid in Full ✔'}</span>
                  </div>
                )}
              </div>
            </div>

            {/* Subtle decorative motif */}
            <div className="absolute -bottom-16 -right-16 w-64 h-64 rounded-full bg-white/5 blur-3xl pointer-events-none" />
          </div>

          {/* 3 High-Impact KPI Cards: Paid Amount, Balance Due, Next Due Date */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
            
            {/* Card 1: Paid Amount */}
            <div className="bg-white rounded-3xl p-6 border-2 border-amber-100 shadow-sm relative overflow-hidden">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  {language === 'hi' ? `जमा राशि (${currentCycle.monthName})` : `Paid Amount (${currentCycle.monthName})`}
                </span>
                <div className="w-10 h-10 rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center border border-emerald-200">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
              </div>
              <div className="text-3xl font-black text-slate-900 tracking-tight font-mono">
                {formatIndianRupees(currentCycle.amountPaid)}
              </div>
              <div className="mt-3 text-xs">
                {isPaidInFull ? (
                  <span className="text-emerald-700 font-bold flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" /> {language === 'hi' ? '100% किराया जमा' : '100% Rent Settled'}
                  </span>
                ) : isPartial ? (
                  <span className="text-amber-700 font-semibold">
                    {language === 'hi' ? 'आंशिक (किस्त) भुगतान प्राप्त' : 'Partial payment recorded'}
                  </span>
                ) : (
                  <span className="text-slate-500">
                    {language === 'hi' ? 'इस माह का भुगतान प्रतीक्षित' : 'Awaiting payment'}
                  </span>
                )}
              </div>
            </div>

            {/* Card 2: Balance Due */}
            <div className="bg-white rounded-3xl p-6 border-2 border-amber-100 shadow-sm relative overflow-hidden">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  {language === 'hi' ? 'शेष बकाया किराया' : 'Balance Due'}
                </span>
                <div
                  className={`w-10 h-10 rounded-2xl flex items-center justify-center border ${
                    currentCycle.balanceDue > 0
                      ? 'bg-orange-50 text-orange-700 border-orange-200'
                      : 'bg-emerald-50 text-emerald-700 border-emerald-200'
                  }`}
                >
                  <CreditCard className="w-5 h-5" />
                </div>
              </div>
              <div
                className={`text-3xl font-black tracking-tight font-mono ${
                  currentCycle.balanceDue > 0 ? 'text-orange-700' : 'text-emerald-700'
                }`}
              >
                {formatIndianRupees(currentCycle.balanceDue)}
              </div>
              <div className="mt-3 text-xs">
                {currentCycle.balanceDue > 0 ? (
                  <button
                    onClick={() => setIsPayModalOpen(true)}
                    className="text-amber-700 hover:text-orange-800 font-bold flex items-center gap-1"
                  >
                    {language === 'hi' ? 'UPI से अभी भुगतान करें →' : 'Pay now via UPI →'}
                  </button>
                ) : (
                  <span className="text-emerald-700 font-bold flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" /> {language === 'hi' ? 'शून्य बकाया' : 'Zero balance'}
                  </span>
                )}
              </div>
            </div>

            {/* Card 3: Next Due Date */}
            <div className="bg-white rounded-3xl p-6 border-2 border-amber-100 shadow-sm relative overflow-hidden">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  {language === 'hi' ? 'अंतिम देय तिथि' : 'Next Due Date'}
                </span>
                <div className="w-10 h-10 rounded-2xl bg-amber-50 text-amber-800 flex items-center justify-center border border-amber-200">
                  <Calendar className="w-5 h-5" />
                </div>
              </div>
              <div className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight font-mono">
                {formatIndianDate(currentCycle.dueDate)}
              </div>
              <div className="mt-3 flex items-center gap-1.5 text-xs text-slate-500">
                <Clock className="w-3.5 h-3.5 text-amber-700" />
                <span>{language === 'hi' ? `प्रत्येक माह की ${currentTenant.dueDay} तारीख को देय` : `Due on ${currentTenant.dueDay}th of each month`}</span>
              </div>
            </div>

          </div>

          {/* Quick UPI & Bank Wire Banner */}
          <div className="bg-white rounded-3xl p-6 border-2 border-amber-100 shadow-sm space-y-4">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <div>
                <h3 className="font-bold text-slate-900 text-base font-heading-hindi">
                  {language === 'hi' ? 'त्वरित UPI एवं बैंक भुगतान विकल्प' : 'Quick UPI & Bank Payment Options'}
                </h3>
                <p className="text-xs text-slate-500">
                  {language === 'hi'
                    ? 'बिना किसी अतिरिक्त शुल्क के सीधे Google Pay, PhonePe, Paytm अथवा बैंक NEFT द्वारा भुगतान करें।'
                    : 'Pay directly with zero fees using GPay, PhonePe, Paytm, or Bank NEFT.'}
                </p>
              </div>
              <button
                onClick={() => setIsPayModalOpen(true)}
                className="px-4 py-2 rounded-2xl bg-amber-950 hover:bg-slate-900 text-white font-bold text-xs flex items-center gap-1.5 transition-all shadow-sm"
              >
                <QrCode className="w-3.5 h-3.5 text-amber-300" />
                <span>{language === 'hi' ? 'QR कोड व UPI खोलें' : 'Scan UPI QR'}</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
              
              {/* UPI Card */}
              <div className="p-4 rounded-2xl bg-amber-50/50 border border-amber-200/80 flex items-center justify-between">
                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                    {language === 'hi' ? 'मकान-मालिक की UPI आईडी' : 'Landlord UPI VPA'}
                  </p>
                  <p className="text-xs font-mono font-bold text-slate-900 mt-0.5">{landlord.bankDetails?.upiId || 'sharma.properties@okaxis'}</p>
                  <p className="text-[11px] text-emerald-800 mt-1 font-semibold">GPay, PhonePe, Paytm, BHIM</p>
                </div>
                <button
                  onClick={() => setIsPayModalOpen(true)}
                  className="px-3.5 py-2 rounded-xl bg-white border border-amber-200 hover:border-amber-400 text-xs font-bold text-amber-900 shadow-2xs transition-all"
                >
                  {language === 'hi' ? 'पेमेंट करें' : 'Pay'}
                </button>
              </div>

              {/* Bank Card */}
              <div className="p-4 rounded-2xl bg-amber-50/50 border border-amber-200/80 flex items-center justify-between">
                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                    {language === 'hi' ? 'बैंक खाता (NEFT / IMPS)' : 'Bank Transfer'}
                  </p>
                  <p className="text-xs font-bold text-slate-900 mt-0.5">{landlord.bankDetails?.bankName || 'Axis Bank'}</p>
                  <p className="text-[11px] text-slate-600 font-mono">IFSC: {landlord.bankDetails?.ifscCode || 'UTIB0001234'}</p>
                </div>
                <button
                  onClick={() => setIsPayModalOpen(true)}
                  className="px-3.5 py-2 rounded-xl bg-white border border-amber-200 hover:border-amber-400 text-xs font-bold text-amber-900 shadow-2xs transition-all"
                >
                  {language === 'hi' ? 'खाता विवरण' : 'Details'}
                </button>
              </div>

            </div>
          </div>

          {/* Payment History & Downloadable Verified Receipts with 1₹ Revenue Stamp */}
          <div className="bg-white rounded-3xl p-6 border-2 border-amber-100 shadow-sm space-y-4">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <div>
                <h3 className="font-bold text-slate-900 text-base font-heading-hindi">
                  {language === 'hi' ? 'भुगतान इतिहास एवं HRA किराया रसीदें' : 'Payment History & HRA Rent Receipts'}
                </h3>
                <p className="text-xs text-slate-500">
                  {language === 'hi'
                    ? '1₹ रेवेन्यू स्टाम्प युक्त आधिकारिक रसीदें (HRA टैक्स क्लेम धारा 10(13A) हेतु 100% मान्य)'
                    : '1₹ revenue stamped receipts valid for HRA tax exemption filings under Sec 10(13A)'}
                </p>
              </div>
            </div>

            {tenantPayments.length === 0 ? (
              <div className="py-8 text-center text-xs text-slate-400">
                {language === 'hi' ? 'अभी तक कोई भुगतान दर्ज नहीं हुआ है।' : 'No payments recorded yet.'}
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-xs text-left">
                  <thead>
                    <tr className="border-b-2 border-amber-100 text-slate-500 font-bold">
                      <th className="py-3 px-3">{language === 'hi' ? 'रसीद संख्या' : 'Receipt No'}</th>
                      <th className="py-3 px-3">{language === 'hi' ? 'दिनांक' : 'Date'}</th>
                      <th className="py-3 px-3">{language === 'hi' ? 'राशि' : 'Amount'}</th>
                      <th className="py-3 px-3">{language === 'hi' ? 'माध्यम' : 'Method'}</th>
                      <th className="py-3 px-3">{language === 'hi' ? 'रेफरेंस / UTR' : 'UTR Ref'}</th>
                      <th className="py-3 px-3 text-right">{language === 'hi' ? 'कार्यवाही' : 'Actions'}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {tenantPayments.map((payment) => (
                      <tr key={payment.id} className="hover:bg-amber-50/40 transition-colors">
                        <td className="py-3.5 px-3 font-bold text-slate-900 font-mono">
                          {payment.receiptNumber}
                        </td>
                        <td className="py-3.5 px-3 text-slate-600 font-mono">
                          {formatIndianDate(payment.paymentDate)}
                        </td>
                        <td className="py-3.5 px-3 font-black text-emerald-700 font-mono text-sm">
                          {formatIndianRupees(payment.amount)}
                        </td>
                        <td className="py-3.5 px-3">
                          <span className="uppercase px-2.5 py-1 rounded-lg bg-amber-50 border border-amber-200 text-amber-900 text-[10px] font-bold font-mono">
                            {payment.paymentMethod}
                          </span>
                        </td>
                        <td className="py-3.5 px-3 text-slate-600 font-mono text-[11px]">
                          {payment.transactionRef}
                        </td>
                        <td className="py-3.5 px-3 text-right">
                          <div className="flex items-center justify-end gap-2">
                            
                            {/* Direct Share on WhatsApp */}
                            <ShareButton
                              payload={{
                                title: `Rent Receipt #${payment.receiptNumber}`,
                                text: `Receipt #${payment.receiptNumber} for ${formatIndianRupees(payment.amount)} on ${formatIndianDate(payment.paymentDate)}`,
                                whatsappText: `🧾 *किराया रसीद #${payment.receiptNumber}*\nराशि: ${formatIndianRupees(payment.amount)}\nदिनांक: ${formatIndianDate(payment.paymentDate)}\nमकान-मालिक: ${landlord.name}\nकिरायेदार: ${currentTenant.name}`,
                                documentType: 'receipt',
                              }}
                              language={language}
                              variant="ghost"
                              size="sm"
                            />

                            <button
                              onClick={() => setSelectedReceiptPayment(payment)}
                              className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-amber-950 hover:bg-slate-900 text-white font-bold text-xs transition-colors shadow-2xs"
                              title="Preview Official Stamped Receipt"
                            >
                              <Eye className="w-3.5 h-3.5 text-amber-300" />
                              <span>{language === 'hi' ? 'रसीद देखें' : 'View'}</span>
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* Landlord Contact Info */}
          <div className="bg-[#FFFDF9] rounded-3xl p-6 border-2 border-amber-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h4 className="font-bold text-amber-950 text-xs uppercase tracking-wider">
                {language === 'hi' ? 'मकान-मालिक एवं कार्यालय संपर्क' : 'Landlord Contact'}
              </h4>
              <p className="text-sm font-bold text-slate-900 mt-1">
                {landlord.businessName} · श्री {landlord.name}
              </p>
              <div className="flex flex-wrap items-center gap-4 text-xs text-slate-600 mt-1">
                <a href={`tel:${landlord.phone}`} className="flex items-center gap-1 hover:text-amber-800 font-mono font-bold">
                  <Phone className="w-3.5 h-3.5 text-amber-600" /> {formatIndianPhone(landlord.phone)}
                </a>
                <span className="flex items-center gap-1">
                  <Mail className="w-3.5 h-3.5 text-amber-600" /> {landlord.email}
                </span>
              </div>
            </div>

            <div className="text-xs text-slate-600 bg-white px-4 py-2.5 rounded-2xl border border-amber-200">
              <p className="font-bold text-amber-900">{language === 'hi' ? 'अनुबंध अवधि (11 माह):' : 'Lease Period:'}</p>
              <p className="font-mono">{formatIndianDate(currentTenant.leaseStart)} से {formatIndianDate(currentTenant.leaseEnd)}</p>
            </div>
          </div>
        </>
      )}

      {/* Payment Modal */}
      {isPayModalOpen && (
        <PaymentModal
          isOpen={isPayModalOpen}
          onClose={() => setIsPayModalOpen(false)}
          cycle={currentCycle}
          tenant={currentTenant}
          onPaymentSuccess={(newPayment) => {
            setSelectedReceiptPayment(newPayment);
          }}
        />
      )}

      {/* Receipt Modal */}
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
