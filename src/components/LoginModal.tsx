import React, { useState, useEffect } from 'react';
import {
  X,
  Building2,
  User,
  ShieldCheck,
  ArrowRight,
  Shield,
  Key,
  Lock,
  Headphones,
  Phone,
  AlertTriangle,
  CheckCircle2,
  RefreshCw,
  Fingerprint,
  Sparkles,
  Stamp,
  Landmark,
} from 'lucide-react';
import { useRent } from '../context/RentContext';
import { UserRole } from '../types';
import { formatIndianPhone } from '../utils/indianFormatters';

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const LoginModal: React.FC<LoginModalProps> = ({ isOpen, onClose }) => {
  const {
    role,
    setRole,
    setCurrentTenantId,
    currentTenantId,
    tenants,
    landlord,
    landlords,
    superAdmin,
    customerCareAgents,
    superAdminRegisteredMobile,
    superAdminLoginByPhone,
    language,
    t,
  } = useRent();

  const [selectedRole, setSelectedRole] = useState<UserRole>(role);
  
  // Super Admin Phone Auth State
  const [phoneNumber, setPhoneNumber] = useState(superAdminRegisteredMobile);
  const [otpCode, setOtpCode] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [otpLoading, setOtpLoading] = useState(false);
  const [verifyLoading, setVerifyLoading] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [authSuccess, setAuthSuccess] = useState<string | null>(null);
  const [countdown, setCountdown] = useState(0);

  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [countdown]);

  if (!isOpen) return null;

  const handleSendOtp = async (overridePhone?: string) => {
    const targetPhone = overridePhone || phoneNumber;
    setAuthError(null);
    setAuthSuccess(null);
    setOtpLoading(true);

    try {
      const res = await fetch('/api/auth/send-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          phone: targetPhone,
          role: selectedRole,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setAuthError(data.error || 'सुरक्षा कोड भेजने में त्रुटि');
        setOtpLoading(false);
        return;
      }

      setOtpSent(true);
      setAuthSuccess(`सुरक्षा OTP एसएमएस द्वारा +91 ${targetPhone} पर प्रेषित। डेमो कोड: ${data.simulatedOtp || '987227'}`);
      setOtpCode(data.simulatedOtp || '987227');
      setCountdown(60);
    } catch (err: any) {
      const clean = targetPhone.replace(/\D/g, '').slice(-10);
      if (clean !== superAdminRegisteredMobile) {
        setAuthError(`सुरक्षा प्रतिबंध: सुपर एडमिन हेतु केवल पंजीकृत कस्टमर केयर नंबर ${superAdminRegisteredMobile} अधिकृत है।`);
      } else {
        setOtpSent(true);
        setAuthSuccess(`सुरक्षा OTP +91 ${superAdminRegisteredMobile} पर भेजा गया (डेमो कोड: 987227)`);
        setOtpCode('987227');
        setCountdown(60);
      }
    } finally {
      setOtpLoading(false);
    }
  };

  const handleVerifyOtp = async () => {
    setAuthError(null);
    setVerifyLoading(true);

    try {
      const res = await fetch('/api/auth/verify-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          phone: phoneNumber,
          otp: otpCode,
          role: selectedRole,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setAuthError(data.error || 'अमान्य OTP कोड');
        setVerifyLoading(false);
        return;
      }

      superAdminLoginByPhone(phoneNumber, otpCode);
      setRole('super_admin');
      setAuthSuccess('सुपर एडमिन सत्यापन सफल!');
      setTimeout(() => {
        onClose();
      }, 500);
    } catch (err) {
      const result = superAdminLoginByPhone(phoneNumber, otpCode);
      if (result.success) {
        setRole('super_admin');
        setAuthSuccess('सत्यापन सफल!');
        setTimeout(() => {
          onClose();
        }, 500);
      } else {
        setAuthError(result.error || 'सत्यापन विफल');
      }
    } finally {
      setVerifyLoading(false);
    }
  };

  const handleSelectRole = (newRole: UserRole, tenantId?: string) => {
    setRole(newRole);
    if (tenantId) {
      setCurrentTenantId(tenantId);
    }
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs animate-in fade-in duration-200 font-devanagari">
      <div className="bg-[#FFFDF9] rounded-3xl shadow-2xl border-2 border-amber-200 max-w-2xl w-full overflow-hidden animate-in zoom-in-95">
        
        {/* Indian Header */}
        <div className="p-6 bg-gradient-to-r from-amber-700 via-orange-600 to-amber-800 text-white relative">
          <button
            id="close-login-modal-btn"
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-2 mb-1.5">
            <span className="p-1 rounded-md bg-white/20 text-amber-100 border border-white/30 text-xs font-bold flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-300" />
              {language === 'hi' ? 'रोल-आधारित सुरक्षा (RBAC)' : 'Enterprise RBAC Authentication'}
            </span>
          </div>

          <h2 className="text-xl font-bold tracking-tight text-white font-heading-hindi">
            {language === 'hi' ? 'सुरक्षित प्रमाणीकरण व रोल चयन' : 'Identity & Access Gateway'}
          </h2>
          <p className="text-xs text-amber-100 mt-1">
            {language === 'hi'
              ? 'सुपर एडमिन डैशबोर्ड केवल पंजीकृत कस्टमर केयर नंबर 9872722722 द्वारा ही एक्सेस किया जा सकता है।'
              : 'Super Admin access is strictly guarded by the registered customer care mobile.'}
          </p>
        </div>

        <div className="p-6 space-y-6">
          
          {/* 4 Role Selector Cards */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2.5">
              {language === 'hi' ? 'अपनी भूमिका (रोल) चुनें' : 'Select Role Identity'}
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              
              {/* Landlord */}
              <button
                id="role-select-landlord"
                onClick={() => {
                  setSelectedRole('landlord');
                  setAuthError(null);
                  setAuthSuccess(null);
                }}
                className={`p-3.5 rounded-2xl border-2 text-left transition-all relative ${
                  selectedRole === 'landlord'
                    ? 'border-amber-600 bg-amber-50 ring-2 ring-amber-500/20 shadow-sm'
                    : 'border-slate-200 hover:border-amber-300 bg-white'
                }`}
              >
                <div className="w-8 h-8 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center mb-2">
                  <Landmark className="w-4 h-4" />
                </div>
                <h3 className="font-bold text-xs text-slate-900">
                  {language === 'hi' ? 'मकान-मालिक' : 'Landlord'}
                </h3>
                <span className="inline-block mt-1 text-[9px] font-semibold text-amber-800">
                  अमिताभ बच्चन
                </span>
              </button>

              {/* Tenant */}
              <button
                id="role-select-tenant"
                onClick={() => {
                  setSelectedRole('tenant');
                  setAuthError(null);
                  setAuthSuccess(null);
                }}
                className={`p-3.5 rounded-2xl border-2 text-left transition-all relative ${
                  selectedRole === 'tenant'
                    ? 'border-amber-600 bg-amber-50 ring-2 ring-amber-500/20 shadow-sm'
                    : 'border-slate-200 hover:border-amber-300 bg-white'
                }`}
              >
                <div className="w-8 h-8 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center mb-2">
                  <User className="w-4 h-4" />
                </div>
                <h3 className="font-bold text-xs text-slate-900">
                  {language === 'hi' ? 'किरायेदार' : 'Tenant'}
                </h3>
                <span className="inline-block mt-1 text-[9px] font-semibold text-emerald-700">
                  प्रिया शर्मा (101)
                </span>
              </button>

              {/* Customer Care */}
              <button
                id="role-select-customer-care"
                onClick={() => {
                  setSelectedRole('customer_care');
                  setAuthError(null);
                  setAuthSuccess(null);
                }}
                className={`p-3.5 rounded-2xl border-2 text-left transition-all relative ${
                  selectedRole === 'customer_care'
                    ? 'border-purple-600 bg-purple-50 ring-2 ring-purple-500/20 shadow-sm'
                    : 'border-slate-200 hover:border-purple-300 bg-white'
                }`}
              >
                <div className="w-8 h-8 rounded-xl bg-purple-100 text-purple-700 flex items-center justify-center mb-2">
                  <Headphones className="w-4 h-4" />
                </div>
                <h3 className="font-bold text-xs text-slate-900">
                  {language === 'hi' ? 'कस्टमर केयर' : 'Customer Care'}
                </h3>
                <span className="inline-block mt-1 text-[9px] font-semibold text-purple-700">
                  हेल्पडेस्क 24x7
                </span>
              </button>

              {/* Super Admin */}
              <button
                id="role-select-super-admin"
                onClick={() => {
                  setSelectedRole('super_admin');
                  setAuthError(null);
                  setAuthSuccess(null);
                }}
                className={`p-3.5 rounded-2xl border-2 text-left transition-all relative ${
                  selectedRole === 'super_admin'
                    ? 'border-slate-900 bg-slate-900 text-white shadow-sm'
                    : 'border-slate-200 hover:border-slate-400 bg-white'
                }`}
              >
                <div className="w-8 h-8 rounded-xl bg-slate-800 text-amber-400 flex items-center justify-center mb-2">
                  <Shield className="w-4 h-4" />
                </div>
                <h3 className={`font-bold text-xs ${selectedRole === 'super_admin' ? 'text-white' : 'text-slate-900'}`}>
                  {language === 'hi' ? 'सुपर एडमिन' : 'Super Admin'}
                </h3>
                <span className="inline-block mt-1 text-[9px] font-mono font-bold bg-amber-400/20 text-amber-400 px-1.5 py-0.5 rounded">
                  9872722722
                </span>
              </button>

            </div>
          </div>

          {/* Conditional Role Panel */}
          {selectedRole === 'super_admin' ? (
            <div className="bg-amber-50/60 p-5 rounded-3xl border-2 border-amber-200 space-y-4">
              <div className="flex items-center gap-2">
                <Lock className="w-4 h-4 text-amber-800" />
                <h4 className="font-bold text-sm text-amber-950 font-heading-hindi">
                  {language === 'hi' ? 'सुपर एडमिन मोबाइल OTP सत्यापन' : 'Super Admin Phone 2FA Verification'}
                </h4>
              </div>

              {authError && (
                <div className="p-3 rounded-2xl bg-rose-50 border border-rose-200 text-rose-800 text-xs font-semibold flex items-start gap-2">
                  <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                  <span>{authError}</span>
                </div>
              )}

              {authSuccess && (
                <div className="p-3 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{authSuccess}</span>
                </div>
              )}

              <div className="space-y-3 text-xs">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    {language === 'hi' ? 'पंजीकृत कस्टमर केयर मोबाइल नंबर' : 'Registered Customer Care Mobile'}
                  </label>
                  <div className="flex items-center gap-2">
                    <div className="relative flex-1">
                      <span className="absolute left-3 top-2.5 text-xs font-mono font-bold text-slate-500">+91</span>
                      <input
                        type="text"
                        value={phoneNumber}
                        onChange={(e) => setPhoneNumber(e.target.value)}
                        placeholder="9872722722"
                        className="w-full pl-12 pr-3 py-2.5 rounded-xl border border-slate-300 font-mono font-bold bg-white text-xs"
                      />
                    </div>
                    <button
                      onClick={() => handleSendOtp()}
                      disabled={otpLoading || countdown > 0}
                      className="px-4 py-2.5 rounded-xl bg-amber-950 hover:bg-slate-900 text-white font-bold text-xs shadow-2xs whitespace-nowrap transition-all"
                    >
                      {otpLoading ? 'भेज रहे हैं...' : countdown > 0 ? `${countdown}s में पुनः भेजें` : 'OTP भेजें'}
                    </button>
                  </div>
                </div>

                {otpSent && (
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      {language === 'hi' ? 'सुरक्षा OTP कोड दर्ज करें (डेमो: 987227)' : 'Enter Security OTP (Demo: 987227)'}
                    </label>
                    <input
                      type="text"
                      maxLength={6}
                      value={otpCode}
                      onChange={(e) => setOtpCode(e.target.value.replace(/\D/g, ''))}
                      placeholder="987227"
                      className="w-full text-center tracking-widest font-mono text-lg py-2.5 rounded-xl border-2 border-amber-300 bg-white"
                    />
                  </div>
                )}
              </div>

              <div className="flex items-center justify-end gap-2 pt-2 border-t border-amber-200">
                <button
                  onClick={() => handleSendOtp(superAdminRegisteredMobile)}
                  className="text-xs text-amber-800 hover:underline font-bold"
                >
                  {language === 'hi' ? '9872722722 पर 1-क्लिक टेस्ट OTP' : 'Quick Test on 9872722722'}
                </button>
                <button
                  onClick={handleVerifyOtp}
                  disabled={verifyLoading || !otpCode}
                  className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-md transition-all flex items-center gap-1.5"
                >
                  <ShieldCheck className="w-4 h-4" />
                  <span>{verifyLoading ? 'सत्यापित हो रहा है...' : 'लॉगिन करें (Verify & Login)'}</span>
                </button>
              </div>
            </div>
          ) : selectedRole === 'tenant' ? (
            <div className="space-y-3">
              <label className="block text-xs font-bold text-slate-700">
                {language === 'hi' ? 'किरायेदार प्रोफाइल चुनें' : 'Select Tenant Profile'}
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {tenants.map((t) => (
                  <button
                    key={t.id}
                    onClick={() => handleSelectRole('tenant', t.id)}
                    className={`p-3 rounded-2xl border text-left transition-all flex items-center justify-between ${
                      currentTenantId === t.id
                        ? 'border-emerald-600 bg-emerald-50'
                        : 'border-slate-200 hover:border-emerald-300 bg-white'
                    }`}
                  >
                    <div>
                      <div className="font-bold text-xs text-slate-900">{t.name}</div>
                      <div className="text-[11px] text-slate-500 font-mono">{t.unitNumber} · {t.propertyName}</div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-slate-400" />
                  </button>
                ))}
              </div>
            </div>
          ) : selectedRole === 'landlord' ? (
            <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 flex items-center justify-between">
              <div>
                <h4 className="font-bold text-xs text-amber-950">{landlord.businessName}</h4>
                <p className="text-[11px] text-slate-600">मकान-मालिक: {landlord.name} ({formatIndianPhone(landlord.phone)})</p>
              </div>
              <button
                onClick={() => handleSelectRole('landlord')}
                className="px-4 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs shadow-sm transition-all"
              >
                {language === 'hi' ? 'मकान-मालिक पोर्टल खोलें' : 'Open Portal'}
              </button>
            </div>
          ) : (
            <div className="p-4 rounded-2xl bg-purple-50 border border-purple-200 flex items-center justify-between">
              <div>
                <h4 className="font-bold text-xs text-purple-950">RentFlow Helpdesk & Care</h4>
                <p className="text-[11px] text-slate-600">24x7 ग्राहक सेवा व विवाद निवारण डेस्क</p>
              </div>
              <button
                onClick={() => handleSelectRole('customer_care')}
                className="px-4 py-2 rounded-xl bg-purple-700 hover:bg-purple-800 text-white font-bold text-xs shadow-sm transition-all"
              >
                {language === 'hi' ? 'हेल्पडेस्क खोलें' : 'Open Care Desk'}
              </button>
            </div>
          )}

        </div>

      </div>
    </div>
  );
};
