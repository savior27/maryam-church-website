import { Link } from 'react-router-dom';
import { Heart, HandHeart, AlertCircle, ArrowRight, ShieldCheck, Church } from 'lucide-react';
import { useDocumentTitle } from '../hooks';
import { useLanguage } from '../i18n/LanguageContext';
import SectionHeading from '../components/SectionHeading';
import DonationCard from '../components/DonationCard';
import PageHero from '../components/PageHero';
import NoticeBanner from '../components/NoticeBanner';
import churchBuildingImage from '../images/photo_2026-10-24_21-55-15.jpg';

/**
 * Donations & Church Support Page
 * Provides bank account transfer details, step-by-step instructions,
 * church building fundraising section, and pastoral gratitude across en, am, and om.
 */
export default function Donations() {
  const { t } = useLanguage();

  useDocumentTitle(t('donation.title') || 'Support Our Church');

  const transferSteps = [
    t('donation.step1') || "Copy the church's verified account number.",
    t('donation.step2') || 'Open your preferred banking application or visit your bank.',
    t('donation.step3') || 'Transfer your contribution using the official account details.',
    t('donation.step4') || 'Keep your transaction receipt.',
  ];

  return (
    <div className="bg-ivory min-h-screen pb-24">
      <PageHero
        title={t('donation.title') || 'Support Our Church'}
        subtitle={t('donation.subtitle')}
        breadcrumbLabel={t('nav.donations') || t('donation.title') || 'Support Our Church'}
        backgroundImage="https://images.unsplash.com/photo-1548407260-da850faa41e8?w=1600&auto=format&fit=crop&q=80"
        imageAlt="St. Mary Church Donations"
      />

      {/* Main Content Container */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 md:pt-16 space-y-12 md:space-y-16">
        {/* Introduction Section */}
        <div className="text-center">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-gold/15 text-gold-dark mb-4 shadow-2xs">
            <Heart className="w-6 h-6 fill-gold/20" aria-hidden="true" />
          </div>
          <SectionHeading
            label={t('donation.generosityLabel') || 'Generosity & Stewardship'}
            title={t('donation.title') || 'Support Our Church'}
            subtitle={
              t('donation.subtitle') ||
              'Your generosity can help support our church, its spiritual activities, and its community services. Thank you for considering a contribution.'
            }
          />
        </div>

        {/* Important Notice */}
        <div className="max-w-2xl mx-auto">
          <NoticeBanner
            icon={AlertCircle}
            message={
              <>
                <strong className="text-charcoal font-semibold">
                  {t('donation.importantNoticeTitle') || 'Important Notice: '}
                </strong>
                {t('donation.importantNoticeText') ||
                  'This website displays donation instructions only. It does not process or verify payments. Please ensure you are using the official church bank account details.'}
              </>
            }
          />
        </div>

        {/* Bank Account Card */}
        <section aria-labelledby="bank-account-heading" className="max-w-2xl mx-auto">
          <h2 id="bank-account-heading" className="sr-only">
            {t('donation.churchAccountDetails') || 'Bank Account Transfer'}
          </h2>
          <DonationCard />
        </section>

        {/* Donation Instructions Steps */}
        <section
          aria-labelledby="donation-steps-heading"
          className="bg-white rounded-2xl shadow-sm border border-gray-100 border-t-4 border-t-burgundy p-6 sm:p-8 md:p-10 max-w-2xl mx-auto"
        >
          <div className="flex items-center justify-center gap-2 mb-6">
            <ShieldCheck className="w-5 h-5 text-gold-dark" aria-hidden="true" />
            <h3
              id="donation-steps-heading"
              className="font-heading text-xl sm:text-2xl font-bold text-charcoal text-center"
            >
              {t('donation.instructionsTitle') || 'Donation Instructions'}
            </h3>
          </div>

          <ol className="space-y-5">
            {transferSteps.map((step, idx) => (
              <li key={idx} className="flex items-start gap-4">
                <span className="w-8 h-8 rounded-full bg-gold-dark text-white font-bold flex items-center justify-center flex-shrink-0 text-sm shadow-xs mt-0.5">
                  {idx + 1}
                </span>
                <div className="flex-1">
                  <p className="text-charcoal/85 text-sm sm:text-base leading-relaxed">
                    {step}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* Thank You Section */}
        <section
          aria-labelledby="thank-you-heading"
          className="bg-white rounded-2xl border border-gold/40 border-t-4 border-t-green-deep shadow-md p-8 sm:p-10 max-w-3xl mx-auto text-center relative overflow-hidden"
        >
          <div className="w-16 h-16 rounded-full bg-green-deep/10 text-green-deep flex items-center justify-center mx-auto mb-4">
            <HandHeart className="w-8 h-8" aria-hidden="true" />
          </div>
          <h3
            id="thank-you-heading"
            className="font-heading text-2xl sm:text-3xl font-bold text-charcoal mb-3"
          >
            {t('donation.thankYouTitle') || 'Thank You for Your Sacred Support'}
          </h3>
          <p className="text-charcoal/80 text-base sm:text-lg leading-relaxed max-w-xl mx-auto mb-4">
            {t('donation.thankYouVerse') ||
              '"Each of you should give what you have decided in your heart to give, not reluctantly or under compulsion, for God loves a cheerful giver." (2 Corinthians 9:7)'}
          </p>
          <p className="text-xs sm:text-sm text-gold-dark font-medium italic">
            {t('donation.thankYou') ||
              'May the Almighty God multiply your blessings, peace, and health for supporting His holy altar and community.'}
          </p>
        </section>

        {/* =========================================================================
            CHURCH BUILDING FUNDRAISING SECTION
            ========================================================================= */}
        <section
          aria-labelledby="church-building-heading"
          className="relative bg-charcoal rounded-2xl shadow-xl overflow-hidden max-w-3xl mx-auto"
        >
          {/* Church Photo */}
          <div className="relative h-64 sm:h-72 md:h-80 w-full overflow-hidden">
            <img
              src={churchBuildingImage}
              alt={t('donation.building.badge') || 'St. Mary Ethiopian Orthodox Tewahedo Church building'}
              className="w-full h-full object-cover object-center"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/40 to-transparent" />

            <div className="absolute bottom-4 left-4 right-4 flex items-center gap-2">
              <div className="w-9 h-9 rounded-full bg-gold/20 flex items-center justify-center flex-shrink-0">
                <Church className="w-4.5 h-4.5 text-gold" aria-hidden="true" />
              </div>
              <span className="text-xs uppercase tracking-widest text-gold font-semibold drop-shadow">
                {t('donation.building.badge') || 'Church Building Project'}
              </span>
            </div>
          </div>

          {/* Content */}
          <div className="px-6 sm:px-8 md:px-10 py-8 sm:py-10 space-y-6">
            <div className="text-center">
              <h3
                id="church-building-heading"
                className="font-heading text-2xl sm:text-3xl font-bold text-white tracking-tight mb-3"
              >
                {t('donation.building.heading') || 'Help Us Complete the House of God'}
              </h3>
              <div className="w-16 h-0.5 bg-gradient-to-r from-transparent via-gold to-transparent rounded-full mx-auto" aria-hidden="true" />
            </div>

            <blockquote className="text-center px-4">
              <p className="text-gold-light italic text-sm sm:text-base font-heading leading-relaxed">
                {t('donation.building.verse') ||
                  '"The God of heaven will give us success. We his servants will start rebuilding."'}
              </p>
              <cite className="block mt-1.5 text-xs text-gold/80 font-semibold not-italic tracking-wide">
                {t('donation.building.cite') || '— Nehemiah 2:20'}
              </cite>
            </blockquote>

            <div className="space-y-4 text-white/85 text-sm sm:text-base leading-relaxed">
              <p>{t('donation.building.p1')}</p>
              <p>{t('donation.building.p2')}</p>
              <p>{t('donation.building.p3')}</p>
              <p className="font-medium text-white">{t('donation.building.p4')}</p>
            </div>

            <div className="w-12 h-0.5 bg-gold/40 rounded-full mx-auto" aria-hidden="true" />

            <p className="text-center text-gold font-heading text-sm sm:text-base font-semibold italic tracking-wide">
              {t('donation.building.closing') ||
                'Give with love. Build with faith. Leave a legacy for generations to come.'}
            </p>

            <div className="text-center pt-2">
              <Link
                to="/contact"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-gold-dark hover:bg-burgundy text-white font-semibold rounded-full px-6 sm:px-8 py-4 transition-all duration-300 shadow-lg hover:shadow-gold/30 hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-gold focus:ring-offset-2 focus:ring-offset-charcoal text-sm sm:text-base"
              >
                <Heart className="w-4.5 h-4.5 fill-white/20" aria-hidden="true" />
                <span>{t('donation.building.cta') || 'Support Our Church Building'}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        {/* Other Methods */}
        <div className="max-w-2xl mx-auto text-center pt-4">
          <p className="text-xs sm:text-sm text-charcoal/75 mb-3">
            {t('donation.otherMethods') ||
              'Additional donation methods may be added. Please contact the church for more information.'}
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-1.5 text-sm sm:text-base font-semibold text-burgundy hover:text-gold-dark transition-colors group"
          >
            <span>{t('donation.contactAdmin') || 'Contact Church Administration'}</span>
            <ArrowRight className="w-4 h-4 text-gold-dark group-hover:translate-x-1 transition-transform duration-200" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}

