import React from 'react';
import { ShieldCheck, HeartHandshake, Home, CheckCircle2, Sparkles, Award } from 'lucide-react';

export const TrustIllustration: React.FC<{ language: 'hi' | 'en' }> = ({ language }) => {
  return (
    <div className="relative w-full max-w-4xl mx-auto overflow-hidden rounded-[2rem] bg-gradient-to-b from-[#0A192F] via-[#102A4C] to-[#0A192F] p-4 sm:p-8 border-2 border-amber-300/40 shadow-2xl">
      
      {/* Decorative Indian Saffron & Emerald Radial Background Glows */}
      <div className="absolute top-0 left-1/4 -translate-x-1/2 w-80 h-80 bg-[#FF9933]/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 translate-x-1/2 w-80 h-80 bg-[#138808]/15 rounded-full blur-3xl pointer-events-none" />
      
      {/* Subtle Rangoli / Mandala Watermark overlay */}
      <div className="absolute inset-0 opacity-5 pointer-events-none flex items-center justify-center">
        <svg viewBox="0 0 400 400" className="w-[500px] h-[500px] text-white">
          <circle cx="200" cy="200" r="180" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="8 8" />
          <circle cx="200" cy="200" r="140" fill="none" stroke="currentColor" strokeWidth="2" />
          <circle cx="200" cy="200" r="100" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="6 6" />
          <circle cx="200" cy="200" r="60" fill="none" stroke="currentColor" strokeWidth="2" />
          {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
            <line
              key={deg}
              x1="200"
              y1="20"
              x2="200"
              y2="60"
              stroke="currentColor"
              strokeWidth="2"
              transform={`rotate(${deg} 200 200)`}
            />
          ))}
        </svg>
      </div>

      {/* Main Illustration Layout: Modern House + Happy Landlord & Tenant Handshake */}
      <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-6">
        
        {/* Left Side: Modern Architectural Indian House & Trust Aura */}
        <div className="w-full lg:w-1/2 flex flex-col items-center">
          
          <div className="relative w-full max-w-sm">
            {/* Modern Indian Villa Graphic SVG */}
            <svg viewBox="0 0 420 320" className="w-full h-auto drop-shadow-2xl">
              <defs>
                <linearGradient id="skyGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#1E3A8A" />
                  <stop offset="60%" stopColor="#2563EB" />
                  <stop offset="100%" stopColor="#60A5FA" />
                </linearGradient>
                <linearGradient id="wallGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#FFFFFF" />
                  <stop offset="100%" stopColor="#F1F5F9" />
                </linearGradient>
                <linearGradient id="woodGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#D97706" />
                  <stop offset="100%" stopColor="#92400E" />
                </linearGradient>
                <linearGradient id="glassGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#93C5FD" stopOpacity="0.8" />
                  <stop offset="100%" stopColor="#3B82F6" stopOpacity="0.4" />
                </linearGradient>
                <linearGradient id="goldRoof" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#FF9933" />
                  <stop offset="50%" stopColor="#F59E0B" />
                  <stop offset="100%" stopColor="#D97706" />
                </linearGradient>
              </defs>

              {/* Background Sun & Horizon Glow */}
              <circle cx="210" cy="110" r="75" fill="#FEF08A" opacity="0.25" />
              <circle cx="210" cy="110" r="50" fill="#FBBF24" opacity="0.4" />

              {/* Modern Villa Structure Ground */}
              <ellipse cx="210" cy="285" rx="190" ry="25" fill="#138808" opacity="0.3" />
              <rect x="30" y="275" width="360" height="20" rx="10" fill="#047857" opacity="0.7" />

              {/* Main House Base (2-Storey Modern Indian Duplex) */}
              <rect x="90" y="110" width="240" height="165" rx="12" fill="url(#wallGrad)" stroke="#E2E8F0" strokeWidth="2" />
              
              {/* Wooden Accent Wall Panel */}
              <rect x="230" y="110" width="100" height="165" rx="8" fill="url(#woodGrad)" />

              {/* Modern Saffron/Gold Roof Canopy */}
              <path d="M 75 110 L 210 50 L 345 110 Z" fill="url(#goldRoof)" />
              <rect x="70" y="105" width="280" height="10" rx="5" fill="#B45309" />

              {/* Upper Floor Large Balcony with Glass Railing */}
              <rect x="110" y="130" width="100" height="60" rx="6" fill="url(#glassGrad)" stroke="#93C5FD" strokeWidth="1.5" />
              <rect x="105" y="180" width="110" height="8" rx="4" fill="#64748B" />
              <line x1="130" y1="130" x2="130" y2="180" stroke="#CBD5E1" strokeWidth="1" />
              <line x1="160" y1="130" x2="160" y2="180" stroke="#CBD5E1" strokeWidth="1" />
              <line x1="190" y1="130" x2="190" y2="180" stroke="#CBD5E1" strokeWidth="1" />

              {/* Upstairs Bedroom Window */}
              <rect x="245" y="135" width="70" height="45" rx="6" fill="url(#glassGrad)" stroke="#FDE68A" strokeWidth="1.5" />
              <circle cx="280" cy="157" r="8" fill="#FBBF24" opacity="0.5" />

              {/* Ground Floor Main Entrance Door (Teak Wood with Brass Handle) */}
              <rect x="245" y="200" width="55" height="75" rx="6" fill="#78350F" />
              <rect x="250" y="205" width="45" height="65" rx="4" fill="#92400E" />
              <circle cx="288" cy="240" r="3" fill="#FBBF24" />

              {/* Ground Floor Picture Living Room Glass Window */}
              <rect x="110" y="205" width="100" height="65" rx="8" fill="url(#glassGrad)" stroke="#93C5FD" strokeWidth="1.5" />
              <circle cx="160" cy="235" r="14" fill="#FBBF24" opacity="0.4" />

              {/* Planters & Ashoka/Neem Greenery */}
              <ellipse cx="70" cy="265" rx="25" ry="35" fill="#15803D" />
              <ellipse cx="65" cy="245" rx="20" ry="25" fill="#22C55E" />
              <ellipse cx="350" cy="265" rx="25" ry="35" fill="#15803D" />
              <ellipse cx="355" cy="245" rx="20" ry="25" fill="#22C55E" />

              {/* Floating Verified Badge on the House */}
              <g transform="translate(195, 80)">
                <circle cx="15" cy="15" r="20" fill="#0A192F" stroke="#D4AF37" strokeWidth="2.5" />
                <path d="M 9 15 L 14 20 L 22 10" fill="none" stroke="#22C55E" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
              </g>
            </svg>

            {/* Indian Tricolor & Gold Pill Badge over House */}
            <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 bg-white/95 backdrop-blur-md px-4 py-1.5 rounded-full shadow-lg border border-amber-300 flex items-center gap-2 whitespace-nowrap">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-[11px] font-bold text-slate-800 font-sans">
                {language === 'hi' ? 'शांति निकेतन हाइट्स · 100% सत्यापित' : 'Shanti Niketan Heights · Verified'}
              </span>
            </div>
          </div>
        </div>

        {/* Right Side: Landlord & Tenant Trust & Handshake Card */}
        <div className="w-full lg:w-1/2 space-y-4">
          
          {/* Main Handshake Card */}
          <div className="bg-gradient-to-br from-white/95 via-amber-50/90 to-white/95 backdrop-blur-md rounded-3xl p-5 sm:p-6 border-2 border-amber-300 shadow-xl text-slate-900">
            
            {/* Header with Mutual Respect Tag */}
            <div className="flex items-center justify-between gap-2 pb-3 border-b border-amber-200">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#FF9933] to-amber-600 text-white flex items-center justify-center shadow-md">
                  <HeartHandshake className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-amber-900 font-sans">
                    {language === 'hi' ? 'विश्वास एवं पारस्परिक सम्मान' : 'Mutual Trust & Transparency'}
                  </h4>
                  <p className="text-[11px] text-slate-600">
                    {language === 'hi' ? 'सफल और सुरक्षित किरायेदारी संबंध' : 'Harmonious Landlord & Tenant Bond'}
                  </p>
                </div>
              </div>
              <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-300">
                100% Safe
              </span>
            </div>

            {/* 3D Avatars & Handshake Showcase */}
            <div className="py-4 grid grid-cols-3 items-center text-center gap-2">
              
              {/* Landlord Avatar */}
              <div className="flex flex-col items-center space-y-1.5">
                <div className="relative">
                  <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-gradient-to-br from-amber-600 via-orange-500 to-amber-700 p-0.5 shadow-lg flex items-center justify-center">
                    <div className="w-full h-full bg-[#0A192F] rounded-[14px] flex flex-col items-center justify-center text-white overflow-hidden relative">
                      {/* Stylized Indian Kurta Landlord SVG */}
                      <svg viewBox="0 0 100 100" className="w-full h-full">
                        <circle cx="50" cy="35" r="18" fill="#FBBF24" />
                        <ellipse cx="50" cy="38" rx="14" ry="16" fill="#FDE68A" />
                        <circle cx="45" cy="35" r="2" fill="#1E293B" />
                        <circle cx="55" cy="35" r="2" fill="#1E293B" />
                        <path d="M 46 42 Q 50 46 54 42" stroke="#B45309" strokeWidth="2" fill="none" />
                        <path d="M 43 38 Q 50 39 57 38" stroke="#1E293B" strokeWidth="2" fill="none" />
                        {/* Saffron Kurta with Nehru Jacket */}
                        <path d="M 25 100 L 25 60 Q 50 55 75 60 L 75 100 Z" fill="#EA580C" />
                        <path d="M 38 60 L 50 85 L 62 60 Z" fill="#F59E0B" />
                        <circle cx="50" cy="68" r="2" fill="#FFFFFF" />
                        <circle cx="50" cy="76" r="2" fill="#FFFFFF" />
                      </svg>
                    </div>
                  </div>
                  <span className="absolute -bottom-1 -right-1 w-5 h-5 bg-amber-500 text-white rounded-full flex items-center justify-center text-[10px] shadow-sm font-bold">
                    ✓
                  </span>
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-900 leading-tight">
                    {language === 'hi' ? 'मकान-मालिक' : 'Landlord'}
                  </p>
                  <p className="text-[10px] text-amber-800 font-medium">
                    {language === 'hi' ? 'श्री सुम्मी गम्भीर' : 'Shri S. Gambhir'}
                  </p>
                </div>
              </div>

              {/* Handshake & Trust Sparkle Center */}
              <div className="flex flex-col items-center justify-center space-y-1">
                <div className="w-10 h-10 rounded-full bg-gradient-to-r from-amber-400 via-emerald-400 to-blue-500 p-0.5 shadow-md flex items-center justify-center">
                  <div className="w-full h-full bg-white rounded-full flex items-center justify-center text-amber-900">
                    <HeartHandshake className="w-5 h-5 text-amber-600 animate-pulse" />
                  </div>
                </div>
                <span className="text-[10px] font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                  {language === 'hi' ? 'हस्ताक्षरित' : 'Signed'}
                </span>
                <span className="text-[9px] text-slate-500 font-mono">11-Month Lease</span>
              </div>

              {/* Tenant Avatar */}
              <div className="flex flex-col items-center space-y-1.5">
                <div className="relative">
                  <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-gradient-to-br from-emerald-600 via-teal-500 to-emerald-800 p-0.5 shadow-lg flex items-center justify-center">
                    <div className="w-full h-full bg-[#0A192F] rounded-[14px] flex flex-col items-center justify-center text-white overflow-hidden relative">
                      {/* Stylized Modern Indian Tenant SVG */}
                      <svg viewBox="0 0 100 100" className="w-full h-full">
                        <circle cx="50" cy="35" r="18" fill="#FBBF24" />
                        <ellipse cx="50" cy="38" rx="14" ry="16" fill="#FDE68A" />
                        <circle cx="45" cy="35" r="2" fill="#1E293B" />
                        <circle cx="55" cy="35" r="2" fill="#1E293B" />
                        <path d="M 46 42 Q 50 46 54 42" stroke="#047857" strokeWidth="2" fill="none" />
                        {/* Smart Modern Shirt with Collar */}
                        <path d="M 25 100 L 25 60 Q 50 55 75 60 L 75 100 Z" fill="#0D9488" />
                        <path d="M 42 60 L 50 75 L 58 60 Z" fill="#CCFBF1" />
                        <circle cx="50" cy="70" r="1.5" fill="#0F766E" />
                        <circle cx="50" cy="78" r="1.5" fill="#0F766E" />
                      </svg>
                    </div>
                  </div>
                  <span className="absolute -bottom-1 -right-1 w-5 h-5 bg-emerald-500 text-white rounded-full flex items-center justify-center text-[10px] shadow-sm font-bold">
                    ✓
                  </span>
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-900 leading-tight">
                    {language === 'hi' ? 'किरायेदार' : 'Tenant'}
                  </p>
                  <p className="text-[10px] text-emerald-800 font-medium">
                    {language === 'hi' ? 'रोहन शर्मा (फ्लैट 302)' : 'Rohan Sharma'}
                  </p>
                </div>
              </div>

            </div>

            {/* 3 Pillars of Rental Harmony */}
            <div className="pt-3 border-t border-amber-200/80 grid grid-cols-3 gap-1.5 text-center">
              <div className="p-1.5 rounded-xl bg-amber-50 border border-amber-200">
                <span className="block text-[10px] font-bold text-amber-900">
                  {language === 'hi' ? 'कानूनी सुरक्षा' : 'Legal Safety'}
                </span>
                <span className="text-[9px] text-slate-600">SHCIL ई-स्टाम्प</span>
              </div>
              <div className="p-1.5 rounded-xl bg-emerald-50 border border-emerald-200">
                <span className="block text-[10px] font-bold text-emerald-900">
                  {language === 'hi' ? 'पारदर्शिता' : 'Zero Fraud'}
                </span>
                <span className="text-[9px] text-slate-600">1₹ HRA रसीद</span>
              </div>
              <div className="p-1.5 rounded-xl bg-blue-50 border border-blue-200">
                <span className="block text-[10px] font-bold text-blue-900">
                  {language === 'hi' ? 'समय पर UPI' : 'Direct UPI'}
                </span>
                <span className="text-[9px] text-slate-600">0% अतिरिक्त शुल्क</span>
              </div>
            </div>

          </div>

        </div>

      </div>

    </div>
  );
};
