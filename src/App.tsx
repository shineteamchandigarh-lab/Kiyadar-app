import React, { useState } from 'react';
import { RentProvider, useRent } from './context/RentContext';
import { Navbar } from './components/Navbar';
import { LoginModal } from './components/LoginModal';
import { FrontScreen } from './components/home/FrontScreen';
import { SuperAdminDashboard } from './components/admin/SuperAdminDashboard';
import { LandlordDashboard } from './components/landlord/LandlordDashboard';
import { TenantDashboard } from './components/tenant/TenantDashboard';
import { CustomerCareDashboard } from './components/customercare/CustomerCareDashboard';
import {
  Building2,
  User,
  ShieldCheck,
  CreditCard,
  TrendingUp,
  FileText,
  Sparkles,
  Shield,
  Smartphone,
  Headphones,
  Languages,
  Stamp,
  Phone,
  Landmark,
  ArrowLeft,
  Home,
} from 'lucide-react';
import { formatIndianPhone } from './utils/indianFormatters';

const AppContent: React.FC = () => {
  const { role, setRole, currentTenant, landlord, superAdmin, superAdminRegisteredMobile, language, setLanguage, t } = useRent();
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [showFirstTimeGuide, setShowFirstTimeGuide] = useState(true);
  const [activeView, setActiveView] = useState<'front' | 'workspace'>('front');

  const handleEnterPortal = (targetRole: 'landlord' | 'tenant' | 'customer_care' | 'super_admin', subTab?: string) => {
    setRole(targetRole);
    setActiveView('workspace');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-slate-900 flex flex-col font-devanagari antialiased selection:bg-[#0A192F] selection:text-[#F3E5AB]">
      
      {/* Top Navigation with Summi Gambhir Corporation Branding */}
      <Navbar
        onOpenLoginModal={() => setIsLoginModalOpen(true)}
        activeView={activeView}
        setActiveView={setActiveView}
      />

      {/* Interactive Indian RBAC & Corporate Status Banner */}
      {showFirstTimeGuide && (
        <div className="bg-gradient-to-r from-[#060E1E] via-[#0A192F] to-[#0E244D] text-[#F3E5AB] border-b border-[#D4AF37]/30 text-xs px-4 py-2.5 shadow-inner">
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-slate-200">
              <span className="p-1 rounded-md bg-[#FF9933]/20 text-[#FF9933] border border-[#FF9933]/40">
                <Home className="w-3.5 h-3.5" />
              </span>
              <span>
                <strong className="text-white font-heading-hindi text-sm">
                  किरायदार (Kirayadar):
                </strong>{' '}
                {activeView === 'front' ? (
                  <span className="text-[#F3E5AB]">
                    {language === 'hi'
                      ? 'मकान-मालिक व किरायेदार का विश्वसनीय डिजिटल रेंट साथी'
                      : 'Trust, Safety & Mutual Respect Portal'}
                  </span>
                ) : (
                  <>
                    {language === 'hi' ? 'सक्रिय पोर्टल:' : 'Active Module:'}{' '}
                    <span className="text-[#F3E5AB] font-bold uppercase tracking-wider">
                      {role === 'super_admin'
                        ? 'सुपर एडमिन (Super Admin)'
                        : role === 'customer_care'
                        ? 'कस्टमर केयर (Customer Care)'
                        : role === 'landlord'
                        ? 'मकान-मालिक पोर्टल (Landlord)'
                        : 'किरायेदार मोबाइल (Tenant)'}
                    </span>
                  </>
                )}
                {' · '}
                {language === 'hi'
                  ? 'हेल्पलाइन 24x7:'
                  : 'Concierge 24x7:'}{' '}
                <strong className="text-[#F3E5AB] font-mono">+91 {superAdminRegisteredMobile}</strong>
              </span>
            </div>
            <div className="flex items-center gap-3">
              {activeView === 'workspace' ? (
                <button
                  onClick={() => setActiveView('front')}
                  className="text-[11px] text-[#F3E5AB] hover:text-white font-bold flex items-center gap-1 underline underline-offset-2"
                >
                  <ArrowLeft className="w-3 h-3" />
                  <span>{language === 'hi' ? 'वापस होम स्क्रीन' : 'Back to Home Screen'}</span>
                </button>
              ) : (
                <button
                  onClick={() => setActiveView('workspace')}
                  className="text-[11px] text-[#F3E5AB] hover:text-white font-bold underline underline-offset-2"
                >
                  {language === 'hi' ? 'कार्यक्षेत्र (Workspace) खोलें' : 'Open Workspace'}
                </button>
              )}
              <button
                onClick={() => setIsLoginModalOpen(true)}
                className="text-[11px] text-slate-300 hover:text-white font-bold"
              >
                {language === 'hi' ? 'लॉगिन / रोल बदलें' : 'Switch Role'}
              </button>
              <button
                onClick={() => setShowFirstTimeGuide(false)}
                className="text-[#D4AF37] hover:text-white text-xs px-1"
                title="Dismiss"
              >
                ✕
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main Content Area: Either Front Screen or Selected Role Dashboard */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {activeView === 'front' ? (
          <FrontScreen
            onEnterPortal={handleEnterPortal}
            onOpenLoginModal={() => setIsLoginModalOpen(true)}
          />
        ) : role === 'super_admin' ? (
          <SuperAdminDashboard />
        ) : role === 'customer_care' ? (
          <CustomerCareDashboard />
        ) : role === 'landlord' ? (
          <LandlordDashboard />
        ) : (
          <TenantDashboard />
        )}
      </main>

      {/* Premium Corporate Footer */}
      <footer className="bg-[#0A192F] text-slate-300 border-t-2 border-[#D4AF37]/40 mt-auto py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs">
          
          <div className="flex flex-col sm:flex-row items-center gap-3 text-center sm:text-left">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#FF9933] to-[#EA580C] text-white flex items-center justify-center font-black text-xs shadow-md">
              <Home className="w-4 h-4 text-white" />
            </div>
            <div>
              <div className="font-extrabold text-white text-base tracking-wide font-heading-hindi flex items-center gap-2">
                <span>किरायदार</span>
                <span className="text-xs font-mono text-[#F3E5AB] font-sans">(Kirayadar)</span>
              </div>
              <p className="text-[11px] text-[#F3E5AB] font-serif italic">
                Powered by Summi Gambhir Corporation
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 text-slate-300">
            <a
              href="tel:9872722722"
              className="flex items-center gap-1 text-[#F3E5AB] hover:text-white font-mono font-bold"
            >
              <Phone className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>कस्टमर केयर: +91 9872722722</span>
            </a>
            <span className="text-[#D4AF37]/50">·</span>
            <span>SHCIL ई-स्टाम्प व HRA धारा 10(13A) अधिकृत</span>
            <span className="text-[#D4AF37]/50">·</span>
            <span className="font-mono text-[11px] text-[#F3E5AB]">v4.2.0 Corporate</span>
          </div>

        </div>
      </footer>

      {/* Login & Switch Role Modal */}
      {isLoginModalOpen && (
        <LoginModal
          isOpen={isLoginModalOpen}
          onClose={() => setIsLoginModalOpen(false)}
        />
      )}

    </div>
  );
};

export function App() {
  return (
    <RentProvider>
      <AppContent />
    </RentProvider>
  );
}

export default App;
