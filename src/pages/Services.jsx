import { Link } from 'react-router-dom';
import { PhoneCall, Calendar } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { useInView, useDocumentTitle } from '../hooks';
import SectionHeading from '../components/SectionHeading';
import ServiceCard from '../components/ServiceCard';
import PageHero from '../components/PageHero';
import NoticeBanner from '../components/NoticeBanner';
import services from '../data/services';

/**
 * Services Page
 *
 * Displays the complete liturgical service and prayer schedule of the
 * Ethiopian Orthodox Tewahedo Church parish, along with administrative
 * notices and direct contact options with full multi-language translations (en, am, om).
 */
export default function Services() {
  const { t } = useLanguage();
  useDocumentTitle(t('nav.services') || 'Church Services');
  const [gridRef, isInView] = useInView({ threshold: 0.1 });

  return (
    <div className="bg-ivory min-h-screen">
      <PageHero
        title={t('services.title') || 'Church Services'}
        subtitle={t('services.subtitle')}
        breadcrumbLabel={t('nav.services') || 'Services'}
        backgroundImage="https://images.unsplash.com/photo-1504052434569-70ad5836ab65?w=1920"
        imageAlt="Ethiopian Orthodox Church sanctuary altar and sacred books"
      />

      {/* Main Content Area */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <SectionHeading
          label={t('services.label') || 'Divine Worship & Prayer'}
          title={t('services.title') || 'Our Services & Schedule'}
          subtitle={t('services.sampleScheduleNotice') || 'Parish liturgical schedules — service times are customary and subject to parish confirmation'}
        />

        {/* Services Grid with useInView Animation */}
        <div
          ref={gridRef}
          className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 transition-all duration-700 ${
            isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          {services.map((service) => (
            <ServiceCard key={service.id} {...service} />
          ))}
        </div>

        {/* Additional Info Box */}
        <section aria-labelledby="services-notice-title" className="mt-12 md:mt-16">
          <NoticeBanner
            title={t('services.noticeTitle') || 'Notice on Liturgical Times'}
            message={
              t('services.noticeText') ||
              'Service times and schedules shown are customary parish hours. Please contact the church administration to confirm current service times.'
            }
          />
        </section>

        {/* Contact CTA Section */}
        <section
          aria-labelledby="services-cta-heading"
          className="mt-12 bg-white rounded-2xl border border-gray-100 shadow-sm p-8 sm:p-10 text-center relative overflow-hidden"
        >
          <div
            className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-burgundy via-gold to-burgundy"
            aria-hidden="true"
          />

          <h2
            id="services-cta-heading"
            className="font-heading text-2xl sm:text-3xl font-bold text-charcoal mb-3"
          >
            {t('services.questionsTitle') || 'Questions about our services?'}
          </h2>

          <p className="text-charcoal/75 max-w-xl mx-auto mb-8 text-sm sm:text-base leading-relaxed">
            {t('services.questionsDesc') ||
              'Whether you need spiritual counsel, baptism, wedding blessings, or prayer requests, our clergy and church council are here to serve and guide you in holy faith.'}
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3.5 sm:gap-4">
            <Link
              to="/contact"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-burgundy hover:bg-burgundy-light text-white font-semibold text-sm sm:text-base shadow-md hover:shadow-lg transition-all duration-200 hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-gold focus:ring-offset-2"
            >
              <PhoneCall className="w-4 h-4 text-gold" aria-hidden="true" />
              <span>{t('services.contactOffice') || 'Contact Church Office'}</span>
            </Link>

            <Link
              to="/calendar"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-green-deep hover:bg-green-deep-light text-white font-semibold text-sm sm:text-base shadow-md hover:shadow-lg transition-all duration-200 hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-gold focus:ring-offset-2"
            >
              <Calendar className="w-4 h-4 text-gold" aria-hidden="true" />
              <span>{t('services.viewCalendar') || 'View Liturgical Calendar'}</span>
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}

