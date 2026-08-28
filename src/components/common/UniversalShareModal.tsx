import React, { useState } from 'react';
import {
  Share2,
  MessageCircle,
  Mail,
  Send,
  Bluetooth,
  Copy,
  Check,
  Printer,
  Smartphone,
  ShieldCheck,
  X,
  FileText,
  ExternalLink,
} from 'lucide-react';
import { ShareDataPayload, openWhatsAppShare, openSmsShare, openEmailShare, triggerNativeShare } from '../../utils/shareUtils';
import { AppLanguage, getTranslation } from '../../utils/translations';

interface UniversalShareModalProps {
  isOpen: boolean;
  onClose: () => void;
  payload: ShareDataPayload | null;
  language?: AppLanguage;
}

export const UniversalShareModal: React.FC<UniversalShareModalProps> = ({
  isOpen,
  onClose,
  payload,
  language = 'hi',
}) => {
  const [copied, setCopied] = useState(false);
  const [targetPhone, setTargetPhone] = useState('');

  if (!isOpen || !payload) return null;

  const t = (key: any) => getTranslation((language as AppLanguage) || 'hi', key);

  const fullTextToShare = payload.whatsappText || payload.text;

  const handleCopy = () => {
    navigator.clipboard.writeText(fullTextToShare);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleNativeShare = async () => {
    const res = await triggerNativeShare(payload);
    if (res.success) {
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs animate-in fade-in">
      <div className="bg-[#FFFDF9] w-full max-w-lg rounded-3xl border-2 border-amber-200 shadow-2xl overflow-hidden animate-in zoom-in-95">
        
        {/* Indian Themed Header */}
        <div className="bg-gradient-to-r from-amber-600 via-orange-600 to-amber-700 p-5 text-white relative">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-2xl bg-white/20 backdrop-blur border border-white/30 flex items-center justify-center">
                <Share2 className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="font-bold text-base tracking-tight font-devanagari">
                  {language === 'hi' ? 'दस्तावेज़ व रसीद साझा करें' : 'Share Document & Receipt'}
                </h3>
                <p className="text-[11px] text-amber-100 font-devanagari">
                  {language === 'hi'
                    ? 'व्हाट्सएप, SMS, ईमेल या अन्य ऍप्स पर तुरंत भेजें'
                    : 'Send instantly via WhatsApp, SMS, Email or native apps'}
                </p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-5">
          
          {/* Document Preview Snippet */}
          <div className="bg-amber-50/70 border border-amber-200/80 rounded-2xl p-3.5 space-y-1.5">
            <div className="flex items-center justify-between text-xs font-bold text-amber-900">
              <span className="flex items-center gap-1.5 font-devanagari">
                <FileText className="w-4 h-4 text-amber-700" />
                {payload.title}
              </span>
              <span className="text-[10px] font-mono bg-amber-200/80 text-amber-900 px-2 py-0.5 rounded-full">
                100% SECURE
              </span>
            </div>
            <p className="text-xs text-slate-700 font-devanagari line-clamp-3 leading-relaxed whitespace-pre-line bg-white/80 p-2.5 rounded-xl border border-amber-100">
              {fullTextToShare}
            </p>
          </div>

          {/* Quick Phone Input for direct WhatsApp / SMS */}
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1 font-devanagari">
              {language === 'hi'
                ? 'प्राप्तकर्ता का मोबाइल नंबर (वैकल्पिक)'
                : "Recipient's Mobile Number (Optional)"}
            </label>
            <div className="flex gap-2">
              <div className="flex items-center gap-1 bg-slate-100 border border-slate-200 rounded-xl px-3 text-xs font-bold text-slate-700">
                <span>🇮🇳 +91</span>
              </div>
              <input
                type="tel"
                placeholder="98727 XXXXX"
                value={targetPhone}
                onChange={(e) => setTargetPhone(e.target.value)}
                className="flex-1 bg-white border border-slate-200 rounded-xl px-3.5 py-2 text-xs font-mono font-bold focus:outline-hidden focus:border-amber-600 focus:ring-1 focus:ring-amber-500"
              />
            </div>
          </div>

          {/* Multi-App Share Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            
            {/* WhatsApp */}
            <button
              onClick={() => openWhatsAppShare(fullTextToShare, targetPhone)}
              className="flex flex-col items-center justify-center p-3 rounded-2xl bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-emerald-800 transition-all hover:scale-[1.02] shadow-2xs group"
            >
              <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center mb-1.5 shadow-sm group-hover:scale-105 transition-transform">
                <MessageCircle className="w-5 h-5" />
              </div>
              <span className="text-xs font-bold font-devanagari">
                {language === 'hi' ? 'व्हाट्सएप' : 'WhatsApp'}
              </span>
              <span className="text-[10px] text-emerald-600 font-mono">1-Click</span>
            </button>

            {/* SMS */}
            <button
              onClick={() => openSmsShare(payload.smsText || payload.text, targetPhone)}
              className="flex flex-col items-center justify-center p-3 rounded-2xl bg-blue-50 hover:bg-blue-100 border border-blue-200 text-blue-800 transition-all hover:scale-[1.02] shadow-2xs group"
            >
              <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center mb-1.5 shadow-sm group-hover:scale-105 transition-transform">
                <Send className="w-5 h-5" />
              </div>
              <span className="text-xs font-bold font-devanagari">
                {language === 'hi' ? 'SMS संदेश' : 'SMS Text'}
              </span>
              <span className="text-[10px] text-blue-600 font-mono">Direct</span>
            </button>

            {/* Email / Gmail */}
            <button
              onClick={() => openEmailShare(payload.emailSubject || payload.title, payload.emailBody || fullTextToShare)}
              className="flex flex-col items-center justify-center p-3 rounded-2xl bg-rose-50 hover:bg-rose-100 border border-rose-200 text-rose-800 transition-all hover:scale-[1.02] shadow-2xs group"
            >
              <div className="w-10 h-10 rounded-xl bg-rose-600 text-white flex items-center justify-center mb-1.5 shadow-sm group-hover:scale-105 transition-transform">
                <Mail className="w-5 h-5" />
              </div>
              <span className="text-xs font-bold font-devanagari">
                {language === 'hi' ? 'ईमेल' : 'Email'}
              </span>
              <span className="text-[10px] text-rose-600 font-mono">Gmail</span>
            </button>

            {/* Native Mobile Sheet (Bluetooth / AirDrop / Installed Apps) */}
            <button
              onClick={handleNativeShare}
              className="flex flex-col items-center justify-center p-3 rounded-2xl bg-indigo-50 hover:bg-indigo-100 border border-indigo-200 text-indigo-800 transition-all hover:scale-[1.02] shadow-2xs group"
            >
              <div className="w-10 h-10 rounded-xl bg-indigo-600 text-white flex items-center justify-center mb-1.5 shadow-sm group-hover:scale-105 transition-transform">
                <Bluetooth className="w-5 h-5" />
              </div>
              <span className="text-xs font-bold font-devanagari">
                {language === 'hi' ? 'ब्लूटूथ / अन्य' : 'More Apps'}
              </span>
              <span className="text-[10px] text-indigo-600 font-mono">Nearby</span>
            </button>

          </div>

          {/* Action Row: Copy Text & Print */}
          <div className="flex items-center gap-2 pt-2 border-t border-slate-100">
            <button
              onClick={handleCopy}
              className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl border text-xs font-bold font-devanagari transition-all ${
                copied
                  ? 'bg-emerald-500 text-white border-emerald-600'
                  : 'bg-slate-100 hover:bg-slate-200 text-slate-800 border-slate-200'
              }`}
            >
              {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              <span>{copied ? (language === 'hi' ? 'कॉपी हो गया!' : 'Copied!') : (language === 'hi' ? 'टेक्स्ट कॉपी करें' : 'Copy Text')}</span>
            </button>

            <button
              onClick={() => {
                window.print();
              }}
              className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold font-devanagari transition-colors shadow-xs"
            >
              <Printer className="w-4 h-4 text-amber-400" />
              <span>{language === 'hi' ? 'प्रिंट / PDF' : 'Print / PDF'}</span>
            </button>
          </div>

        </div>

      </div>
    </div>
  );
};
