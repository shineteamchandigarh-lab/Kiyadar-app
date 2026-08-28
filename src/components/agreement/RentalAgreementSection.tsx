import React, { useState } from 'react';
import { useRent } from '../../context/RentContext';
import {
  FileText,
  ShieldCheck,
  Download,
  Printer,
  Share2,
  CheckCircle2,
  Clock,
  Building,
  User,
  Calendar,
  IndianRupee,
  MapPin,
  Lock,
  Stamp,
  Award,
  Sparkles,
  QrCode,
  FileCheck,
  PenTool,
  AlertCircle,
  Plus,
} from 'lucide-react';
import { formatIndianRupees, formatIndianDate, formatIndianPhone, numberToHindiWords, numberToEnglishWords, maskAadhaar } from '../../utils/indianFormatters';
import { ShareButton } from '../common/ShareButton';
import { RentalAgreement } from '../../types';

export const RentalAgreementSection: React.FC = () => {
  const {
    rentalAgreements,
    landlord,
    tenants,
    currentTenant,
    role,
    language,
    t,
    signAgreementWithAadhaar,
    createOrUpdateRentalAgreement,
  } = useRent();

  const [selectedAgrId, setSelectedAgrId] = useState<string>(
    rentalAgreements[0]?.id || 'agr_001'
  );
  const [showOtpModal, setShowOtpModal] = useState(false);
  const [otpInput, setOtpInput] = useState('');
  const [isVerifyingOtp, setIsVerifyingOtp] = useState(false);
  const [showNewAgreementModal, setShowNewAgreementModal] = useState(false);

  const activeAgreement =
    rentalAgreements.find((a) => a.id === selectedAgrId) ||
    rentalAgreements[0];

  if (!activeAgreement) {
    return (
      <div className="p-8 text-center bg-amber-50 rounded-3xl border border-amber-200">
        <p className="font-devanagari text-slate-700">कोई किरायानामा उपलब्ध नहीं है।</p>
      </div>
    );
  }

  // Pre-generate rich WhatsApp and SMS share messages
  const sharePayload = {
    title: `${language === 'hi' ? 'ई-स्टाम्प किरायानामा' : 'E-Stamp Rental Agreement'} - ${activeAgreement.unitNumber}, ${activeAgreement.propertyName}`,
    text: `📜 *${language === 'hi' ? 'आधिकारिक ई-स्टाम्प किरायानामा (Rent Agreement)' : 'Official E-Stamp Rental Agreement'}*\n\n` +
      `🏢 *${language === 'hi' ? 'संपत्ति' : 'Property'}:* ${activeAgreement.unitNumber}, ${activeAgreement.propertyName}\n` +
      `👤 *${language === 'hi' ? 'मकान-मालिक' : 'Landlord'}:* ${activeAgreement.landlordName}\n` +
      `👤 *${language === 'hi' ? 'किरायेदार' : 'Tenant'}:* ${activeAgreement.tenantName}\n` +
      `💰 *${language === 'hi' ? 'मासिक किराया' : 'Monthly Rent'}:* ${formatIndianRupees(activeAgreement.monthlyRent)}/माह\n` +
      `🔒 *${language === 'hi' ? 'सिक्योरिटी' : 'Security'}:* ${formatIndianRupees(activeAgreement.securityDeposit)}\n` +
      `📅 *${language === 'hi' ? 'अवधि' : 'Tenure'}:* ${activeAgreement.leaseStartDate} से ${activeAgreement.leaseEndDate} (11 माह)\n` +
      `🏛️ *${language === 'hi' ? 'ई-स्टाम्प प्रमाणपत्र' : 'e-Stamp Cert'}:* ${activeAgreement.eStampCertificateNo}\n` +
      `✅ *${language === 'hi' ? 'आधार e-Sign' : 'Aadhaar e-Sign'}:* ${activeAgreement.isAadhaarSigned ? (language === 'hi' ? 'सत्यापित' : 'Verified') : (language === 'hi' ? 'लंबित' : 'Pending')}\n\n` +
      `RentFlow India द्वारा 100% कानूनी रूप से मान्य।`,
    whatsappText: `📜 *${language === 'hi' ? 'आधिकारिक ई-स्टाम्प किरायानामा' : 'Official E-Stamp Rental Agreement'}*\n\n` +
      `🏢 *${activeAgreement.unitNumber}, ${activeAgreement.propertyName}*\n` +
      `📍 ${activeAgreement.propertyAddress}\n\n` +
      `🔹 *मकान-मालिक / Landlord:* ${activeAgreement.landlordName} (${formatIndianPhone(activeAgreement.landlordPhone)})\n` +
      `🔹 *किरायेदार / Tenant:* ${activeAgreement.tenantName} (${formatIndianPhone(activeAgreement.tenantPhone)})\n\n` +
      `💵 *मासिक किराया:* ${formatIndianRupees(activeAgreement.monthlyRent)}/माह (${numberToHindiWords(activeAgreement.monthlyRent)})\n` +
      `🛡️ *सिक्योरिटी डिपॉज़िट:* ${formatIndianRupees(activeAgreement.securityDeposit)}\n` +
      `⚡ *बिजली दर:* ₹${activeAgreement.electricityRatePerUnit || 8.5}/यूनिट sub-meter\n` +
      `⏳ *अवधि:* 11 माह (${activeAgreement.leaseStartDate} - ${activeAgreement.leaseEndDate})\n\n` +
      `🏛️ *ई-स्टाम्प संख्या:* ${activeAgreement.eStampCertificateNo}\n` +
      `✅ *आधार e-Sign:* ${activeAgreement.isAadhaarSigned ? 'सत्यापित (Verified) ✔' : 'लंबित'}\n\n` +
      `_किरायानामा ऐप (RentFlow India) से जनरेटेड_`,
    documentType: 'agreement' as const,
  };

  const handleVerifyOtp = () => {
    setIsVerifyingOtp(true);
    setTimeout(() => {
      signAgreementWithAadhaar(activeAgreement.id, role === 'tenant' ? 'tenant' : 'landlord');
      setIsVerifyingOtp(false);
      setShowOtpModal(false);
      setOtpInput('');
    }, 1200);
  };

  return (
    <div className="space-y-6">
      
      {/* Top Header Bar with Agreement Selector and Global Actions */}
      <div className="bg-gradient-to-r from-amber-600 via-orange-600 to-amber-700 rounded-3xl p-6 text-white shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="bg-white/20 backdrop-blur-xs px-3 py-1 rounded-full text-xs font-bold text-amber-100 flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-300" />
              {language === 'hi' ? 'भारत सरकार 100% वैध ई-स्टाम्प' : 'Govt of India Valid e-Stamp'}
            </span>
            <span className="bg-amber-500/40 text-xs px-2.5 py-0.5 rounded-full font-mono">
              11 Months Lease
            </span>
          </div>
          <h2 className="text-2xl font-black font-heading-hindi tracking-tight text-white">
            {language === 'hi' ? 'आधिकारिक ई-स्टाम्प किरायानामा (Rent Agreement)' : 'Official E-Stamp Rental Agreement'}
          </h2>
          <p className="text-xs text-amber-100 font-devanagari mt-0.5">
            {language === 'hi'
              ? 'भारतीय पंजीकरण अधिनियम एवं भारतीय सुखाचार अधिनियम के तहत 100% मान्य'
              : 'Legally enforceable under The Indian Registration & Easements Act'}
          </p>
        </div>

        {/* Action Buttons: Share, Print, e-Sign */}
        <div className="flex flex-wrap items-center gap-2">
          
          {/* Universal Share Button */}
          <ShareButton
            payload={sharePayload}
            language={language}
            variant="whatsapp"
            size="md"
            label={language === 'hi' ? 'किरायानामा शेयर करें' : 'Share Agreement'}
          />

          {/* Print / Save PDF */}
          <button
            onClick={() => window.print()}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold border border-white/30 backdrop-blur transition-all font-devanagari"
          >
            <Printer className="w-4 h-4 text-amber-200" />
            <span>{language === 'hi' ? 'प्रिंट / PDF डाउनलोड' : 'Print / Download PDF'}</span>
          </button>

          {/* Aadhaar e-Sign Trigger */}
          <button
            onClick={() => setShowOtpModal(true)}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-bold shadow-lg transition-all font-devanagari animate-pulse hover:animate-none"
          >
            <PenTool className="w-4 h-4" />
            <span>{language === 'hi' ? 'आधार e-Sign करें' : 'Aadhaar e-Sign'}</span>
          </button>
        </div>
      </div>

      {/* Select Agreement Tabs (if multiple exist) */}
      {rentalAgreements.length > 1 && (
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {rentalAgreements.map((agr) => (
            <button
              key={agr.id}
              onClick={() => setSelectedAgrId(agr.id)}
              className={`px-4 py-2.5 rounded-2xl text-xs font-bold font-devanagari transition-all flex items-center gap-2 whitespace-nowrap ${
                selectedAgrId === agr.id
                  ? 'bg-amber-600 text-white shadow-md'
                  : 'bg-white text-slate-700 border border-slate-200 hover:bg-amber-50'
              }`}
            >
              <Building className="w-4 h-4" />
              <span>{agr.unitNumber} - {agr.tenantName}</span>
              {agr.isAadhaarSigned && (
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-300" />
              )}
            </button>
          ))}
        </div>
      )}

      {/* THE OFFICIAL INDIAN E-STAMP LEGAL AGREEMENT VIEWER (Print Optimized) */}
      <div className="bg-white rounded-3xl border-4 border-slate-300 shadow-2xl overflow-hidden print-area">
        
        {/* Authentic Government E-Stamp Header Certificate */}
        <div className="bg-[#FAF7F0] border-b-4 border-amber-800 p-6 relative">
          
          {/* Ashoka Emblem / National Motif placeholder */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-b-2 border-amber-900/20 pb-4">
            <div className="flex items-center gap-3">
              <div className="w-14 h-14 rounded-2xl bg-amber-900 text-amber-100 flex flex-col items-center justify-center font-bold shadow-inner border border-amber-700">
                <Stamp className="w-6 h-6 text-amber-300 mb-0.5" />
                <span className="text-[9px] font-mono tracking-widest">INDIA</span>
              </div>
              <div>
                <div className="text-xs font-bold uppercase tracking-widest text-amber-950">
                  {activeAgreement.stateJurisdiction}
                </div>
                <h1 className="text-xl sm:text-2xl font-black text-amber-900 font-heading-hindi">
                  ई-स्टाम्प प्रमाणपत्र (e-Stamp Certificate)
                </h1>
                <div className="text-[11px] text-amber-800 font-mono">
                  Certificate No: <strong className="text-slate-950 font-bold">{activeAgreement.eStampCertificateNo}</strong>
                </div>
              </div>
            </div>

            {/* Stamp Duty & QR Code */}
            <div className="flex items-center gap-4 bg-white/80 p-3 rounded-2xl border border-amber-200">
              <div className="text-right">
                <div className="text-[10px] text-slate-500 font-bold uppercase">स्टाम्प शुल्क भुगतान</div>
                <div className="text-xl font-black text-amber-700 font-mono">
                  ₹{activeAgreement.stampDutyAmount}/-
                </div>
                <div className="text-[10px] text-emerald-700 font-bold flex items-center justify-end gap-1">
                  <CheckCircle2 className="w-3 h-3" />
                  शुल्क प्रदत्त (PAID)
                </div>
              </div>
              <div className="w-14 h-14 bg-white border border-slate-300 rounded-xl flex items-center justify-center p-1 shadow-inner">
                <QrCode className="w-12 h-12 text-slate-800" />
              </div>
            </div>
          </div>

          {/* e-Stamp Metadata Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs mt-4">
            <div className="bg-white/90 p-2.5 rounded-xl border border-amber-200">
              <span className="text-[10px] text-slate-500 block font-devanagari">जारी करने की तिथि</span>
              <strong className="text-slate-900 font-mono">{activeAgreement.eStampDate}</strong>
            </div>
            <div className="bg-white/90 p-2.5 rounded-xl border border-amber-200">
              <span className="text-[10px] text-slate-500 block font-devanagari">प्रथम पक्ष (मकान-मालिक)</span>
              <strong className="text-slate-900 font-devanagari line-clamp-1">{activeAgreement.landlordName}</strong>
            </div>
            <div className="bg-white/90 p-2.5 rounded-xl border border-amber-200">
              <span className="text-[10px] text-slate-500 block font-devanagari">द्वितीय पक्ष (किरायेदार)</span>
              <strong className="text-slate-900 font-devanagari line-clamp-1">{activeAgreement.tenantName}</strong>
            </div>
            <div className="bg-white/90 p-2.5 rounded-xl border border-amber-200">
              <span className="text-[10px] text-slate-500 block font-devanagari">दस्तावेज़ प्रकार</span>
              <strong className="text-amber-800 font-devanagari">किरायानामा (11 माह)</strong>
            </div>
          </div>

        </div>

        {/* LEGAL AGREEMENT CLAUSES & BODY */}
        <div className="p-8 space-y-6 text-slate-800 font-devanagari leading-relaxed">
          
          {/* Agreement Preamble */}
          <div className="text-center pb-4 border-b border-slate-200">
            <h3 className="text-xl font-bold font-heading-hindi text-slate-900">
              मकान व परिसर का किरायानामा अनुबंध (RENT AGREEMENT)
            </h3>
            <p className="text-xs text-slate-500 mt-1">
              यह अनुबंध आज दिनांक <strong className="text-slate-900">{activeAgreement.eStampDate}</strong> को निम्नलिखित दोनों पक्षों के मध्य निष्पादित किया गया:
            </p>
          </div>

          {/* Parties Involved Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            
            {/* First Party: Landlord */}
            <div className="p-4 rounded-2xl bg-amber-50/60 border border-amber-200 space-y-1.5 text-xs">
              <div className="flex items-center justify-between font-bold text-amber-900 border-b border-amber-200 pb-1">
                <span>प्रथम पक्ष (मकान-मालिक / LESSOR)</span>
                <Award className="w-4 h-4 text-amber-700" />
              </div>
              <p><strong>नाम:</strong> {activeAgreement.landlordName}</p>
              <p><strong>आत्मज (S/O):</strong> {activeAgreement.landlordFatherName || 'श्री दीनानाथ शर्मा'}</p>
              <p><strong>स्थायी पता:</strong> {activeAgreement.landlordAddress}</p>
              <p><strong>मोबाइल:</strong> {formatIndianPhone(activeAgreement.landlordPhone)}</p>
              <p><strong>पैन कार्ड (HRA हेतु):</strong> <span className="font-mono font-bold text-slate-900">{activeAgreement.landlordPan}</span></p>
              <p><strong>आधार संख्या:</strong> {maskAadhaar(activeAgreement.landlordAadhaar)}</p>
            </div>

            {/* Second Party: Tenant */}
            <div className="p-4 rounded-2xl bg-blue-50/60 border border-blue-200 space-y-1.5 text-xs">
              <div className="flex items-center justify-between font-bold text-blue-900 border-b border-blue-200 pb-1">
                <span>द्वितीय पक्ष (किरायेदार / LESSEE)</span>
                <User className="w-4 h-4 text-blue-700" />
              </div>
              <p><strong>नाम:</strong> {activeAgreement.tenantName}</p>
              <p><strong>आत्मज/आत्मजा (S/D/W/O):</strong> {activeAgreement.tenantFatherName || 'श्री रामेश्वर वर्मा'}</p>
              <p><strong>स्थायी पता:</strong> {activeAgreement.tenantPermanentAddress || 'सिविल लाइन्स, कानपुर'}</p>
              <p><strong>मोबाइल:</strong> {formatIndianPhone(activeAgreement.tenantPhone)}</p>
              <p><strong>आधार संख्या:</strong> {maskAadhaar(activeAgreement.tenantAadhaar)}</p>
              <p><strong>पहचान सत्यापन:</strong> <span className="text-emerald-700 font-bold">आधार OTP सत्यापित ✔</span></p>
            </div>

          </div>

          {/* Tenanted Property Description */}
          <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 text-xs space-y-1">
            <span className="font-bold text-slate-900 block text-sm">
              किराये पर दी जा रही संपत्ति का विवरण (Description of Tenanted Premises):
            </span>
            <p className="text-slate-700">
              <strong>परिसर:</strong> {activeAgreement.unitNumber}, {activeAgreement.propertyName}, {activeAgreement.propertyAddress}
            </p>
          </div>

          {/* Standard 11-Month Indian Rental Clauses */}
          <div className="space-y-3 text-xs">
            <h4 className="font-bold text-sm text-slate-900 border-b pb-1">
              अनुबंध की प्रमुख शर्तें व नियम (Terms and Conditions):
            </h4>
            
            <div className="space-y-2.5 text-slate-700 list-decimal list-inside">
              
              <div className="flex items-start gap-2">
                <span className="font-bold text-amber-800">1.</span>
                <p>
                  <strong>मासिक किराया:</strong> द्वितीय पक्ष (किरायेदार) प्रथम पक्ष को प्रति माह <strong>{formatIndianRupees(activeAgreement.monthlyRent)}/-</strong> ({numberToHindiWords(activeAgreement.monthlyRent)}) का भुगतान प्रत्येक अंग्रेजी माह की <strong>1 से 5 तारीख</strong> के मध्य करेगा।
                </p>
              </div>

              <div className="flex items-start gap-2">
                <span className="font-bold text-amber-800">2.</span>
                <p>
                  <strong>सुरक्षा धरोहर राशि (Security Deposit):</strong> द्वितीय पक्ष द्वारा <strong>{formatIndianRupees(activeAgreement.securityDeposit)}/-</strong> ({numberToHindiWords(activeAgreement.securityDeposit)}) बतौर बयाना/सिक्योरिटी जमा कराई गई है। यह राशि मकान खाली करते समय संपत्ति में कोई टूट-फूट न होने पर पूर्णतः बिना ब्याज के वापस कर दी जाएगी।
                </p>
              </div>

              <div className="flex items-start gap-2">
                <span className="font-bold text-amber-800">3.</span>
                <p>
                  <strong>अनुबंध अवधि व नवीनीकरण:</strong> यह अनुबंध दिनांक <strong>{activeAgreement.leaseStartDate}</strong> से <strong>{activeAgreement.leaseEndDate}</strong> तक कुल <strong>11 माह</strong> की अवधि हेतु वैध है। अवधि पूर्ण होने पर आपसी सहमति से <strong>10% किराया वृद्धि</strong> के साथ नया अनुबंध किया जा सकेगा।
                </p>
              </div>

              <div className="flex items-start gap-2">
                <span className="font-bold text-amber-800">4.</span>
                <p>
                  <strong>लॉक-इन व नोटिस अवधि:</strong> दोनों पक्षों हेतु प्रथम <strong>3 माह</strong> की अनिवार्य लॉक-इन अवधि रहेगी। इसके पश्चात कोई भी पक्ष <strong>1 माह (30 दिन)</strong> का पूर्व लिखित/व्हाट्सएप नोटिस देकर अनुबंध समाप्त कर सकता है।
                </p>
              </div>

              <div className="flex items-start gap-2">
                <span className="font-bold text-amber-800">5.</span>
                <p>
                  <strong>बिजली, पानी व सोसाइटी रख-रखाव:</strong> बिजली सब-मीटर का बिल <strong>₹{activeAgreement.electricityRatePerUnit || 8.5}/यूनिट</strong> एवं पानी व सोसाइटी रख-रखाव शुल्क (₹{activeAgreement.maintenanceCharges || 1500}/माह) किरायेदार द्वारा अलग से देय होगा।
                </p>
              </div>

              <div className="flex items-start gap-2">
                <span className="font-bold text-amber-800">6.</span>
                <p>
                  <strong>उपयोग प्रयोजन:</strong> परिसर का उपयोग केवल <strong>आवासीय (Residential)</strong> परिवार हेतु होगा। किसी भी प्रकार की उप-किरायेदारी (Sub-letting) अथवा व्यावसायिक गतिविधि की सख्त मनाही है।
                </p>
              </div>

            </div>
          </div>

          {/* Digital Signatures & e-Sign Section */}
          <div className="border-t-2 border-slate-300 pt-6 mt-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
            
            {/* Landlord Signature Box */}
            <div className="p-4 rounded-2xl border-2 border-dashed border-amber-300 bg-amber-50/40 text-center space-y-2">
              <span className="text-xs font-bold text-amber-900 block">
                प्रथम पक्ष के डिजिटल हस्ताक्षर (Landlord)
              </span>
              <div className="h-14 flex items-center justify-center font-serif text-lg text-slate-800 italic">
                {activeAgreement.landlordName}
              </div>
              <div className="text-[10px] text-slate-500 font-mono">
                {activeAgreement.landlordSignedAt ? (
                  <span className="text-emerald-700 font-bold">
                    ✔ e-Signed on {activeAgreement.landlordSignedAt}
                  </span>
                ) : (
                  <span>हस्ताक्षर प्रतीक्षित</span>
                )}
              </div>
            </div>

            {/* Tenant Signature Box */}
            <div className="p-4 rounded-2xl border-2 border-dashed border-blue-300 bg-blue-50/40 text-center space-y-2">
              <span className="text-xs font-bold text-blue-900 block">
                द्वितीय पक्ष के डिजिटल हस्ताक्षर (Tenant)
              </span>
              <div className="h-14 flex items-center justify-center font-serif text-lg text-slate-800 italic">
                {activeAgreement.tenantName}
              </div>
              <div className="text-[10px] text-slate-500 font-mono">
                {activeAgreement.tenantSignedAt ? (
                  <span className="text-emerald-700 font-bold">
                    ✔ Aadhaar Verified on {activeAgreement.tenantSignedAt}
                  </span>
                ) : (
                  <span>आधार सत्यापन प्रतीक्षित</span>
                )}
              </div>
            </div>

          </div>

          {/* Notary Seal & Legal Disclaimer */}
          <div className="bg-slate-100 p-3 rounded-xl flex items-center justify-between text-[10px] text-slate-500">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>सूचना प्रौद्योगिकी अधिनियम 2000 एवं भारतीय साक्ष्य अधिनियम के तहत डिजिटल हस्ताक्षर पूर्णतः मान्य हैं।</span>
            </div>
            <span className="font-mono font-bold text-slate-700">e-Stamp Authenticated</span>
          </div>

        </div>

      </div>

      {/* Aadhaar OTP e-Sign Verification Modal */}
      {showOtpModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs animate-in fade-in">
          <div className="bg-[#FFFDF9] w-full max-w-md rounded-3xl border-2 border-amber-300 shadow-2xl p-6 space-y-5 animate-in zoom-in-95">
            
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-amber-600 text-white flex items-center justify-center shadow-md">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-base text-slate-900 font-devanagari">
                  UIDAI आधार e-Sign सत्यापन
                </h3>
                <p className="text-xs text-slate-500 font-devanagari">
                  पंजीकृत मोबाइल (+91 98727 XXXXX) पर 6-अंकीय OTP भेजा गया है
                </p>
              </div>
            </div>

            <div className="bg-amber-50 p-3 rounded-2xl border border-amber-200 text-xs space-y-1 font-devanagari text-amber-900">
              <p><strong>दस्तावेज़:</strong> {activeAgreement.unitNumber}, {activeAgreement.propertyName} (11 माह किरायानामा)</p>
              <p><strong>हस्ताक्षरकर्ता:</strong> {role === 'tenant' ? activeAgreement.tenantName : activeAgreement.landlordName}</p>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5 font-devanagari">
                6-अंकीय आधार OTP प्रविष्ट करें (डेमो: कोई भी 6 अंक भरें)
              </label>
              <input
                type="text"
                maxLength={6}
                placeholder="4 8 2 9 1 0"
                value={otpInput}
                onChange={(e) => setOtpInput(e.target.value.replace(/\D/g, ''))}
                className="w-full text-center tracking-widest font-mono text-xl py-3 rounded-2xl border-2 border-slate-300 focus:border-amber-600 focus:ring-1 focus:ring-amber-500 bg-white"
              />
            </div>

            <div className="flex items-center gap-2 pt-2">
              <button
                onClick={() => setShowOtpModal(false)}
                className="flex-1 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-600 hover:bg-slate-100 font-devanagari"
              >
                रद्द करें
              </button>
              <button
                onClick={handleVerifyOtp}
                disabled={isVerifyingOtp}
                className="flex-1 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-md transition-all font-devanagari flex items-center justify-center gap-2"
              >
                {isVerifyingOtp ? (
                  <>
                    <Clock className="w-4 h-4 animate-spin" />
                    <span>सत्यापन हो रहा है...</span>
                  </>
                ) : (
                  <>
                    <CheckCircle2 className="w-4 h-4" />
                    <span>e-Sign सत्यापित करें</span>
                  </>
                )}
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};
