import React, { useState } from 'react';
import { Share2 } from 'lucide-react';
import { UniversalShareModal } from './UniversalShareModal';
import { ShareDataPayload, triggerNativeShare } from '../../utils/shareUtils';
import { AppLanguage, getTranslation } from '../../utils/translations';

interface ShareButtonProps {
  payload: ShareDataPayload;
  language?: AppLanguage;
  variant?: 'primary' | 'secondary' | 'outline' | 'icon' | 'whatsapp';
  size?: 'sm' | 'md' | 'lg';
  label?: string;
  className?: string;
  preferModal?: boolean;
}

export const ShareButton: React.FC<ShareButtonProps> = ({
  payload,
  language = 'hi',
  variant = 'outline',
  size = 'md',
  label,
  className = '',
  preferModal = true,
}) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const t = (key: any) => getTranslation((language as AppLanguage) || 'hi', key);
  const defaultLabel = label || t('btnShare');

  const handleClick = async (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!preferModal && navigator.share) {
      const res = await triggerNativeShare(payload);
      if (!res.success && res.error !== 'User cancelled share') {
        setIsModalOpen(true);
      }
    } else {
      setIsModalOpen(true);
    }
  };

  const sizeClasses = {
    sm: 'px-2.5 py-1 text-xs gap-1 rounded-lg',
    md: 'px-3.5 py-2 text-xs gap-1.5 rounded-xl',
    lg: 'px-5 py-2.5 text-sm gap-2 rounded-2xl',
  };

  const variantClasses = {
    primary: 'bg-amber-600 hover:bg-amber-700 text-white font-bold shadow-xs',
    secondary: 'bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200 font-bold',
    outline: 'bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 font-semibold shadow-2xs',
    whatsapp: 'bg-emerald-600 hover:bg-emerald-700 text-white font-bold shadow-xs',
    icon: 'p-2 rounded-xl text-slate-600 hover:text-slate-900 hover:bg-slate-100 border border-slate-200/60',
  };

  return (
    <>
      <button
        onClick={handleClick}
        className={`inline-flex items-center justify-center font-devanagari transition-all active:scale-95 ${
          variant === 'icon' ? variantClasses.icon : `${sizeClasses[size]} ${variantClasses[variant]}`
        } ${className}`}
        title={defaultLabel}
      >
        <Share2 className={size === 'sm' ? 'w-3.5 h-3.5 text-amber-600' : 'w-4 h-4 text-amber-600'} />
        {variant !== 'icon' && <span>{defaultLabel}</span>}
      </button>

      <UniversalShareModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        payload={payload}
        language={language}
      />
    </>
  );
};
