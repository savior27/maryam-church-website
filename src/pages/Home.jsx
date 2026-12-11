import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import churchImage from '../images/photo_2026-10-24_21-55-15.jpg';
import {
  ArrowRight,
  CheckCircle,
  MapPin,
  Heart,
  ExternalLink,
  Sparkles,
  Church,
  Sun,
  Star,
  Users,
  Target,
  Eye,
  BookOpen,
  Calendar,
  Images,
  Compass,
} from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { useInView, useDocumentTitle } from '../hooks';
import churchConfig from '../data/churchConfig';
import events from '../data/events';
import { galleryItems } from '../data/gallery';
import SectionHeading from '../components/SectionHeading';
import EventCard from '../components/EventCard';
import ImageWithFallback from '../components/ImageWithFallback';
import EthiopianCrossIcon from '../components/EthiopianCrossIcon';
import {
  isPlaceholder,
  getDirectionsLink,
  getLocalizedAddress,
  getLocalizedChurchName,
  getLocalizedField,
} from '../utils';

/**
 * Redesigned Home Page Component
 *
 * Sections:
 * 1. Header (global layout)
 * 2. Hero (church name, spiritual welcome, Explore Our Church & Learn More CTAs)
 * 3. Welcome (welcome message, introduction, authentic sanctuary photo, Ketabero address)
 * 4. About (church history, mission & vision, spiritual importance)
 * 5. Church Activities (worship services, prayer activities, religious celebrations, community activities)
 * 6. Gallery Preview (6-image grid with hover overlays + View More Gallery button)
 * 7. Events (upcoming religious celebrations & activities + Calendar / News links)
 * 8. Footer (global layout)
 */
export default function Home() {
  const { t, currentLanguage } = useLanguage();
  useDocumentTitle(t('nav.home') || 'Home');

  const [welcomeRef, welcomeInView] = useInView({ threshold: 0.1 });
  const [aboutRef, aboutInView] = useInView({ threshold: 0.1 });
  const [activitiesRef, activitiesInView] = useInView({ threshold: 0.1 });
  const [galleryRef, galleryInView] = useInView({ threshold: 0.1 });
  const [eventsRef, eventsInView] = useInView({ threshold: 0.1 });

  const localizedChurchName = getLocalizedChurchName(churchConfig, currentLanguage);
  const address = churchConfig.address || {};
  const map = churchConfig.map || {};
  const isAddressPlaceholder = isPlaceholder(address.full);
  const localizedAddress = getLocalizedAddress(address, currentLanguage);
  const directionsUrl =
    map.googleMapsUrl || (!isAddressPlaceholder ? getDirectionsLink(address.full) : null);

  // Curated 6 gallery items (starting with authentic Ketabero church photo)
  const previewGallery = useMemo(() => galleryItems.slice(0, 6), []);

  // Prioritize upcoming/ongoing events from today, falling back to remaining annual highlights
  const upcomingEvents = useMemo(() => {
    const now = new Date();
    const todayStr = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(
      now.getDate()
    ).padStart(2, '0')}`;
    const sorted = [...events].sort((a, b) => a.date.localeCompare(b.date));
    const futureOrActive = sorted.filter((e) => (e.endDate || e.date) >= todayStr);
    const past = sorted.filter((e) => (e.endDate || e.date) < todayStr);
    return [...futureOrActive, ...past].slice(0, 4);
  }, []);

  const activityCards = [
    {
      key: 'worship',
      title: t('home.activitiesSection.worshipTitle') || 'Worship Services',
      meta: t('home.activitiesSection.worshipMeta') || 'Sundays & Feasts • 6:00 AM – 10:00 AM',
      description:
        t('home.activitiesSection.worshipDesc') ||
        'The central Divine Liturgy (Qeddase) with Holy Scripture readings, sacred Zema hymns, and Holy Communion.',
      icon: Church,
      accentTop: 'border-t-burgundy',
      iconBg: 'bg-burgundy/10 text-burgundy group-hover:bg-burgundy group-hover:text-gold',
      badgeBg: 'bg-burgundy/10 text-burgundy',
    },
    {
      key: 'prayer',
      title: t('home.activitiesSection.prayerTitle') || 'Prayer Activities',
      meta: t('home.activitiesSection.prayerMeta') || 'Daily • Dawn & Twilight',
      description:
        t('home.activitiesSection.prayerDesc') ||
        'Morning Kidan & Mahlet and Evening Wazema & Seataat prayers lifting our parish in peace.',
      icon: Sun,
      accentTop: 'border-t-gold',
      iconBg: 'bg-gold/15 text-gold-dark group-hover:bg-gold-dark group-hover:text-white',
      badgeBg: 'bg-gold/15 text-gold-dark',
    },
    {
      key: 'celebrations',
      title: t('home.activitiesSection.celebrationsTitle') || 'Religious Celebrations',
      meta: t('home.activitiesSection.celebrationsMeta') || 'Annual & Monthly Feast Days',
      description:
        t('home.activitiesSection.celebrationsDesc') ||
        'Solemn commemorations of Meskel, Timkat, Fasika, Hidar Tsion, Kidane Mehret, and canonical fasts.',
      icon: Star,
      accentTop: 'border-t-green-deep',
      iconBg: 'bg-green-deep/10 text-green-deep group-hover:bg-green-deep group-hover:text-gold-light',
      badgeBg: 'bg-green-deep/10 text-green-deep',
    },
    {
      key: 'community',
      title: t('home.activitiesSection.communityTitle') || 'Community Activities',
      meta: t('home.activitiesSection.communityMeta') || 'Sundays • 10:30 AM – 12:30 PM',
      description:
        t('home.activitiesSection.communityDesc') ||
        'Sunday School & Youth Ministry biblical instruction, Zema choir training, and benevolent outreach.',
      icon: Users,
      accentTop: 'border-t-burgundy-light',
      iconBg: 'bg-burgundy/10 text-burgundy group-hover:bg-burgundy group-hover:text-gold',
      badgeBg: 'bg-burgundy/10 text-burgundy',
    },
  ];

  return (
    <div className="bg-ivory min-h-screen">
      {/* =========================================================================
          2. HERO SECTION
          ========================================================================= */}
      <section
        className="relative min-h-[100svh] flex items-center justify-center text-center overflow-hidden bg-charcoal pt-20"
        aria-label="Welcome Hero"
      >
        {/* Atmospheric Sanctuary Background */}
        <div
          className="hero-bg-responsive absolute inset-0 bg-cover bg-center scale-105 transition-transform duration-1000 ease-out"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1548407260-da850faa41e8?w=1920&q=80')",
          }}
          role="img"
          aria-label="Ethiopian Orthodox Church sanctuary with sacred candlelight"
        />

        {/* Deep Burgundy, Dark Green & Charcoal Layered Scrim */}
        <div
          className="absolute inset-0 bg-gradient-to-b from-burgundy-dark/80 via-black/55 to-charcoal/95"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(36,75,60,0.28),transparent_65%)]"
          aria-hidden="true"
        />

        {/* Hero Content */}
        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20 flex flex-col items-center">
          {/* Sacred Cross Crest + Location Badge */}
          <div className="animate-fade-in-up flex flex-col items-center gap-3 mb-3 sm:mb-4">
            <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-burgundy/90 text-gold border-2 border-gold/80 flex items-center justify-center shadow-xl">
              <EthiopianCrossIcon className="w-7 h-7 sm:w-8 sm:h-8" />
            </div>
            <span className="inline-flex items-center gap-1.5 sm:gap-2 text-gold-light text-[11px] sm:text-sm font-semibold uppercase tracking-wider sm:tracking-widest font-body px-3.5 sm:px-4 py-1.5 rounded-full bg-green-deep/65 border border-gold/40 backdrop-blur-sm shadow-sm max-w-full">
              <MapPin className="w-3.5 h-3.5 text-gold flex-shrink-0" aria-hidden="true" />
              <span className="leading-snug">
                {t('hero.locationBadge') || 'Ketabero Kebele • Agaro Woreda • Jimma Zone, Ethiopia'}
              </span>
            </span>
          </div>

          {/* Ornamental Gold Divider */}
          <div
            className="animate-fade-in-up animation-delay-100 w-24 sm:w-28 h-0.5 bg-gradient-to-r from-transparent via-gold to-transparent rounded-full mx-auto my-2"
            aria-hidden="true"
          />

          {/* Prominent Church Name */}
          <h1 className="animate-fade-in-up animation-delay-200 font-heading text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white tracking-tight leading-[1.15] my-3 sm:my-4 drop-shadow-lg max-w-4xl">
            {localizedChurchName}
          </h1>

          {/* Short Spiritual Welcome Message */}
          <p className="animate-fade-in-up animation-delay-300 text-sm sm:text-lg md:text-xl text-ivory/90 max-w-2xl mx-auto font-body leading-relaxed mb-8 sm:mb-10 drop-shadow">
            {t('hero.subtext') ||
              'A sacred sanctuary preserving ancient apostolic faith, holy sacraments, and loving Christian fellowship in Ketabero Kebele, Agaro Woreda, Jimma Zone, Ethiopia.'}
          </p>

          {/* Two Primary Action Buttons: Explore Our Church & Learn More */}
          <div className="animate-fade-in-up animation-delay-400 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3.5 sm:gap-4 w-full sm:w-auto max-w-sm sm:max-w-none">
            <a
              href="#welcome"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-gold hover:bg-gold-dark text-charcoal hover:text-white font-bold rounded-full px-7 sm:px-8 py-3.5 sm:py-4 transition-all duration-300 shadow-xl hover:shadow-gold/30 hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-gold focus:ring-offset-2 focus:ring-offset-charcoal text-sm sm:text-base"
            >
              <Compass className="w-5 h-5" aria-hidden="true" />
              <span>{t('hero.exploreBtn') || 'Explore Our Church'}</span>
            </a>

            <Link
              to="/about"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 border-2 border-gold/80 bg-burgundy/40 hover:bg-burgundy text-white font-semibold rounded-full px-7 sm:px-8 py-3.5 sm:py-4 backdrop-blur-sm transition-all duration-300 shadow-lg hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-gold focus:ring-offset-2 focus:ring-offset-charcoal text-sm sm:text-base"
            >
              <span>{t('hero.learnMoreBtn') || 'Learn More'}</span>
              <ArrowRight className="w-5 h-5 text-gold-light" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Bottom Soft Cream Fade */}
        <div
          className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-ivory to-transparent pointer-events-none"
          aria-hidden="true"
        />
      </section>

      {/* =========================================================================
          3. WELCOME SECTION
          ========================================================================= */}
      <section
        id="welcome"
        ref={welcomeRef}
        className="bg-ivory py-20 md:py-28 scroll-mt-20"
        aria-labelledby="welcome-heading"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            {/* Authentic St. Mary Church Photo */}
            <div
              className={`lg:col-span-5 ${
                welcomeInView ? 'animate-fade-in-up opacity-100' : 'opacity-0 translate-y-8'
              }`}
            >
              <div className="relative group">
                <div
                  className="absolute -inset-3 bg-gradient-to-tr from-burgundy/25 via-gold/30 to-green-deep/25 rounded-3xl blur-sm group-hover:blur transition-all duration-300 -z-10"
                  aria-hidden="true"
                />

                <div className="overflow-hidden rounded-2xl shadow-2xl border-4 border-white bg-charcoal">
                  <img
                    src={churchImage}
                    alt={
                      t('home.welcomeSection.sanctuaryCaption') ||
                      'St. Mary Ethiopian Orthodox Tewahedo Church in Ketabero'
                    }
                    className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    loading="lazy"
                  />
                </div>

                {/* Sanctuary Caption: docked cleanly below photo on mobile, floating overlay on sm+ */}
                <div className="mt-3 sm:mt-0 sm:absolute sm:bottom-4 sm:left-4 sm:right-4 bg-charcoal/95 sm:bg-charcoal/90 backdrop-blur-md text-white p-3.5 sm:p-4 rounded-xl border border-gold/50 shadow-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-green-deep text-gold flex items-center justify-center border border-gold/40 flex-shrink-0">
                      <EthiopianCrossIcon className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[11px] uppercase tracking-wider text-gold font-semibold">
                        {t('home.apostolicHeritage') || 'Apostolic Heritage'}
                      </p>
                      <p className="text-sm font-heading font-semibold text-ivory truncate">
                        {t('home.welcomeSection.sanctuaryCaption') || 'St. Mary Sanctuary • Ketabero, Agaro'}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Welcome Message & Short Introduction */}
            <div
              className={`lg:col-span-7 ${
                welcomeInView ? 'animate-fade-in-up animation-delay-200 opacity-100' : 'opacity-0 translate-y-8'
              }`}
            >
              <SectionHeading
                label={t('home.welcomeSection.label') || 'Welcome in Christ'}
                title={t('home.welcomeSection.title') || 'A Sacred Home of Peace, Prayer & Grace'}
                align="left"
                className="mb-6"
              />

              <p className="text-burgundy font-heading text-lg sm:text-xl font-semibold leading-relaxed mb-4 border-l-4 border-gold pl-4 bg-white/70 py-3 pr-4 rounded-r-xl shadow-2xs">
                {t('home.welcomeSection.message') ||
                  'In the name of the Father, and of the Son, and of the Holy Spirit, One God, Amen. We warmly welcome you to St. Mary Ethiopian Orthodox Tewahedo Church in Ketabero Kebele, Agaro Woreda, Jimma Zone.'}
              </p>

              <p className="text-charcoal/85 text-base md:text-lg leading-relaxed mb-6">
                {t('home.welcomeSection.intro') ||
                  'Rooted in the ancient apostolic faith of Ethiopia, our parish serves as a sanctuary of Divine Liturgy (Qeddase), daily canonical prayer, Sunday School formation, and compassionate Christian love for families, youth, and visitors alike.'}
              </p>

              {/* Real Parish Address & Sanctuary Etiquette Box */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                <div className="bg-white rounded-xl p-4 border border-gray-100 border-t-2 border-t-green-deep shadow-2xs">
                  <p className="text-xs uppercase tracking-wider font-semibold text-green-deep mb-1 flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-gold-dark" aria-hidden="true" />
                    <span>{t('contact.address') || 'Church Address'}</span>
                  </p>
                  <p className="text-sm font-medium text-charcoal leading-snug mb-2">
                    {localizedAddress}
                  </p>
                  {directionsUrl && (
                    <a
                      href={directionsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-burgundy hover:text-gold-dark transition-colors"
                    >
                      <span>{t('home.getDirectionsMaps') || 'Get Directions on Google Maps'}</span>
                      <ExternalLink className="w-3 h-3" aria-hidden="true" />
                    </a>
                  )}
                </div>

                <div className="bg-white rounded-xl p-4 border border-gray-100 border-t-2 border-t-burgundy shadow-2xs">
                  <p className="text-xs uppercase tracking-wider font-semibold text-burgundy mb-1 flex items-center gap-1.5">
                    <Church className="w-3.5 h-3.5 text-gold-dark" aria-hidden="true" />
                    <span>{t('home.welcomeSection.etiquetteTitle') || 'Sanctuary Etiquette'}</span>
                  </p>
                  <p className="text-xs sm:text-sm text-charcoal/80 leading-relaxed">
                    {t('home.dressCodeNotice') ||
                      'In keeping with holy Ethiopian Orthodox tradition, visitors are kindly encouraged to dress modestly (white Netela or shawls are customary for prayer). Shoes are removed before entering the holy sanctuary floor.'}
                  </p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 sm:gap-5">
                <Link
                  to="/donations"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-burgundy hover:bg-burgundy-light text-white font-semibold text-sm shadow-md hover:shadow-lg transition-all duration-200 hover:-translate-y-0.5"
                >
                  <Heart className="w-4 h-4 text-gold fill-current" aria-hidden="true" />
                  <span>{t('home.welcomeSection.supportLink') || 'Support Our Church'}</span>
                </Link>

                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-1.5 px-6 py-3 sm:px-2 sm:py-2 rounded-full sm:rounded-none border border-green-deep/30 sm:border-0 text-sm font-semibold text-green-deep hover:text-burgundy transition-colors group"
                >
                  <span>{t('nav.contact') || 'Contact Us'}</span>
                  <ArrowRight className="w-4 h-4 text-gold-dark group-hover:translate-x-1 transition-transform" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          4. ABOUT SECTION (History, Mission & Vision, Spiritual Importance)
          ========================================================================= */}
      <section
        id="about"
        ref={aboutRef}
        className="bg-white py-20 md:py-28 border-y border-ivory-dark"
        aria-labelledby="about-section-heading"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label={t('home.aboutSection.label') || 'Heritage, Faith & Purpose'}
            title={t('home.aboutSection.title') || 'About St. Mary Church'}
            subtitle={
              t('about.subtitle') ||
              'A sacred parish keeping ancient apostolic faith alive in Ketabero Kebele, Agaro Woreda'
            }
          />

          <div
            className={`space-y-8 ${
              aboutInView ? 'animate-fade-in-up opacity-100' : 'opacity-0 translate-y-8'
            }`}
          >
            {/* Church History + Spiritual Importance */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-7 bg-ivory rounded-2xl p-6 sm:p-8 border border-ivory-dark border-l-4 border-l-burgundy shadow-2xs">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-burgundy text-gold flex items-center justify-center flex-shrink-0">
                    <BookOpen className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-heading text-2xl font-bold text-charcoal">
                    {t('home.aboutSection.historyTitle') || 'Church History'}
                  </h3>
                </div>
                <div className="space-y-3 text-charcoal/85 text-sm sm:text-base leading-relaxed">
                  <p>{t('about.storyP1')}</p>
                  <p>{t('about.storyP3')}</p>
                </div>
              </div>

              <div className="lg:col-span-5 bg-green-deep text-ivory rounded-2xl p-6 sm:p-8 shadow-md relative overflow-hidden flex flex-col justify-between">
                <div
                  className="absolute -right-8 -top-8 w-32 h-32 rounded-full bg-gold/10 pointer-events-none"
                  aria-hidden="true"
                />
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-xl bg-gold/20 text-gold flex items-center justify-center flex-shrink-0">
                      <Sparkles className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <h3 className="font-heading text-2xl font-bold text-white">
                      {t('home.aboutSection.spiritualTitle') || 'Spiritual Importance'}
                    </h3>
                  </div>
                  <p className="text-ivory/90 text-sm sm:text-base leading-relaxed mb-6">
                    {t('home.aboutSection.spiritualDesc') ||
                      'Centered on the Holy Eucharist (Qurbana), the Seven Sacred Mysteries, the heavenly chants of Saint Yared, and the intercession of the Holy Virgin Saint Mary, our sanctuary nurtures eternal hope, repentance, and unity across generations.'}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-2.5 pt-4 border-t border-white/15 text-xs">
                  <div className="flex items-center gap-1.5 text-gold-light">
                    <CheckCircle className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
                    <span>{t('home.bullets.faith') || 'Faith & Tradition'}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-gold-light">
                    <CheckCircle className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
                    <span>{t('home.bullets.spiritual') || 'Spiritual Growth'}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-gold-light">
                    <CheckCircle className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
                    <span>{t('home.bullets.heritage') || 'Cultural Heritage'}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-gold-light">
                    <CheckCircle className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
                    <span>{t('home.bullets.community') || 'Fellowship'}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Mission & Vision Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
              <div className="bg-ivory/70 rounded-2xl p-6 sm:p-8 border border-ivory-dark border-t-4 border-t-burgundy shadow-2xs hover:shadow-md transition-shadow">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-burgundy/10 text-burgundy flex items-center justify-center flex-shrink-0">
                    <Target className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <h3 className="font-heading text-2xl font-bold text-charcoal">
                    {t('about.mission') || 'Our Mission'}
                  </h3>
                </div>
                <p className="text-charcoal/85 text-sm sm:text-base leading-relaxed">
                  {t('about.missionDesc')}
                </p>
              </div>

              <div className="bg-ivory/70 rounded-2xl p-6 sm:p-8 border border-ivory-dark border-t-4 border-t-green-deep shadow-2xs hover:shadow-md transition-shadow">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-green-deep/10 text-green-deep flex items-center justify-center flex-shrink-0">
                    <Eye className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <h3 className="font-heading text-2xl font-bold text-charcoal">
                    {t('about.vision') || 'Our Vision'}
                  </h3>
                </div>
                <p className="text-charcoal/85 text-sm sm:text-base leading-relaxed">
                  {t('about.visionDesc')}
                </p>
              </div>
            </div>

            <div className="text-center pt-2">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 text-burgundy hover:text-gold-dark font-semibold text-base group transition-colors"
              >
                <span>{t('about.learnMore') || 'Learn More'}</span>
                <ArrowRight
                  className="w-4 h-4 text-gold-dark transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          5. CHURCH ACTIVITIES SECTION
          ========================================================================= */}
      <section
        id="activities"
        ref={activitiesRef}
        className="bg-ivory py-20 md:py-28"
        aria-labelledby="activities-heading"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label={t('home.activitiesSection.label') || 'Sacred Parish Life'}
            title={t('home.activitiesSection.title') || 'Church Activities & Worship'}
            subtitle={
              t('home.activitiesSection.subtitle') ||
              'Participate in the living liturgical rhythm, prayer gatherings, feast commemorations, and charitable outreach of our parish.'
            }
          />

          <div
            className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12 ${
              activitiesInView ? 'animate-fade-in-up opacity-100' : 'opacity-0 translate-y-8'
            }`}
          >
            {activityCards.map((card) => {
              const IconComp = card.icon;
              return (
                <div
                  key={card.key}
                  className={`group bg-white rounded-2xl p-6 border border-gray-100 border-t-4 ${card.accentTop} shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col`}
                >
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-colors duration-300 ${card.iconBg}`}
                  >
                    <IconComp className="w-6 h-6" aria-hidden="true" />
                  </div>

                  <h3 className="font-heading text-xl font-bold text-charcoal mb-2 group-hover:text-burgundy transition-colors">
                    {card.title}
                  </h3>

                  <span
                    className={`inline-block self-start text-[11px] font-semibold px-2.5 py-1 rounded-full mb-3 ${card.badgeBg}`}
                  >
                    {card.meta}
                  </span>

                  <p className="text-sm text-charcoal/80 leading-relaxed mt-auto">
                    {card.description}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="text-center">
            <Link
              to="/services"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-burgundy hover:bg-burgundy-light text-white font-semibold shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-gold focus:ring-offset-2"
            >
              <span>{t('home.viewAllServices') || 'View All Services'}</span>
              <ArrowRight className="w-4 h-4 text-gold" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* =========================================================================
          6. GALLERY PREVIEW SECTION
          ========================================================================= */}
      <section
        id="gallery-preview"
        ref={galleryRef}
        className="bg-white py-20 md:py-28 border-y border-ivory-dark"
        aria-labelledby="gallery-preview-heading"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label={t('home.gallerySection.label') || 'Sacred Moments'}
            title={t('home.gallerySection.title') || 'Parish Life & Sanctuary Gallery'}
            subtitle={
              t('home.gallerySection.subtitle') ||
              'Glimpses of our St. Mary sanctuary in Ketabero, liturgical processions, and parish community fellowship.'
            }
          />

          <div
            className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6 mb-12 ${
              galleryInView ? 'animate-fade-in-up opacity-100' : 'opacity-0 translate-y-8'
            }`}
          >
            {previewGallery.map((item) => {
              const caption = getLocalizedField(item, 'caption', currentLanguage);
              const category = getLocalizedField(item, 'category', currentLanguage);
              const alt = getLocalizedField(item, 'alt', currentLanguage);

              return (
                <Link
                  key={item.id}
                  to="/gallery"
                  className="group relative overflow-hidden rounded-2xl aspect-[4/3] bg-charcoal shadow-sm hover:shadow-xl transition-all duration-300 block border border-ivory-dark"
                >
                  <ImageWithFallback
                    src={item.src}
                    alt={alt}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                    fallbackLabel={category}
                  />
                  <div className="absolute top-3 left-3 z-10">
                    {item.isParishPhoto ? (
                      <span className="inline-block text-[10px] font-semibold text-white bg-green-deep/90 px-2.5 py-0.5 rounded-full border border-gold/40">
                        {t('gallery.officialBadge') || 'Official Parish Photo'}
                      </span>
                    ) : (
                      <span className="inline-block text-[10px] font-medium text-ivory/90 bg-charcoal/75 px-2 py-0.5 rounded-full border border-white/15">
                        {t('gallery.representativeBadge') || 'Representative'}
                      </span>
                    )}
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-burgundy-dark/25 to-transparent opacity-80 group-hover:opacity-95 transition-opacity duration-300" />
                  <div className="absolute bottom-0 left-0 right-0 p-5 translate-y-1 group-hover:translate-y-0 transition-transform duration-300">
                    {category && (
                      <span className="inline-block text-[10px] uppercase tracking-wider font-bold text-gold bg-charcoal/70 px-2.5 py-0.5 rounded-full border border-gold/30 mb-1.5">
                        {category}
                      </span>
                    )}
                    {caption && (
                      <p className="text-white text-sm font-medium line-clamp-2 leading-snug">
                        {caption}
                      </p>
                    )}
                  </div>
                </Link>
              );
            })}
          </div>

          <div className="text-center">
            <Link
              to="/gallery"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-green-deep hover:bg-green-deep-light text-white font-semibold shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-gold focus:ring-offset-2"
            >
              <Images className="w-4 h-4 text-gold" aria-hidden="true" />
              <span>{t('home.gallerySection.viewMoreBtn') || 'View More Gallery'}</span>
              <ArrowRight className="w-4 h-4 text-gold" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* =========================================================================
          7. EVENTS SECTION (Upcoming Celebrations & Parish Activities)
          ========================================================================= */}
      <section
        id="events"
        ref={eventsRef}
        className="bg-ivory py-20 md:py-28"
        aria-labelledby="events-section-heading"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label={t('home.eventsSection.label') || 'Liturgical Calendar & Gatherings'}
            title={t('home.eventsSection.title') || 'Upcoming Celebrations & Activities'}
            subtitle={
              t('home.eventsSection.subtitle') ||
              'Join our congregation for upcoming Ethiopian Orthodox feasts, canonical fasting seasons, and community gatherings.'
            }
          />

          <div
            className={`grid grid-cols-1 md:grid-cols-2 gap-6 mb-12 ${
              eventsInView ? 'animate-fade-in-up opacity-100' : 'opacity-0 translate-y-8'
            }`}
          >
            {upcomingEvents.map((event) => (
              <EventCard key={event.id} {...event} />
            ))}
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3.5 sm:gap-4">
            <Link
              to="/calendar"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-burgundy hover:bg-burgundy-light text-white font-semibold shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-gold focus:ring-offset-2"
            >
              <Calendar className="w-4 h-4 text-gold" aria-hidden="true" />
              <span>{t('home.eventsSection.viewCalendarBtn') || 'View Full Calendar'}</span>
            </Link>

            <Link
              to="/news"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-white hover:bg-ivory-dark text-charcoal border border-gold/50 font-semibold shadow-sm transition-all duration-300 hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-gold focus:ring-offset-2"
            >
              <span>{t('home.eventsSection.viewNewsBtn') || 'Parish Announcements'}</span>
              <ArrowRight className="w-4 h-4 text-burgundy" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
