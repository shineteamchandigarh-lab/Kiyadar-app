import React, { useState } from 'react';
import {
  Building2,
  User,
  Shield,
  ShieldCheck,
  CreditCard,
  FileText,
  Sparkles,
  Phone,
  ArrowRight,
  CheckCircle2,
  QrCode,
  Stamp,
  Lock,
  Headphones,
  TrendingUp,
  Award,
  Globe,
  ExternalLink,
  ChevronRight,
  Download,
  Share2,
  Smartphone,
  Eye,
  Check,
  Search,
  Zap,
  Landmark,
  Layers,
  Clock,
  Briefcase,
  HeartHandshake,
  Home,
  Receipt,
  BadgeCheck,
} from 'lucide-react';
import { useRent } from '../../context/RentContext';
import { formatIndianRupees, formatIndianPhone, formatIndianDate } from '../../utils/indianFormatters';
import { PaymentModal } from '../PaymentModal';
import { ReceiptModal } from '../ReceiptModal';
import { ShareButton } from '../common/ShareButton';
import { TrustIllustration } from './TrustIllustration';

interface FrontScreenProps {
  onEnterPortal: (role: 'landlord' | 'tenant' | 'customer_care' | 'super_admin', subTab?: string) => void;
  onOpenLoginModal: () => void;
}

export const FrontScreen: React.FC<FrontScreenProps> = ({
  onEnterPortal,
  onOpenLoginModal,
}) => {
  const {
    landlord,
    tenants,
    cycles,
    payments,
    rentalAgreements,
    language,
    setLanguage,
    t,
    superAdminRegisteredMobile,
  } = useRent();

  // Interactive quick verification widget state
  const [searchVerifyCode, setSearchVerifyCode] = useState('');
  const [verifyResult, setVerifyResult] = useState<{
    found: boolean;
    type?: 'agreement' | 'receipt' | 'tenant';
    data?: any;
    message?: string;
  } | null>(null);

  // Quick receipt preview modal state
  const [quickReceiptPay, setQuickReceiptPay] = useState<any>(null);

  const activeAgreementsCount = rentalAgreements.filter((a) => a.status === 'active' || a.isAadhaarSigned).length;
  const sampleTenant = tenants[0];

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    const query = searchVerifyCode.trim().toLowerCase();
    if (!query) return;

    // Search in agreements
    const matchedAgr = rentalAgreements.find(
      (a) =>
        a.eStampCertificateNumber.toLowerCase().includes(query) ||
        a.id.toLowerCase().includes(query) ||
        a.tenantName.toLowerCase().includes(query)
    );

    if (matchedAgr) {
      setVerifyResult({
        found: true,
        type: 'agreement',
        data: matchedAgr,
        message: language === 'hi'
          ? `मान्य ई-स्टाम्प किरायानामा प्रमाणपत्र पाया गया (#${matchedAgr.eStampCertificateNumber})`
          : `Valid Legal e-Stamp Lease Certificate Found (#${matchedAgr.eStampCertificateNumber})`,
      });
      return;
    }

    // Search in receipts / payments
    const matchedPay = payments.find(
      (p) =>
        p.receiptNumber.toLowerCase().includes(query) ||
        p.transactionRef.toLowerCase().includes(query)
    );

    if (matchedPay) {
      setVerifyResult({
        found: true,
        type: 'receipt',
        data: matchedPay,
        message: language === 'hi'
          ? `वैध 1₹ रेवेन्यू स्टाम्प HRA रसीद पायी गयी (#${matchedPay.receiptNumber})`
          : `Verified Official HRA Rent Receipt (#${matchedPay.receiptNumber})`,
      });
      return;
    }

    setVerifyResult({
      found: false,
      message: language === 'hi'
        ? 'प्रमाणपत्र या रसीद संख्या नहीं मिली। कृपया पुनः जांचें।'
        : 'Record not found in the verified registry. Please check the code.',
    });
  };

  // Indian Kirayadar Share payload
  const kirayadarSharePayload = {
    title: 'किरायदार (Kirayadar) - भारत का विश्वसनीय रेंट मैनेजमेंट ऐप',
    text: `🏠 *किरायदार (Kirayadar)*\n` +
      `_मकान मालिक एवं किरायेदार का विश्वसनीय साथी_\n` +
      `Powered by Summi Gambhir Corporation\n\n` +
      `🤝 विश्वास, पारदर्शिता एवं कानूनी सुरक्षा का संगम:\n` +
      `📜 100% वैध 11-माह ई-स्टाम्प किरायानामा (Aadhaar e-Sign)\n` +
      `⚡ 0% शुल्क UPI डायरेक्ट रेंट कलेक्शन\n` +
      `🧾 1₹ रेवेन्यू स्टाम्प HRA टैक्स रसीदें\n` +
      `📞 कस्टमर केयर 24x7: +91 9872722722`,
    whatsappText: `🏠 *किरायदार (Kirayadar)*\n` +
      `_मकान मालिक एवं किरायेदार का विश्वसनीय साथी_\n` +
      `Powered by Summi Gambhir Corporation\n\n` +
      `🤝 Trust, Safety & Mutual Respect for Landlords & Tenants:\n` +
      `📜 100% Legal e-Stamp Tenancy Lease (Aadhaar OTP)\n` +
      `⚡ Instant Zero-Fee UPI & Bank Payments\n` +
      `🧾 Official 1₹ Stamped HRA Tax Receipts\n` +
      `📞 Helpline: +91 9872722722`,
    documentType: 'other' as const,
  };

  return (
    <div className="w-full space-y-8 font-devanagari animate-in fade-in duration-500 pb-16">
      
      {/* ========================================================================= */}
      {/* 1. TOP PROMINENT BRANDING: 'किरायदार' WITH HOUSE ICON & INDIAN PALETTE     */}
      {/* ========================================================================= */}
      <section className="text-center space-y-3 pt-2">
        
        {/* Subtle Indian Cultural Top Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-orange-500/10 via-amber-500/10 to-emerald-500/10 border border-amber-300/80 shadow-xs">
          <span className="w-2 h-2 rounded-full bg-[#FF9933]" />
          <span className="text-[11px] sm:text-xs font-bold text-amber-900 tracking-wider">
            🇮🇳 {language === 'hi' ? 'विश्वास, पारदर्शिता एवं कानूनी सुरक्षा का प्रतीक' : 'Trust, Transparency & Legal Safety for India'}
          </span>
          <span className="w-2 h-2 rounded-full bg-[#138808]" />
        </div>

        {/* PROMINENT APP NAME: 'किरायदार' WITH STYLISH HOUSE ICON */}
        <div className="flex items-center justify-center gap-3 sm:gap-4">
          
          {/* Stylish Modern House Icon with Indian Palette Gradient */}
          <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-3xl bg-gradient-to-br from-[#FF9933] via-[#EA580C] to-[#1E3A8A] p-[2.5px] shadow-xl hover:scale-105 transition-transform flex items-center justify-center">
            <div className="w-full h-full bg-[#0A192F] rounded-[22px] flex items-center justify-center">
              <Home className="w-6 h-6 sm:w-8 sm:h-8 text-[#FF9933] drop-shadow-md" />
            </div>
          </div>

          <div className="text-left">
            <div className="flex items-center gap-2">
              <h1
                id="app-title-kirayadar"
                className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight text-slate-900 font-heading-hindi leading-none"
                style={{
                  textShadow: '0 2px 10px rgba(234, 88, 12, 0.15)',
                }}
              >
                <span className="bg-gradient-to-r from-[#EA580C] via-[#B45309] to-[#1E3A8A] bg-clip-text text-transparent">
                  किरायदार
                </span>
              </h1>
              <span className="hidden sm:inline-block px-2.5 py-0.5 rounded-lg bg-emerald-100 text-emerald-800 border border-emerald-300 text-xs font-mono font-bold">
                Kirayadar
              </span>
            </div>
            
            <p className="text-xs sm:text-sm font-semibold text-slate-600 tracking-wide mt-0.5">
              {language === 'hi'
                ? 'मकान मालिक एवं किरायेदार का विश्वसनीय डिजिटल रेंट साथी'
                : 'Smart Rental Management & e-Stamp Tenancy Platform'}
            </p>
          </div>

        </div>

        {/* Corporate Endorsement */}
        <p className="text-[11px] sm:text-xs font-medium text-amber-800/90 font-serif italic">
          Powered by Summi Gambhir Corporation · 24x7 Helpline: +91 9872722722
        </p>

      </section>


      {/* ========================================================================= */}
      {/* 2. WARM, FRIENDLY & PROFESSIONAL 3D / VECTOR TRUST ILLUSTRATION           */}
      {/* ========================================================================= */}
      <section className="w-full">
        <TrustIllustration language={language} />
      </section>


      {/* ========================================================================= */}
      {/* 3. FOUR CORE PILLARS OF TRUST (SAFFRON, WHITE, GREEN & BLUE PALETTE)      */}
      {/* ========================================================================= */}
      <section className="space-y-4">
        
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 px-1">
          <div>
            <h2 className="text-xl sm:text-2xl font-black text-slate-900 font-sans tracking-tight">
              {language === 'hi' ? 'पारस्परिक विश्वास एवं सेवा केंद्र' : 'Trust, Safety & Direct Portals'}
            </h2>
            <p className="text-xs text-slate-600">
              {language === 'hi'
                ? 'मकान-मालिक और किरायेदार दोनों के अधिकारों की 100% सुरक्षा'
                : 'Balanced, transparent, and legal rental workflows for both parties'}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-[11px] font-bold text-emerald-800 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full">
              🛡️ 100% Legal & Safe
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          
          {/* Card 1: Landlord Portal (Saffron Accent) */}
          <div
            onClick={() => onEnterPortal('landlord')}
            className="group cursor-pointer rounded-3xl bg-white p-6 border-2 border-orange-200 hover:border-orange-500 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-orange-100/70 to-transparent rounded-bl-full pointer-events-none" />
            <div>
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-orange-500 to-amber-600 text-white flex items-center justify-center mb-4 shadow-md group-hover:scale-110 transition-transform">
                <Building2 className="w-6 h-6" />
              </div>
              <div className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-orange-700 mb-1">
                <span>{language === 'hi' ? 'मकान मालिक पोर्टल' : 'Landlord Suite'}</span>
              </div>
              <h3 className="text-lg font-bold text-slate-900 group-hover:text-orange-950 transition-colors">
                {language === 'hi' ? 'मकान-मालिक हब' : 'Landlord Portal'}
              </h3>
              <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                {language === 'hi'
                  ? 'समय पर बैंक/UPI में किराया संग्रह, फ्लैट ट्रैकर एवं स्वचालित 10% नोटिस वृद्धि प्रबंधन।'
                  : 'Track monthly collections, automated 10% increment notices, and verified tenant profiles.'}
              </p>
            </div>

            <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-orange-700">
              <span>{language === 'hi' ? 'पोर्टल में प्रवेश करें' : 'Open Landlord Hub'}</span>
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>

          {/* Card 2: Tenant Portal (Green Accent) */}
          <div
            onClick={() => onEnterPortal('tenant')}
            className="group cursor-pointer rounded-3xl bg-white p-6 border-2 border-emerald-200 hover:border-emerald-500 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-emerald-100/70 to-transparent rounded-bl-full pointer-events-none" />
            <div>
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-emerald-600 to-teal-700 text-white flex items-center justify-center mb-4 shadow-md group-hover:scale-110 transition-transform">
                <User className="w-6 h-6" />
              </div>
              <div className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-emerald-800 mb-1">
                <span>{language === 'hi' ? 'किरायेदार वॉलेट' : 'Tenant Gateway'}</span>
              </div>
              <h3 className="text-lg font-bold text-slate-900 group-hover:text-emerald-950 transition-colors">
                {language === 'hi' ? 'किरायेदार मोबाइल गेटवे' : 'Tenant Mobile Hub'}
              </h3>
              <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                {language === 'hi'
                  ? 'GPay / PhonePe / Paytm से 0% शुल्क पर त्वरित भुगतान, 1₹ HRA रसीद एवं ई-स्टाम्प डाउनलोड।'
                  : 'Zero-fee monthly UPI settlement, instant ₹1 stamped HRA tax receipts, and lease access.'}
              </p>
            </div>

            <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-emerald-700">
              <span>{language === 'hi' ? 'किराया भुगतान करें' : 'Pay & Download'}</span>
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>

          {/* Card 3: e-Stamp Lease Generator (Deep Blue Accent) */}
          <div
            onClick={() => onEnterPortal('landlord', 'agreement')}
            className="group cursor-pointer rounded-3xl bg-white p-6 border-2 border-blue-200 hover:border-blue-500 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-blue-100/70 to-transparent rounded-bl-full pointer-events-none" />
            <div>
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#0A192F] to-[#1E3A8A] text-[#F3E5AB] flex items-center justify-center mb-4 shadow-md group-hover:scale-110 transition-transform">
                <Stamp className="w-6 h-6 text-[#FF9933]" />
              </div>
              <div className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-blue-900 mb-1">
                <span>{language === 'hi' ? 'कानूनी अनुबंध' : 'Legal e-Stamp'}</span>
              </div>
              <h3 className="text-lg font-bold text-slate-900 group-hover:text-blue-950 transition-colors">
                {language === 'hi' ? '11-माह ई-स्टाम्प किरायानामा' : '11-Month e-Stamp Lease'}
              </h3>
              <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                {language === 'hi'
                  ? 'भारतीय स्टाम्प अधिनियम 1899 के अंतर्गत SHCIL ई-स्टाम्प, आधार OTP ई-साइन एवं व्हाट्सएप शेयरिंग।'
                  : 'SHCIL compliant digital tenancy contract with Aadhaar OTP e-Sign and multi-channel sharing.'}
              </p>
            </div>

            <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-blue-800">
              <span>{language === 'hi' ? 'अनुबंध बनाएं' : 'Create Lease'}</span>
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>

          {/* Card 4: Customer Care & Concierge (Purple Accent) */}
          <div
            onClick={() => onEnterPortal('customer_care')}
            className="group cursor-pointer rounded-3xl bg-white p-6 border-2 border-purple-200 hover:border-purple-500 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-purple-100/70 to-transparent rounded-bl-full pointer-events-none" />
            <div>
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-purple-700 to-indigo-900 text-purple-200 flex items-center justify-center mb-4 shadow-md group-hover:scale-110 transition-transform">
                <Headphones className="w-6 h-6" />
              </div>
              <div className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-purple-900 mb-1">
                <span>{language === 'hi' ? '24x7 हेल्पलाइन' : '24x7 Support'}</span>
              </div>
              <h3 className="text-lg font-bold text-slate-900 group-hover:text-purple-950 transition-colors">
                {language === 'hi' ? 'कस्टमर केयर व सहायता' : 'Customer Concierge'}
              </h3>
              <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                {language === 'hi'
                  ? 'विवाद समाधान, स्टाम्प ड्यूटी परामर्श एवं वरिष्ठ अधिकारियों द्वारा तत्काल 24x7 फोन सहायता।'
                  : 'Dispute arbitration, stamp duty queries, UPI reconciliation, and dedicated concierge.'}
              </p>
            </div>

            <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-purple-800">
              <span>{language === 'hi' ? 'सहायता प्राप्त करें' : 'Get Assistance'}</span>
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>

        </div>
      </section>


      {/* ========================================================================= */}
      {/* 4. REAL-TIME SEARCH & CERTIFICATE VERIFICATION WIDGET                      */}
      {/* ========================================================================= */}
      <section className="bg-white rounded-3xl p-6 sm:p-8 border-2 border-amber-200 shadow-md">
        <div className="max-w-3xl mx-auto space-y-4">
          
          <div className="text-center space-y-1">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 text-amber-900 text-xs font-bold border border-amber-200">
              <ShieldCheck className="w-3.5 h-3.5 text-amber-600" />
              <span>{language === 'hi' ? 'किरायदार अधिकृत सत्यापन रजिस्ट्री' : 'Kirayadar Official Registry Verification'}</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-black text-slate-900 font-sans">
              {language === 'hi' ? 'ई-स्टाम्प किरायानामा या HRA रसीद सत्यापित करें' : 'Authenticate e-Stamp Lease or HRA Receipt'}
            </h3>
            <p className="text-xs text-slate-500">
              {language === 'hi'
                ? 'ई-स्टाम्प प्रमाणपत्र संख्या (उदा. IN-DL98727227228912Z) या रसीद कोड दर्ज करके जांचें।'
                : 'Enter your 16-digit e-Stamp number or receipt reference code to verify validity.'}
            </p>
          </div>

          <form onSubmit={handleVerify} className="flex flex-col sm:flex-row items-center gap-2 pt-2">
            <div className="relative flex-1 w-full">
              <Search className="w-4 h-4 text-slate-400 absolute left-4 top-3.5" />
              <input
                type="text"
                value={searchVerifyCode}
                onChange={(e) => setSearchVerifyCode(e.target.value)}
                placeholder={
                  language === 'hi'
                    ? 'ई-स्टाम्प नं. (उदा. IN-DL98727227228912Z) या रसीद नं.'
                    : 'e-Stamp Certificate No. or Receipt No. (e.g. IN-DL98727227228912Z)'
                }
                className="w-full pl-11 pr-4 py-3 rounded-2xl border-2 border-slate-200 focus:border-amber-500 text-xs font-mono font-bold bg-slate-50/50 focus:bg-white focus:outline-hidden transition-all"
              />
            </div>
            <button
              type="submit"
              className="w-full sm:w-auto px-6 py-3 rounded-2xl bg-[#0A192F] hover:bg-slate-900 text-white font-bold text-xs shadow-md transition-all whitespace-nowrap flex items-center justify-center gap-2"
            >
              <ShieldCheck className="w-4 h-4 text-[#FF9933]" />
              <span>{language === 'hi' ? 'सत्यापित करें' : 'Verify Registry'}</span>
            </button>
          </form>

          {/* Quick sample chips */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-1 text-[11px] text-slate-500">
            <span>{language === 'hi' ? 'त्वरित डेमो परीक्षण:' : 'Quick Demo Test:'}</span>
            <button
              type="button"
              onClick={() => {
                setSearchVerifyCode('IN-DL98727227228912Z');
                setVerifyResult({
                  found: true,
                  type: 'agreement',
                  data: rentalAgreements[0],
                  message: 'मान्य ई-स्टाम्प किरायानामा प्रमाणपत्र पाया गया (#IN-DL98727227228912Z)',
                });
              }}
              className="px-2.5 py-1 rounded-lg bg-amber-50 hover:bg-amber-100 text-amber-900 font-mono font-bold border border-amber-200"
            >
              IN-DL98727227228912Z
            </button>
            <button
              type="button"
              onClick={() => {
                setSearchVerifyCode('REC-2026-08101');
                setVerifyResult({
                  found: true,
                  type: 'receipt',
                  data: payments[0],
                  message: 'वैध 1₹ रेवेन्यू स्टाम्प HRA रसीद पायी गयी (#REC-2026-08101)',
                });
              }}
              className="px-2.5 py-1 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-900 font-mono font-bold border border-emerald-200"
            >
              REC-2026-08101
            </button>
          </div>

          {/* Verification Results Panel */}
          {verifyResult && (
            <div
              className={`p-4 sm:p-5 rounded-2xl border-2 animate-in slide-in-from-top-2 ${
                verifyResult.found
                  ? 'bg-emerald-50/80 border-emerald-300 text-emerald-950'
                  : 'bg-rose-50 border-rose-300 text-rose-950'
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-2.5">
                  {verifyResult.found ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  ) : (
                    <Shield className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
                  )}
                  <div>
                    <h4 className="font-bold text-xs sm:text-sm">{verifyResult.message}</h4>
                    {verifyResult.found && verifyResult.data && (
                      <div className="mt-2 text-xs space-y-1 font-mono text-slate-700">
                        {verifyResult.type === 'agreement' ? (
                          <>
                            <p><strong>परिसर / Premises:</strong> {verifyResult.data.unitNumber}, {verifyResult.data.propertyAddress}</p>
                            <p><strong>मकान-मालिक / Landlord:</strong> {verifyResult.data.landlordName}</p>
                            <p><strong>किरायेदार / Tenant:</strong> {verifyResult.data.tenantName}</p>
                            <p><strong>आधार सत्यापन / Status:</strong> {verifyResult.data.isAadhaarSigned ? 'Aadhaar e-Signed ✔' : 'Pending Signature'}</p>
                          </>
                        ) : (
                          <>
                            <p><strong>राशि / Amount:</strong> {formatIndianRupees(verifyResult.data.amount)}</p>
                            <p><strong>भुगतान माध्यम / Method:</strong> {verifyResult.data.paymentMethod.toUpperCase()}</p>
                            <p><strong>रेफरेंस / UTR:</strong> {verifyResult.data.transactionRef}</p>
                            <p><strong>दिनांक / Date:</strong> {formatIndianDate(verifyResult.data.paymentDate)}</p>
                          </>
                        )}
                      </div>
                    )}
                  </div>
                </div>

                {verifyResult.found && (
                  <button
                    onClick={() => {
                      if (verifyResult.type === 'agreement') {
                        onEnterPortal('landlord', 'agreement');
                      } else {
                        setQuickReceiptPay(verifyResult.data);
                      }
                    }}
                    className="px-3.5 py-1.5 rounded-xl bg-slate-900 text-white font-bold text-xs shadow-xs hover:bg-slate-800 transition-all shrink-0"
                  >
                    {language === 'hi' ? 'पूर्ण देखें' : 'View Full'}
                  </button>
                )}
              </div>
            </div>
          )}

        </div>
      </section>


      {/* ========================================================================= */}
      {/* 5. 24x7 CUSTOMER CONCIERGE & ENTERPRISE CONTACT BANNER                     */}
      {/* ========================================================================= */}
      <section className="bg-gradient-to-r from-orange-50 via-white to-emerald-50 rounded-3xl p-6 sm:p-8 border-2 border-amber-300 shadow-xs flex flex-col md:flex-row items-center justify-between gap-6">
        
        <div className="space-y-2 text-center md:text-left">
          <div className="flex items-center justify-center md:justify-start gap-2">
            <div className="w-8 h-8 rounded-xl bg-orange-600 text-white flex items-center justify-center shadow-xs">
              <Headphones className="w-4 h-4" />
            </div>
            <span className="text-xs font-bold uppercase tracking-wider text-orange-950">
              किरायदार 24x7 कस्टमर केयर डेस्क
            </span>
          </div>
          <h3 className="text-xl sm:text-2xl font-black text-slate-900 font-sans">
            {language === 'hi' ? 'समर्पित कानूनी सहायता एवं विवाद समाधान' : 'Dedicated Tenancy Concierge & Legal Help'}
          </h3>
          <p className="text-xs text-slate-600 max-w-xl">
            {language === 'hi'
              ? 'रेंट एग्रीमेंट ड्राफ्टिंग, स्टाम्प ड्यूटी गणना, UPI रिफंड एवं किरायेदार-मालिक समन्वय हेतु सीधे हमारे अधिकारियों से संपर्क करें।'
              : 'Direct hotline for lease drafting, stamp duty disputes, UPI payment settlements, and tenancy queries.'}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
          <a
            href="tel:9872722722"
            className="px-5 py-3 rounded-2xl bg-[#0A192F] hover:bg-slate-900 text-white font-mono font-bold text-xs sm:text-sm flex items-center gap-2 shadow-md transition-all"
          >
            <Phone className="w-4 h-4 text-[#FF9933]" />
            <span>+91 9872722722</span>
          </a>

          <ShareButton
            payload={kirayadarSharePayload}
            language={language}
            variant="outline"
            size="md"
            label={language === 'hi' ? 'ऐप शेयर करें' : 'Share App'}
          />
        </div>
      </section>

      {/* Quick Receipt Modal */}
      {quickReceiptPay && (
        <ReceiptModal
          isOpen={!!quickReceiptPay}
          onClose={() => setQuickReceiptPay(null)}
          payment={quickReceiptPay}
        />
      )}

    </div>
  );
};
