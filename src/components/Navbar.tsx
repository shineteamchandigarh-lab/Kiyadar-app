import React, { useState } from 'react';
import {
  Building2,
  User,
  Shield,
  Bell,
  CheckCircle,
  AlertCircle,
  CreditCard,
  Calendar,
  RotateCcw,
  Sparkles,
  Sliders,
  DollarSign,
  Send,
  Headphones,
  Key,
  Languages,
  FileText,
  Share2,
  Phone,
  Stamp,
  Home,
} from 'lucide-react';
import { useRent } from '../context/RentContext';
import { CurrencyCode, UserRole } from '../types';
import { ShareButton } from './common/ShareButton';

interface NavbarProps {
  onOpenLoginModal: () => void;
  activeView?: 'front' | 'workspace';
  setActiveView?: (view: 'front' | 'workspace') => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenLoginModal,
  activeView = 'front',
  setActiveView,
}) => {
  const {
    role,
    setRole,
    currentTenantId,
    setCurrentTenantId,
    tenants,
    currency,
    setCurrency,
    notifications,
    unreadCount,
    markNotificationRead,
    markAllNotificationsRead,
    resetToDemoData,
    landlord,
    superAdmin,
    superAdminRegisteredMobile,
    customerCareAgents,
    language,
    setLanguage,
    t,
  } = useRent();

  const [showNotifMenu, setShowNotifMenu] = useState(false);

  const activeTenant = tenants.find((t) => t.id === currentTenantId) || tenants[0];

  const currentRoleNotifs = notifications.filter((n) => {
    if (role === 'super_admin') return true;
    if (role === 'customer_care') return true;
    if (role === 'landlord') return n.recipientRole === 'landlord' || n.recipientRole === 'all';
    return n.recipientId === currentTenantId || n.recipientRole === 'tenant';
  });

  // App share payload
  const appSharePayload = {
    title: 'किरायानामा (RentFlow India) - संपूर्ण रेंट मैनेजमेंट',
    text: `🏢 *किरायानामा - डिजिटल रेंट एग्रीमेंट एवं रेंट मैनेजमेंट*\n\n` +
      `✅ 100% वैध ई-स्टाम्प किरायानामा (Aadhaar e-Sign)\n` +
      `🧾 1-क्लिक HRA टैक्स रेंट रसीदें (1₹ रेवेन्यू टिकट सहित)\n` +
      `⚡ UPI / GPay / PhonePe ऑटो रेंट पेमेंट\n` +
      `🔒 24x7 सुपर एडमिन सपोर्ट: 9872722722\n\n` +
      `भारत के मकान-मालिकों एवं किरायेदारों का सबसे भरोसेमंद ऐप!`,
    whatsappText: `🏢 *किरायानामा (RentFlow India)*\n` +
      `डिजिटल ई-स्टाम्प रेंट एग्रीमेंट, HRA रेंट रसीदें एवं UPI किराया प्रबंधन ऐप।\n` +
      `हेल्पलाइन: 9872722722`,
    documentType: 'other' as const,
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FFFDF9]/95 backdrop-blur-md border-b-2 border-amber-200/80 shadow-xs font-devanagari">
      
      {/* Top Corporate Branding & Micro-bar: SUMMI GAMBHIR CORPORATION */}
      <div className="bg-gradient-to-r from-[#060E1E] via-[#0A192F] to-[#0E244D] text-[#F3E5AB] text-[11px] py-1.5 px-4 sm:px-8 flex items-center justify-between border-b border-[#D4AF37]/30 shadow-xs">
        <div className="flex items-center gap-2 sm:gap-3">
          <div className="flex items-center gap-1.5 font-bold tracking-wider text-white uppercase text-[11px]">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="font-extrabold text-[#F3E5AB]">SUMMI GAMBHIR CORPORATION</span>
          </div>
          <span className="hidden md:inline text-slate-400">|</span>
          <span className="hidden md:inline text-xs text-slate-300 italic">
            Powered by Summi Gambhir Corporation
          </span>
        </div>
        <div className="flex items-center gap-3">
          <a
            href="tel:9872722722"
            className="flex items-center gap-1 text-[#F3E5AB] hover:text-white transition-colors font-mono font-bold"
          >
            <Phone className="w-3 h-3 text-[#D4AF37]" />
            <span>24x7 Helpline: 9872722722</span>
          </a>
          <span className="hidden sm:inline text-[#D4AF37]/60">|</span>
          <span className="hidden sm:inline text-slate-300">
            {language === 'hi' ? '100% वैध ई-स्टाम्प व Aadhaar e-Sign' : '100% Legal e-Stamp & Aadhaar e-Sign'}
          </span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-3">
          
          {/* Brand & Logo: 'किरायदार' with stylish House Icon */}
          <div
            onClick={() => setActiveView && setActiveView('front')}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-[#FF9933] via-[#EA580C] to-[#1E3A8A] p-[1.5px] shadow-md group-hover:scale-105 transition-transform flex items-center justify-center">
              <div className="w-full h-full bg-[#0A192F] rounded-[14px] flex items-center justify-center">
                <Home className="w-5 h-5 text-[#FF9933]" />
              </div>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-black text-slate-900 text-xl sm:text-2xl tracking-tight font-heading-hindi">
                  किरायदार
                </span>
                <span className="text-[9px] font-mono font-bold uppercase bg-orange-100 text-orange-900 border border-orange-300 px-1.5 py-0.5 rounded-md">
                  Kirayadar
                </span>
              </div>
              <p className="text-[10px] text-amber-800 font-medium hidden sm:block">
                Powered by Summi Gambhir Corporation
              </p>
            </div>
          </div>

          {/* Center Role & View Navigation Bar */}
          <div className="hidden lg:flex items-center bg-slate-100/90 p-1 rounded-2xl border border-slate-200 shadow-inner">
            
            {/* Front Screen Toggle Button */}
            <button
              id="nav-view-front-btn"
              onClick={() => setActiveView && setActiveView('front')}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-black transition-all ${
                activeView === 'front'
                  ? 'bg-[#0A192F] text-[#F3E5AB] border border-[#D4AF37]/50 shadow-sm'
                  : 'text-slate-700 hover:text-slate-900'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>{language === 'hi' ? 'फ्रंट स्क्रीन' : 'Front Screen'}</span>
            </button>

            <button
              id="nav-role-landlord-btn"
              onClick={() => {
                setRole('landlord');
                if (setActiveView) setActiveView('workspace');
              }}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                activeView === 'workspace' && role === 'landlord'
                  ? 'bg-amber-600 text-white shadow-sm'
                  : 'text-slate-700 hover:text-amber-900'
              }`}
            >
              <Building2 className="w-3.5 h-3.5" />
              <span>{language === 'hi' ? 'मकान-मालिक' : 'Landlord'}</span>
            </button>

            <button
              id="nav-role-tenant-btn"
              onClick={() => {
                setRole('tenant');
                if (setActiveView) setActiveView('workspace');
              }}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                activeView === 'workspace' && role === 'tenant'
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'text-slate-700 hover:text-emerald-900'
              }`}
            >
              <User className="w-3.5 h-3.5" />
              <span>{language === 'hi' ? 'किरायेदार' : 'Tenant'}</span>
            </button>

            <button
              id="nav-role-cc-btn"
              onClick={() => {
                setRole('customer_care');
                if (setActiveView) setActiveView('workspace');
              }}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                activeView === 'workspace' && role === 'customer_care'
                  ? 'bg-purple-700 text-white shadow-sm'
                  : 'text-slate-700 hover:text-purple-900'
              }`}
            >
              <Headphones className="w-3.5 h-3.5" />
              <span>{language === 'hi' ? 'कस्टमर केयर' : 'Support'}</span>
            </button>

            <button
              id="nav-role-sa-btn"
              onClick={() => {
                setRole('super_admin');
                if (setActiveView) setActiveView('workspace');
              }}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                activeView === 'workspace' && role === 'super_admin'
                  ? 'bg-slate-900 text-[#F3E5AB] shadow-sm'
                  : 'text-slate-700 hover:text-slate-900'
              }`}
            >
              <Shield className={`w-3.5 h-3.5 ${role === 'super_admin' ? 'text-amber-400' : 'text-slate-700'}`} />
              <span>{language === 'hi' ? 'सुपर एडमिन' : 'Super Admin'}</span>
            </button>
          </div>

          {/* Right Tools: Language Toggle, Share, Currency, Notifications & Login */}
          <div className="flex items-center gap-2 sm:gap-2.5">
            
            {/* Indian Language Switcher Toggle */}
            <button
              onClick={() => setLanguage(language === 'hi' ? 'en' : 'hi')}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-100/80 hover:bg-amber-200/80 border border-amber-300 text-amber-950 text-xs font-black transition-all shadow-2xs"
              title="Switch Language / भाषा बदलें"
            >
              <Languages className="w-3.5 h-3.5 text-amber-700" />
              <span>{language === 'hi' ? '🇮🇳 English' : '🇮🇳 हिन्दी'}</span>
            </button>

            {/* Universal Share Button */}
            <div className="hidden sm:block">
              <ShareButton
                payload={appSharePayload}
                language={language}
                variant="whatsapp"
                size="sm"
                label={language === 'hi' ? 'शेयर' : 'Share'}
              />
            </div>

            {/* Notification Bell */}
            <div className="relative">
              <button
                onClick={() => setShowNotifMenu(!showNotifMenu)}
                className="relative p-2 rounded-xl text-slate-700 hover:bg-amber-100 transition-colors border border-amber-200 bg-white"
                title="Notifications"
              >
                <Bell className="w-4 h-4 text-amber-900" />
                {unreadCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-orange-600 text-white text-[9px] font-bold flex items-center justify-center animate-pulse">
                    {unreadCount}
                  </span>
                )}
              </button>

              {showNotifMenu && (
                <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-white rounded-3xl shadow-2xl border-2 border-amber-200 py-3 z-50 animate-in fade-in font-devanagari">
                  <div className="px-4 py-2 border-b border-amber-100 flex items-center justify-between">
                    <span className="text-xs font-bold text-amber-950">
                      {language === 'hi' ? 'सूचनाएं (Notifications)' : 'Notifications'}
                    </span>
                    {unreadCount > 0 && (
                      <button
                        onClick={markAllNotificationsRead}
                        className="text-[11px] text-amber-700 hover:underline font-bold"
                      >
                        {language === 'hi' ? 'सभी पढ़ी गईं' : 'Mark all read'}
                      </button>
                    )}
                  </div>

                  <div className="max-h-72 overflow-y-auto px-2 py-1 divide-y divide-slate-100">
                    {currentRoleNotifs.length === 0 ? (
                      <div className="py-6 text-center text-xs text-slate-400">
                        {language === 'hi' ? 'कोई नई सूचना नहीं है।' : 'No notifications right now.'}
                      </div>
                    ) : (
                      currentRoleNotifs.map((n) => (
                        <div
                          key={n.id}
                          onClick={() => markNotificationRead(n.id)}
                          className={`p-2.5 rounded-2xl cursor-pointer transition-colors text-xs ${
                            !n.isRead ? 'bg-amber-50/70 font-semibold' : 'hover:bg-slate-50'
                          }`}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <span className="font-bold text-slate-900 text-xs">{n.title}</span>
                            {!n.isRead && (
                              <span className="w-2 h-2 rounded-full bg-orange-600 shrink-0 mt-1" />
                            )}
                          </div>
                          <p className="text-[11px] text-slate-600 mt-0.5 leading-snug">{n.message}</p>
                          <span className="text-[10px] text-slate-400 mt-1 block font-mono">{n.date}</span>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Role & Switcher Modal Button */}
            <button
              onClick={onOpenLoginModal}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-950 hover:bg-slate-900 text-white font-bold text-xs transition-colors shadow-xs"
            >
              <Key className="w-3.5 h-3.5 text-amber-300" />
              <span className="hidden sm:inline">{language === 'hi' ? 'लॉगिन / बदलें' : 'Login / Switch'}</span>
            </button>

          </div>

        </div>
      </div>
    </header>
  );
};
