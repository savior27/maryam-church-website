/**
 * Scroll to top of page
 */
export function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/**
 * Parse a date string safely in local time for YYYY-MM-DD dates
 * to avoid UTC-midnight off-by-one day shifts in negative timezones.
 */
export function parseDateSafe(dateString) {
  if (!dateString) return null;
  const str = String(dateString).trim();
  const isoDayMatch = /^(\d{4})-(\d{2})-(\d{2})$/.exec(str);
  if (isoDayMatch) {
    const [, y, m, d] = isoDayMatch;
    return new Date(Number(y), Number(m) - 1, Number(d));
  }
  const parsed = new Date(str);
  return Number.isNaN(parsed.getTime()) ? null : parsed;
}

/**
 * Format a date string to a readable format
 */
export function formatDate(dateString, locale = 'en-US') {
  const date = parseDateSafe(dateString);
  if (!date) return dateString || '';
  return date.toLocaleDateString(locale, {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

/**
 * Format phone number for display
 */
export function formatPhone(phone) {
  if (!phone || phone.includes('X')) return phone;
  return phone;
}

/**
 * Check if a config value is still a placeholder
 */
export function isPlaceholder(value) {
  if (!value || typeof value !== 'string') return true;
  const normalized = value.trim().toLowerCase();
  return (
    normalized === '' ||
    normalized.includes('to be provided') ||
    normalized.includes('to be updated') ||
    normalized.includes('to be confirmed') ||
    normalized.includes('for check') ||
    normalized.includes('xxxxxxxxx') ||
    normalized.includes('[')
  );
}

/**
 * Check if church admin phone is verified for live dialing
 */
export function hasVerifiedPhone(admin) {
  return Boolean(admin?.phone && !admin.phonePlaceholder && !isPlaceholder(admin.phone));
}

/**
 * Check if church admin email is verified for mailto links
 */
export function hasVerifiedEmail(admin) {
  return Boolean(admin?.email && !isPlaceholder(admin.email));
}

/**
 * Resolve localized field from an item object supporting en, am, and om
 */
export function getLocalizedField(item, field, lang) {
  if (!item) return '';
  if (lang === 'am' && item[`${field}Amharic`]) {
    return item[`${field}Amharic`];
  }
  if (lang === 'om' && item[`${field}Oromo`]) {
    return item[`${field}Oromo`];
  }
  return item[field] || '';
}

/**
 * Resolve localized church name from churchConfig
 */
export function getLocalizedChurchName(config, lang) {
  if (!config) return '';
  if (lang === 'am') return config.churchNameAmharic || config.churchName;
  if (lang === 'om') return config.churchNameOromo || config.churchName;
  return config.churchName;
}

/**
 * Resolve localized full address from churchConfig
 */
export function getLocalizedAddress(address, lang) {
  if (!address) return '';
  if (lang === 'am') return address.fullAmharic || address.full;
  if (lang === 'om') return address.fullOromo || address.full;
  return address.full;
}

/**
 * Generate WhatsApp chat link
 */
export function getWhatsAppLink(number) {
  if (!number) return null;
  const cleaned = number.replace(/[^\d+]/g, '');
  return `https://wa.me/${cleaned.replace('+', '')}`;
}

/**
 * Generate Google Maps directions link
 */
export function getDirectionsLink(address) {
  if (!address) return null;
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(address)}`;
}

