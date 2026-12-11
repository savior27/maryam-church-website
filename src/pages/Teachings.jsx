import { useState, useMemo, useEffect } from 'react';
import {
  BookOpen,
  Calendar,
  User,
  ArrowRight,
  X,
  Share2,
} from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { useDocumentTitle, useCopyToClipboard } from '../hooks';
import SectionHeading from '../components/SectionHeading';
import PageHero from '../components/PageHero';
import NoticeBanner from '../components/NoticeBanner';
import ImageWithFallback from '../components/ImageWithFallback';
import teachings from '../data/teachings';
import { getLocalizedField, parseDateSafe } from '../utils';

const CATEGORIES = [
  { key: 'All', translationKey: 'teachings.categories.all' },
  { key: 'Spiritual Lesson', translationKey: 'teachings.categories.spiritualLesson' },
  { key: 'Church Teaching', translationKey: 'teachings.categories.churchTeaching' },
  { key: 'Faith & Prayer', translationKey: 'teachings.categories.faithPrayer' },
];

const CATEGORY_TOP_BORDERS = {
  'Spiritual Lesson': 'border-t-burgundy',
  'Church Teaching': 'border-t-gold',
  'Faith & Prayer': 'border-t-green-deep',
};

const CATEGORY_STYLES = {
  'Spiritual Lesson': 'bg-burgundy/10 text-burgundy border-burgundy/20',
  'Church Teaching': 'bg-gold/20 text-gold-dark border-gold/30',
  'Faith & Prayer': 'bg-green-deep/10 text-green-deep border-green-deep/20',
};

function formatTeachingDate(dateStr, lang) {
  if (!dateStr) return '';
  const parsed = parseDateSafe(dateStr);
  if (!parsed) return dateStr;
  return parsed.toLocaleDateString(lang === 'am' ? 'am-ET' : 'en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

/**
 * Teachings Page
 *
 * Displays Orthodox spiritual lessons, patristic writings, and homilies
 * with category filtering, accessible reading modal (Escape + backdrop close + scroll lock),
 * and full English, Amharic, and Afaan Oromo translations.
 */
export default function Teachings() {
  const { t, currentLanguage } = useLanguage();
  useDocumentTitle(t('nav.teachings') || 'Spiritual Teachings');

  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedTeaching, setSelectedTeaching] = useState(null);
  const { copied, copy } = useCopyToClipboard();

  useEffect(() => {
    if (!selectedTeaching) return;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setSelectedTeaching(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedTeaching]);

  const filteredTeachings = useMemo(() => {
    if (activeCategory === 'All') {
      return teachings;
    }
    return teachings.filter(
      (teaching) => teaching.category?.toLowerCase() === activeCategory.toLowerCase()
    );
  }, [activeCategory]);

  const handleShare = (teaching) => {
    const url = window.location.href;
    const title = getLocalizedField(teaching, 'title', currentLanguage);
    copy(`${title} - ${url}`);
  };

  return (
    <div className="bg-ivory min-h-screen">
      <PageHero
        title={t('teachings.title') || 'Spiritual Teachings'}
        subtitle={t('teachings.subtitle')}
        breadcrumbLabel={t('nav.teachings') || 'Spiritual Teachings'}
        backgroundImage="https://images.unsplash.com/photo-1548407260-da850faa41e8?w=1920"
        imageAlt="Ethiopian Orthodox monastery and sacred scriptures"
      />

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <SectionHeading
          label={t('teachings.label') || 'Apostolic Wisdom & Guidance'}
          title={t('teachings.title') || 'Spiritual Teachings & Resources'}
          subtitle={
            t('teachings.subtitle') ||
            'Nurturing faith, Orthodox dogma, patristic wisdom, and spiritual endurance for daily Christian living.'
          }
        />

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-12">
          {CATEGORIES.map((category) => {
            const isActive = activeCategory === category.key;
            const label = t(category.translationKey) || category.key;
            return (
              <button
                key={category.key}
                type="button"
                onClick={() => setActiveCategory(category.key)}
                className={`px-5 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-gold focus:ring-offset-1 ${
                  isActive
                    ? 'bg-burgundy text-white shadow-md'
                    : 'bg-white text-charcoal border border-gray-200 hover:border-gold hover:text-burgundy hover:shadow-xs'
                }`}
                aria-pressed={isActive}
              >
                {label}
              </button>
            );
          })}
        </div>

        {/* Teachings Cards Grid */}
        {filteredTeachings.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filteredTeachings.map((teaching) => {
              const badgeStyle =
                CATEGORY_STYLES[teaching.category] ||
                'bg-gray-100 text-charcoal border-gray-200';

              const displayTitle = getLocalizedField(teaching, 'title', currentLanguage);
              const displayExcerpt = getLocalizedField(teaching, 'excerpt', currentLanguage);
              const displayCategory = getLocalizedField(teaching, 'category', currentLanguage);
              const displayAuthor =
                getLocalizedField(teaching, 'author', currentLanguage) || t('teachings.author');

              return (
                <article
                  key={teaching.id}
                  className={`bg-white rounded-2xl shadow-sm hover:shadow-lg border border-gray-100 border-t-4 ${
                    CATEGORY_TOP_BORDERS[teaching.category] || 'border-t-gold'
                  } transition-all duration-300 overflow-hidden flex flex-col group hover:-translate-y-0.5`}
                >
                  {/* Card Header Image */}
                  <div className="relative aspect-video w-full overflow-hidden bg-charcoal/10">
                    <ImageWithFallback
                      src={teaching.image}
                      alt={displayTitle}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                      fallbackLabel={t('teachings.title') || 'Spiritual Teachings'}
                    />
                    <div className="absolute top-4 left-4">
                      <span
                        className={`text-xs px-3 py-1 rounded-full font-semibold border backdrop-blur-xs shadow-xs ${badgeStyle}`}
                      >
                        {displayCategory}
                      </span>
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex flex-wrap items-center gap-4 text-xs text-charcoal/70 mb-3">
                        <div className="flex items-center gap-1.5">
                          <User className="w-3.5 h-3.5 text-gold-dark" aria-hidden="true" />
                          <span>{displayAuthor}</span>
                        </div>
                        {teaching.date && (
                          <div className="flex items-center gap-1.5">
                            <Calendar className="w-3.5 h-3.5 text-gold-dark" aria-hidden="true" />
                            <time dateTime={teaching.date}>
                              {formatTeachingDate(teaching.date, currentLanguage)}
                            </time>
                          </div>
                        )}
                      </div>

                      <h3 className="font-heading text-xl font-bold text-charcoal mb-3 group-hover:text-burgundy transition-colors leading-snug">
                        {displayTitle}
                      </h3>

                      <p className="text-charcoal/75 text-sm sm:text-base leading-relaxed line-clamp-3 mb-6">
                        {displayExcerpt}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
                      <button
                        type="button"
                        onClick={() => setSelectedTeaching(teaching)}
                        className="inline-flex items-center gap-2 text-burgundy font-semibold text-sm hover:text-burgundy-light group-hover:translate-x-0.5 transition-all focus:outline-none focus:ring-1 focus:ring-gold rounded"
                      >
                        <span>{t('teachings.readTeaching') || 'Read Teaching'}</span>
                        <ArrowRight className="w-4 h-4 text-gold-dark group-hover:translate-x-1 transition-transform" aria-hidden="true" />
                      </button>

                      <button
                        type="button"
                        onClick={() => handleShare(teaching)}
                        className="p-2 text-charcoal/65 hover:text-burgundy hover:bg-gold/10 rounded-full transition-colors"
                        title={t('teachings.shareTeaching') || 'Share Teaching'}
                        aria-label={t('teachings.shareTeaching') || 'Share Teaching'}
                      >
                        <Share2 className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="bg-white rounded-xl border border-dashed border-gray-200 p-12 text-center max-w-md mx-auto">
            <BookOpen className="w-10 h-10 text-charcoal/30 mx-auto mb-3" aria-hidden="true" />
            <p className="text-charcoal/70 font-medium">
              {t('common.sampleContent') || 'No teachings found in this category.'}
            </p>
          </div>
        )}

        {/* Notice on Spiritual Learning */}
        <NoticeBanner
          className="mt-16"
          title={t('teachings.noticeTitle') || 'Spiritual & Patristic Teachings'}
          message={
            t('teachings.noticeText') ||
            'The lessons and reflections presented here represent core orthodox Christian teachings of the Ethiopian Orthodox Tewahedo Church for spiritual edification.'
          }
        />
      </div>

      {/* Reading Modal Lightbox */}
      {selectedTeaching && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/75 backdrop-blur-xs animate-fade-in"
          role="dialog"
          aria-modal="true"
          aria-labelledby="teaching-modal-title"
          onClick={() => setSelectedTeaching(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-2xl w-full max-h-[88dvh] overflow-y-auto shadow-2xl border border-gold/30 p-5 sm:p-8 relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedTeaching(null)}
              className="absolute top-4 right-4 p-2 text-charcoal/65 hover:text-burgundy rounded-full hover:bg-gray-100 transition-colors"
              aria-label={t('teachings.close') || 'Close'}
            >
              <X className="w-6 h-6" aria-hidden="true" />
            </button>

            <span className="text-xs font-semibold px-3 py-1 rounded-full bg-burgundy/10 text-burgundy uppercase tracking-wider inline-block mb-3">
              {getLocalizedField(selectedTeaching, 'category', currentLanguage)}
            </span>

            <h2
              id="teaching-modal-title"
              className="font-heading text-2xl sm:text-3xl font-bold text-charcoal mb-4 leading-snug pr-8"
            >
              {getLocalizedField(selectedTeaching, 'title', currentLanguage)}
            </h2>

            <div className="flex items-center gap-4 text-xs text-charcoal/70 mb-6 pb-4 border-b border-gray-100">
              <span className="font-medium text-gold-dark">
                {getLocalizedField(selectedTeaching, 'author', currentLanguage) || t('teachings.author')}
              </span>
              <span>•</span>
              <span>{formatTeachingDate(selectedTeaching.date, currentLanguage)}</span>
            </div>

            <div className="text-charcoal/85 text-base sm:text-lg leading-relaxed space-y-4">
              {getLocalizedField(selectedTeaching, 'content', currentLanguage)
                .split('\n\n')
                .filter(Boolean)
                .map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
            </div>

            <div className="mt-8 pt-4 border-t border-gray-100 flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => handleShare(selectedTeaching)}
                className="inline-flex items-center justify-center gap-2 py-2.5 sm:py-1 text-xs sm:text-sm font-semibold text-gold-dark hover:text-burgundy transition-colors"
              >
                <Share2 className="w-4 h-4" aria-hidden="true" />
                <span>
                  {copied
                    ? t('news.copied') || 'Link Copied!'
                    : t('teachings.shareTeaching') || 'Share Teaching'}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setSelectedTeaching(null)}
                className="w-full sm:w-auto px-6 py-2.5 bg-charcoal hover:bg-charcoal-light text-white text-xs sm:text-sm font-semibold rounded-full transition-colors"
              >
                {t('teachings.close') || 'Close'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

