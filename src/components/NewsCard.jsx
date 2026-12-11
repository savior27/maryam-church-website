import { Link } from 'react-router-dom';
import { Calendar, ArrowRight } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { formatDate, getLocalizedField } from '../utils';
import ImageWithFallback from './ImageWithFallback';

/**
 * NewsCard Component
 *
 * News & Announcement card with image fallback, category badge, date, excerpt,
 * full-card navigation link, and multi-language support (en, am, om).
 */
export default function NewsCard({
  id,
  date,
  image,
  featured = false,
  ...article
}) {
  const { t, currentLanguage } = useLanguage();

  const displayTitle = getLocalizedField(article, 'title', currentLanguage);
  const displayExcerpt = getLocalizedField(article, 'excerpt', currentLanguage);
  const displayCategory = getLocalizedField(article, 'category', currentLanguage);

  const locale = currentLanguage === 'am' ? 'am-ET' : 'en-US';
  const displayDate = date
    ? String(date).includes('-')
      ? formatDate(date, locale)
      : date
    : null;

  return (
    <Link
      to={`/news/${id}`}
      className={`group block bg-white rounded-xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300 ${
        featured ? 'md:grid md:grid-cols-12 items-stretch' : 'flex flex-col h-full'
      }`}
    >
      {/* Thumbnail Image Container */}
      <div
        className={`relative overflow-hidden bg-ivory ${
          featured
            ? 'md:col-span-7 aspect-[4/3] sm:aspect-video md:aspect-auto md:min-h-[260px]'
            : 'aspect-[4/3] sm:aspect-video w-full'
        }`}
      >
        <ImageWithFallback
          src={image}
          alt={displayTitle || 'News image'}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          fallbackLabel={t('hero.label') || 'St. Mary Church'}
        />
      </div>

      {/* Content Container */}
      <div
        className={`p-6 flex flex-col justify-between ${
          featured ? 'md:col-span-5' : 'flex-1'
        }`}
      >
        <div>
          {/* Category Badge & Date Row */}
          <div className="flex flex-wrap items-center gap-3 mb-3">
            {displayCategory && (
              <span className="inline-block bg-burgundy/10 text-burgundy text-xs font-semibold px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                {displayCategory}
              </span>
            )}

            {displayDate && (
              <div className="flex items-center gap-1.5 text-xs sm:text-sm text-gray-600">
                <Calendar className="w-3.5 h-3.5 text-gold-dark flex-shrink-0" aria-hidden="true" />
                <span>{displayDate}</span>
              </div>
            )}
          </div>

          {/* Title */}
          <h3
            className={`font-heading font-bold text-charcoal group-hover:text-burgundy transition-colors line-clamp-2 mb-3 leading-snug ${
              featured ? 'text-2xl md:text-3xl' : 'text-xl'
            }`}
          >
            {displayTitle}
          </h3>

          {/* Excerpt */}
          {displayExcerpt && (
            <p
              className={`text-gray-600 leading-relaxed mb-4 ${
                featured ? 'line-clamp-4 text-base' : 'line-clamp-3 text-sm'
              }`}
            >
              {displayExcerpt}
            </p>
          )}
        </div>

        {/* Read More Link Visual */}
        <div className="pt-2 flex items-center gap-1.5 text-sm font-semibold text-gold-dark group-hover:text-burgundy transition-colors">
          <span>{t('news.readMore') || 'Read More'}</span>
          <ArrowRight
            className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
            aria-hidden="true"
          />
        </div>
      </div>
    </Link>
  );
}

export { NewsCard };

