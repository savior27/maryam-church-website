import { useState } from 'react';
import {
  Phone,
  MessageCircle,
  Mail,
  MapPin,
  Clock,
  ExternalLink,
  Navigation,
  Copy,
  CheckCircle,
  Send,
} from 'lucide-react';
import { useDocumentTitle, useCopyToClipboard } from '../hooks';
import { useLanguage } from '../i18n/LanguageContext';
import ContactCard from '../components/ContactCard';
import PageHero from '../components/PageHero';
import NoticeBanner from '../components/NoticeBanner';
import SectionHeading from '../components/SectionHeading';
import churchConfig from '../data/churchConfig';
import {
  isPlaceholder,
  hasVerifiedPhone,
  hasVerifiedEmail,
  getLocalizedAddress,
  getLocalizedField,
  getWhatsAppLink,
  getDirectionsLink,
} from '../utils';

/**
 * Church Contact Page
 * Displays admin reach cards, quick action channels (Call, WhatsApp, Email),
 * verified sanctuary address, office hours, interactive map container,
 * and a frontend-only Prayer Request & Parish Inquiry Composer.
 */
export default function Contact() {
  const { t, currentLanguage } = useLanguage();

  useDocumentTitle(t('contact.title') || 'Contact Us');

  const admin = churchConfig.admin || {};
  const address = churchConfig.address || {};
  const map = churchConfig.map || {};

  const phoneVerified = hasVerifiedPhone(admin);
  const emailVerified = hasVerifiedEmail(admin);
  const isAddressPlaceholder = isPlaceholder(address.full);
  const isMapEmbedValid = Boolean(map.embedUrl && !isPlaceholder(map.embedUrl));

  const hasWhatsApp = Boolean(admin.whatsapp && !isPlaceholder(admin.whatsapp));
  const whatsAppLink = hasWhatsApp ? getWhatsAppLink(admin.whatsapp) : null;

  const localizedAddress = getLocalizedAddress(address, currentLanguage);
  const localizedSubAddress = [
    getLocalizedField(address, 'woreda', currentLanguage),
    getLocalizedField(address, 'zone', currentLanguage),
    getLocalizedField(address, 'region', currentLanguage),
    getLocalizedField(address, 'country', currentLanguage),
  ]
    .filter((val) => val && !isPlaceholder(val))
    .join(', ');

  const directionsUrl =
    map.googleMapsUrl ||
    (!isAddressPlaceholder ? getDirectionsLink(address.full) : null) ||
    'https://maps.google.com';

  // Frontend-only Prayer Request & Inquiry Composer state
  const [senderName, setSenderName] = useState('');
  const [topic, setTopic] = useState('prayer');
  const [messageText, setMessageText] = useState('');
  const [composerError, setComposerError] = useState('');
  const { copied, copy } = useCopyToClipboard();

  const topicLabels = {
    prayer: t('contact.composer.topics.prayer') || 'Prayer Request & Blessing',
    sacraments: t('contact.composer.topics.sacraments') || 'Baptism / Marriage / Counseling',
    building: t('contact.composer.topics.building') || 'Church Building Support',
    general: t('contact.composer.topics.general') || 'General Parish Inquiry',
  };

  const buildFormattedDraft = () => {
    const selectedTopic = topicLabels[topic] || topicLabels.general;
    return [
      `${churchConfig.churchName}`,
      `Topic: ${selectedTopic}`,
      `From: ${senderName.trim()}`,
      '',
      messageText.trim(),
    ].join('\n');
  };

  const handleCopyDraft = (e) => {
    e.preventDefault();
    if (!senderName.trim() || !messageText.trim()) {
      setComposerError(t('contact.composer.validationError') || 'Please enter your name and message first.');
      return;
    }
    setComposerError('');
    copy(buildFormattedDraft());
  };

  const handleMailtoDraft = () => {
    if (!senderName.trim() || !messageText.trim()) {
      setComposerError(t('contact.composer.validationError') || 'Please enter your name and message first.');
      return;
    }
    setComposerError('');
    const subject = encodeURIComponent(`[St. Mary Ketabero] ${topicLabels[topic] || ''}`);
    const body = encodeURIComponent(buildFormattedDraft());
    const targetEmail = emailVerified ? admin.email : '';
    window.location.href = `mailto:${targetEmail}?subject=${subject}&body=${body}`;
  };

  return (
    <div className="bg-ivory min-h-screen pb-24">
      <PageHero
        title={t('contact.title') || 'Contact Us'}
        subtitle={t('contact.subtitle')}
        breadcrumbLabel={t('nav.contact') || t('contact.title') || 'Contact Us'}
        backgroundImage="https://images.unsplash.com/photo-1548407260-da850faa41e8?w=1600&auto=format&fit=crop&q=80"
        imageAlt="St. Mary Church Contact"
      />

      {/* Main Container */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 md:pt-16 space-y-12">
        {/* Notice Banner */}
        <div className="max-w-3xl mx-auto">
          <NoticeBanner
            message={
              t('contact.noticePlaceholder') ||
              'Official church phone numbers and exact GPS coordinates for St. Mary Church in Ketabero will be updated upon church administration confirmation.'
            }
          />
        </div>

        {/* Quick Contact Options (Three cards in a row) */}
        <section aria-labelledby="quick-contact-heading">
          <h2 id="quick-contact-heading" className="sr-only">
            {t('contact.label') || 'Quick Contact Options'}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* 1. Call Us */}
            <div className="bg-white rounded-2xl shadow-sm hover:shadow-lg transition-all p-6 sm:p-8 flex flex-col items-center text-center border border-gray-100 border-t-4 border-t-burgundy">
              <div className="w-14 h-14 rounded-full bg-burgundy/10 text-burgundy flex items-center justify-center mb-4">
                <Phone className="w-7 h-7" aria-hidden="true" />
              </div>
              <h3 className="font-heading text-xl font-bold text-charcoal mb-1">
                {t('contact.callUs') || 'Call Us'}
              </h3>
              <p className="text-xs text-charcoal/65 mb-3 uppercase tracking-wider font-semibold">
                {t('contact.parishOffice') || 'Parish Office & Inquiries'}
              </p>
              <p className="text-sm font-semibold text-charcoal mb-6 min-h-[2.5rem] flex items-center justify-center break-words max-w-full">
                {phoneVerified ? admin.phone : (t('contact.phonePendingText') || 'Pending confirmation')}
              </p>
              {phoneVerified ? (
                <a
                  href={`tel:${admin.phone}`}
                  className="mt-auto w-full py-2.5 px-4 rounded-lg bg-burgundy hover:bg-burgundy-light text-white text-sm font-medium transition-colors shadow-xs"
                >
                  {t('contact.callNow') || 'Call Now'}
                </a>
              ) : (
                <button
                  type="button"
                  disabled
                  className="mt-auto w-full py-2.5 px-4 rounded-lg bg-burgundy/55 text-white/90 text-sm font-medium cursor-not-allowed"
                >
                  {t('contact.callPending') || 'Call Now (Pending)'}
                </button>
              )}
            </div>

            {/* 2. WhatsApp */}
            <div className="bg-white rounded-2xl shadow-sm hover:shadow-lg transition-all p-6 sm:p-8 flex flex-col items-center text-center border border-gray-100 border-t-4 border-t-green-deep">
              <div className="w-14 h-14 rounded-full bg-[#1f9d4d]/15 text-[#1f9d4d] flex items-center justify-center mb-4">
                <MessageCircle className="w-7 h-7" aria-hidden="true" />
              </div>
              <h3 className="font-heading text-xl font-bold text-charcoal mb-1">
                {t('contact.whatsapp') || 'WhatsApp'}
              </h3>
              <p className="text-xs text-charcoal/65 mb-3 uppercase tracking-wider font-semibold">
                {t('contact.directMessaging') || 'Direct Messaging'}
              </p>
              <p className="text-sm font-semibold text-charcoal mb-6 min-h-[2.5rem] flex items-center justify-center break-words max-w-full">
                {hasWhatsApp ? admin.whatsapp : (t('contact.availableSoon') || 'Available soon')}
              </p>
              {hasWhatsApp && whatsAppLink ? (
                <a
                  href={whatsAppLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-auto w-full py-2.5 px-4 rounded-lg bg-[#1f9d4d] hover:bg-[#198741] text-white text-sm font-medium transition-colors shadow-xs"
                >
                  {t('contact.chatWhatsApp') || 'Chat on WhatsApp'}
                </a>
              ) : (
                <button
                  type="button"
                  disabled
                  className="mt-auto w-full py-2.5 px-4 rounded-lg bg-[#1f9d4d]/45 text-white/90 text-sm font-medium cursor-not-allowed"
                >
                  {t('contact.whatsappPending') || 'WhatsApp (Pending)'}
                </button>
              )}
            </div>

            {/* 3. Email */}
            <div className="bg-white rounded-2xl shadow-sm hover:shadow-lg transition-all p-6 sm:p-8 flex flex-col items-center text-center border border-gray-100 border-t-4 border-t-gold">
              <div className="w-14 h-14 rounded-full bg-gold/15 text-gold-dark flex items-center justify-center mb-4">
                <Mail className="w-7 h-7" aria-hidden="true" />
              </div>
              <h3 className="font-heading text-xl font-bold text-charcoal mb-1">
                {t('contact.email') || 'Email'}
              </h3>
              <p className="text-xs text-charcoal/65 mb-3 uppercase tracking-wider font-semibold">
                {t('contact.writtenInquiries') || 'Written Inquiries'}
              </p>
              <p className="text-sm font-semibold text-charcoal mb-6 min-h-[2.5rem] flex items-center justify-center break-words max-w-full">
                {emailVerified ? admin.email : (t('contact.availableSoon') || 'Available soon')}
              </p>
              {emailVerified ? (
                <a
                  href={`mailto:${admin.email}`}
                  className="mt-auto w-full py-2.5 px-4 rounded-lg bg-charcoal hover:bg-charcoal-light text-white text-sm font-medium transition-colors shadow-xs"
                >
                  {t('contact.sendEmail') || 'Send Email'}
                </a>
              ) : (
                <button
                  type="button"
                  disabled
                  className="mt-auto w-full py-2.5 px-4 rounded-lg bg-charcoal/50 text-white/90 text-sm font-medium cursor-not-allowed"
                >
                  {t('contact.emailPending') || 'Send Email (Pending)'}
                </button>
              )}
            </div>
          </div>
        </section>

        {/* Two-Column Layout (Desktop: Left Contact Info & Hours, Right Location/Map) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Contact Information */}
          <div className="lg:col-span-5 space-y-6">
            <div className="flex justify-center lg:justify-start">
              <ContactCard />
            </div>

            {/* Office Hours Card */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-gold/15 text-gold-dark flex items-center justify-center flex-shrink-0">
                  <Clock className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <span className="text-xs uppercase tracking-wider font-semibold text-gold-dark">
                    {t('contact.timetable') || 'Parish Timetable'}
                  </span>
                  <h3 className="font-heading text-lg font-bold text-charcoal">
                    {t('contact.officeHours') || 'Office Hours'}
                  </h3>
                </div>
              </div>
              <div className="p-4 rounded-lg bg-ivory border border-gray-100">
                <p className="text-sm text-charcoal/85 leading-relaxed font-medium">
                  {t('contact.officeHoursSchedule') || 'Confirmed weekly by parish administration'}
                </p>
                <p className="text-xs text-charcoal/70 mt-1">
                  {t('contact.officeHoursDesc') ||
                    'Clergy counseling and parish administration schedule will be posted here.'}
                </p>
              </div>
            </div>

            {/* Address Card */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-burgundy/10 text-burgundy flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <span className="text-xs uppercase tracking-wider font-semibold text-burgundy">
                    {t('contact.parishLocation') || 'Parish Location'}
                  </span>
                  <h3 className="font-heading text-lg font-bold text-charcoal">
                    {t('contact.physicalAddress') || 'Physical Address'}
                  </h3>
                </div>
              </div>
              <div className="p-4 rounded-lg bg-ivory border border-gray-100 space-y-2">
                <p className="text-sm font-semibold text-charcoal">
                  {localizedAddress || t('contact.address')}
                </p>
                {localizedSubAddress && (
                  <p className="text-xs text-charcoal/75">{localizedSubAddress}</p>
                )}
              </div>
            </div>
          </div>

          {/* Right Column: Location & Google Maps */}
          <div className="lg:col-span-7 bg-white rounded-xl shadow-sm border border-gray-100 p-6 flex flex-col justify-between">
            <div className="mb-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Navigation className="w-5 h-5 text-gold-dark" aria-hidden="true" />
                <h3 className="font-heading text-xl font-bold text-charcoal">
                  {t('contact.parishMap') || 'Parish Map & Sanctuary Directions'}
                </h3>
              </div>
            </div>

            <div className="w-full rounded-xl overflow-hidden bg-ivory border border-gray-200 mb-6 min-h-[260px] sm:min-h-[360px] md:min-h-[440px] flex items-center justify-center">
              {isMapEmbedValid ? (
                <iframe
                  title={t('contact.parishMap') || 'Church Location Map'}
                  src={map.embedUrl}
                  className="w-full h-[400px] md:h-[480px] border-0"
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              ) : (
                <div className="p-8 text-center max-w-md">
                  <div className="w-16 h-16 rounded-full bg-gold/15 text-gold-dark flex items-center justify-center mx-auto mb-4">
                    <MapPin className="w-8 h-8" aria-hidden="true" />
                  </div>
                  <h4 className="font-heading text-lg font-bold text-charcoal mb-2">
                    {t('contact.interactiveMap') || 'Interactive Map'}
                  </h4>
                  <p className="text-sm text-charcoal/75 leading-relaxed mb-4">
                    {t('contact.mapPendingDesc') ||
                      'Map location will be added when verified coordinates are provided.'}
                  </p>
                  <span className="inline-block text-xs uppercase tracking-wider text-gold-dark font-semibold bg-gold/10 px-3 py-1 rounded-full border border-gold/25">
                    {t('contact.coordinatesPending') || 'Geographic Coordinates Pending'}
                  </span>
                </div>
              )}
            </div>

            <div>
              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 px-6 rounded-full bg-green-deep hover:bg-green-deep-light text-white font-semibold flex items-center justify-center gap-2 transition-colors shadow-sm text-sm sm:text-base group"
              >
                <MapPin className="w-4 h-4 text-gold group-hover:scale-110 transition-transform" aria-hidden="true" />
                <span>{t('contact.getDirections') || 'Get Directions in Google Maps'}</span>
                <ExternalLink className="w-4 h-4 text-white/75" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* Frontend-Only Prayer Request & Parish Inquiry Composer */}
        <section
          aria-labelledby="inquiry-composer-heading"
          className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sm:p-8 md:p-10 max-w-4xl mx-auto"
        >
          <SectionHeading
            label={t('contact.composer.label') || 'Parish & Prayer Request'}
            title={t('contact.composer.title') || 'Prepare a Message or Prayer Request'}
            subtitle={
              t('contact.composer.subtitle') ||
              'Draft an inquiry, blessing request, or building support note to copy or send using your own email or messaging app.'
            }
          />

          <form onSubmit={handleCopyDraft} className="space-y-5" noValidate>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label htmlFor="composer-name" className="block text-xs font-semibold uppercase tracking-wider text-charcoal/80 mb-1.5">
                  {t('contact.composer.nameLabel') || 'Your Full Name'}
                </label>
                <input
                  id="composer-name"
                  type="text"
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                  placeholder={t('contact.composer.namePlaceholder') || 'Enter your full name'}
                  className="w-full px-4 py-3 rounded-xl bg-ivory border border-gray-200 text-base sm:text-sm text-charcoal focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold"
                />
              </div>

              <div>
                <label htmlFor="composer-topic" className="block text-xs font-semibold uppercase tracking-wider text-charcoal/80 mb-1.5">
                  {t('contact.composer.topicLabel') || 'Inquiry Topic'}
                </label>
                <select
                  id="composer-topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-ivory border border-gray-200 text-base sm:text-sm text-charcoal focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold"
                >
                  <option value="prayer">{topicLabels.prayer}</option>
                  <option value="sacraments">{topicLabels.sacraments}</option>
                  <option value="building">{topicLabels.building}</option>
                  <option value="general">{topicLabels.general}</option>
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="composer-message" className="block text-xs font-semibold uppercase tracking-wider text-charcoal/80 mb-1.5">
                {t('contact.composer.messageLabel') || 'Your Message'}
              </label>
              <textarea
                id="composer-message"
                rows={4}
                value={messageText}
                onChange={(e) => setMessageText(e.target.value)}
                placeholder={
                  t('contact.composer.messagePlaceholder') ||
                  'Write your prayer request, question, or message for the parish clergy...'
                }
                className="w-full px-4 py-3 rounded-xl bg-ivory border border-gray-200 text-base sm:text-sm text-charcoal focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold"
              />
            </div>

            {composerError && (
              <p role="alert" className="text-xs sm:text-sm font-medium text-burgundy">
                {composerError}
              </p>
            )}

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-burgundy hover:bg-burgundy-light text-white text-sm font-semibold transition-colors shadow-sm cursor-pointer"
              >
                {copied ? (
                  <>
                    <CheckCircle className="w-4 h-4 text-gold" aria-hidden="true" />
                    <span>{t('contact.composer.copiedBtn') || 'Message Copied!'}</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 text-gold" aria-hidden="true" />
                    <span>{t('contact.composer.copyBtn') || 'Copy Formatted Message'}</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleMailtoDraft}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-ivory hover:bg-ivory-dark text-charcoal border border-gray-200 text-sm font-semibold transition-colors cursor-pointer"
              >
                <Send className="w-4 h-4 text-burgundy" aria-hidden="true" />
                <span>{t('contact.composer.emailBtn') || 'Open in Email App'}</span>
              </button>
            </div>
          </form>
        </section>
      </div>
    </div>
  );
}

