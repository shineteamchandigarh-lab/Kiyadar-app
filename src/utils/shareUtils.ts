/**
 * Universal Share Utilities for Indian Housing Documents
 * Formats WhatsApp messages, SMS, and native Web Share
 */

export interface ShareDataPayload {
  title: string;
  text: string;
  url?: string;
  whatsappText?: string;
  smsText?: string;
  emailSubject?: string;
  emailBody?: string;
  documentType?: 'receipt' | 'agreement' | 'notice' | 'property' | 'reminder' | 'payment_confirmation';
}

export function openWhatsAppShare(text: string, phone?: string): void {
  const encodedText = encodeURIComponent(text);
  const cleanPhone = phone ? phone.replace(/\D/g, '') : '';
  const url = cleanPhone
    ? `https://wa.me/${cleanPhone}?text=${encodedText}`
    : `https://wa.me/?text=${encodedText}`;
  window.open(url, '_blank', 'noopener,noreferrer');
}

export function openSmsShare(body: string, phone?: string): void {
  const cleanPhone = phone ? phone.replace(/\D/g, '') : '';
  const encodedBody = encodeURIComponent(body);
  const url = `sms:${cleanPhone}?body=${encodedBody}`;
  window.location.href = url;
}

export function openEmailShare(subject: string, body: string, recipient?: string): void {
  const encodedSubject = encodeURIComponent(subject);
  const encodedBody = encodeURIComponent(body);
  const to = recipient || '';
  window.location.href = `mailto:${to}?subject=${encodedSubject}&body=${encodedBody}`;
}

export async function triggerNativeShare(payload: ShareDataPayload): Promise<{ success: boolean; error?: string }> {
  if (navigator.share) {
    try {
      await navigator.share({
        title: payload.title,
        text: payload.text,
        url: payload.url || window.location.href,
      });
      return { success: true };
    } catch (err: any) {
      if (err.name === 'AbortError') {
        return { success: false, error: 'User cancelled share' };
      }
      return { success: false, error: err.message };
    }
  }
  return { success: false, error: 'Web Share API not supported in browser' };
}
