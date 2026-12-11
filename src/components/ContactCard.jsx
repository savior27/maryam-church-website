import { Phone, MessageCircle, MapPin, Mail, UserCheck } from 'lucide-react';
import churchConfig from '../data/churchConfig';
import { useLanguage } from '../i18n/LanguageContext';
import {
  isPlaceholder,
  hasVerifiedPhone,
  hasVerifiedEmail,
  getLocalizedAddress,
  getWhatsAppLink,
  getDirectionsLink,
} from '../utils';

/**
 * ContactCard Component
 *
 * Admin contact and direct reach card with Call, WhatsApp,
 * Email, and Map Directions actions with complete multi-language support.
 */
export default function ContactCard() {
  const { t, currentLanguage } = useLanguage();
  const admin = churchConfig.admin || {};
  const address = churchConfig.address || {};
  const map = churchConfig.map || {};

  const phoneVerified = hasVerifiedPhone(admin);
  const emailVerified = hasVerifiedEmail(admin);
  const isAddressPlaceholder = isPlaceholder(address.full);
  const isNamePlaceholder = isPlaceholder(admin.name);

  const hasWhatsApp = Boolean(admin.whatsapp && !isPlaceholder(admin.whatsapp));
  const whatsAppLink = hasWhatsApp ? getWhatsAppLink(admin.whatsapp) : null;

  const localizedAddress = getLocalizedAddress(address, currentLanguage);
  const directionsUrl =
    map.googleMapsUrl || (!isAddressPlaceholder ? getDirectionsLink(address.full) : null);

  const displayTitle =
    currentLanguage === 'am'
      ? admin.titleAmharic || t('contact.administrator')
      : currentLanguage === 'om'
      ? admin.titleOromo || t('contact.administrator')
      : t('contact.administrator') || admin.title;

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100 max-w-md w-full">
      {/* Header with Admin Info */}
      <div className="flex items-start gap-4 pb-5 border-b border-gray-100 mb-5">
        <div className="w-12 h-12 rounded-full bg-burgundy/10 text-burgundy flex items-center justify-center flex-shrink-0">
          <Phone className="w-5 h-5" aria-hidden="true" />
        </div>
        <div className="min-w-0">
          <span className="text-xs uppercase tracking-wider font-semibold text-gold-dark font-body block">
            {t('contact.directAssistance') || 'Direct Assistance'}
          </span>
          <h3 className="font-heading text-lg font-bold text-charcoal truncate">
            {displayTitle}
          </h3>
          {!isNamePlaceholder && admin.name && (
            <p className="text-xs text-charcoal/75 flex items-center gap-1 mt-0.5">
              <UserCheck className="w-3.5 h-3.5 text-gold-dark" aria-hidden="true" />
              <span>{admin.name}</span>
            </p>
          )}
          <p className="text-sm sm:text-base font-semibold text-burgundy mt-1">
            {phoneVerified
              ? admin.phone
              : t('contact.phonePendingText') || 'Phone number pending confirmation'}
          </p>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="space-y-3 mb-5">
        {/* Call Now Button */}
        {phoneVerified ? (
          <a
            href={`tel:${admin.phone}`}
            className="flex items-center justify-center gap-2 w-full py-3 px-4 bg-burgundy hover:bg-burgundy-light text-white font-medium rounded-lg transition-colors shadow-sm text-sm"
          >
            <Phone className="w-4 h-4" aria-hidden="true" />
            <span>{t('contact.callNow') || 'Call Now'}</span>
          </a>
        ) : (
          <button
            type="button"
            disabled
            className="flex items-center justify-center gap-2 w-full py-3 px-4 bg-burgundy/55 text-white/90 font-medium rounded-lg cursor-not-allowed text-sm"
          >
            <Phone className="w-4 h-4" aria-hidden="true" />
            <span>{t('contact.callPending') || 'Call Now (Pending Setup)'}</span>
          </button>
        )}

        {/* WhatsApp Button (conditional) */}
        {hasWhatsApp && whatsAppLink ? (
          <a
            href={whatsAppLink}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 w-full py-3 px-4 bg-[#1f9d4d] hover:bg-[#198741] text-white font-medium rounded-lg transition-colors shadow-sm text-sm"
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            <span>{t('contact.chatWhatsApp') || 'WhatsApp Message'}</span>
          </a>
        ) : (
          <button
            type="button"
            disabled
            className="flex items-center justify-center gap-2 w-full py-3 px-4 bg-[#1f9d4d]/45 text-white/90 font-medium rounded-lg cursor-not-allowed text-sm"
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            <span>{t('contact.whatsappPending') || 'WhatsApp (Pending)'}</span>
          </button>
        )}

        {/* Get Directions Button */}
        {directionsUrl ? (
          <a
            href={directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 w-full py-3 px-4 bg-charcoal hover:bg-charcoal-light text-white font-medium rounded-lg transition-colors shadow-sm text-sm"
            aria-label={`${t('contact.getDirections') || 'Get Directions'} — ${localizedAddress}`}
          >
            <MapPin className="w-4 h-4 text-gold" aria-hidden="true" />
            <span>{t('contact.getDirections') || 'Get Directions'}</span>
          </a>
        ) : (
          <button
            type="button"
            disabled
            className="flex items-center justify-center gap-2 w-full py-3 px-4 bg-charcoal/60 text-white/85 font-medium rounded-lg cursor-not-allowed text-sm"
          >
            <MapPin className="w-4 h-4 text-gold/70" aria-hidden="true" />
            <span>{t('contact.directionsPending') || 'Directions (Pending Map)'}</span>
          </button>
        )}
      </div>

      {/* Email Link (if available and not placeholder) */}
      {emailVerified && admin.email && (
        <div className="pt-3 border-t border-gray-100 text-center">
          <a
            href={`mailto:${admin.email}`}
            className="inline-flex items-center gap-2 text-xs sm:text-sm text-charcoal/80 hover:text-burgundy transition-colors break-all"
          >
            <Mail className="w-4 h-4 text-gold-dark flex-shrink-0" aria-hidden="true" />
            <span>{admin.email}</span>
          </a>
        </div>
      )}
    </div>
  );
}

export { ContactCard };

