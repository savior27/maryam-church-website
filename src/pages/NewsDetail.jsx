import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Calendar, User, AlertCircle, Share2, Church } from 'lucide-react';
import { useDocumentTitle, useCopyToClipboard } from '../hooks';
import { useLanguage } from '../i18n/LanguageContext';
import news from '../data/news';
import { formatDate, getLocalizedField } from '../utils';
import ImageWithFallback from '../components/ImageWithFallback';

/**
 * Single News & Announcement Detail Page
 * Displays full article text, high-res image with fallback, publishing metadata,
 * and navigation with generous top padding below the fixed Header.
 */
export default function NewsDetail() {
  const { id } = useParams();
  const { t, currentLanguage } = useLanguage();
  const locale = currentLanguage === 'am' ? 'am-ET' : 'en-US';

  const article = news.find((item) => String(item.id) === String(id));
  const { copied, copy } = useCopyToClipboard();

  const displayTitle = article
    ? getLocalizedField(article, 'title', currentLanguage)
    : t('news.articleNotFound') || 'Article Not Found';

  useDocumentTitle(displayTitle);

  if (!article) {
    return (
      <div className="bg-ivory min-h-screen pt-28 pb-16 px-4 flex items-center justify-center">
        <div className="max-w-md w-full bg-white rounded-2xl shadow-lg border border-gray-100 p-8 sm:p-10 text-center">
          <div className="w-16 h-16 bg-burgundy/10 text-burgundy rounded-full flex items-center justify-center mx-auto mb-5">
            <AlertCircle className="w-8 h-8" aria-hidden="true" />
          </div>
          <h1 className="font-heading text-2xl sm:text-3xl font-bold text-charcoal mb-3">
            {t('news.articleNotFound') || 'Article Not Found'}
          </h1>
          <p className="text-charcoal/70 text-sm sm:text-base leading-relaxed mb-6">
            {t('news.articleNotFoundDesc') ||
              'The announcement or article you are searching for does not exist or may have been archived.'}
          </p>
          <Link
            to="/news"
            className="inline-flex items-center justify-center gap-2 w-full sm:w-auto bg-burgundy hover:bg-burgundy-light text-white font-medium px-6 py-3 rounded-full transition-colors shadow-md"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>{t('news.backToNews') || 'Return to News'}</span>
          </Link>
        </div>
      </div>
    );
  }

  const displayExcerpt = getLocalizedField(article, 'excerpt', currentLanguage);
  const displayContent = getLocalizedField(article, 'content', currentLanguage);
  const displayCategory = getLocalizedField(article, 'category', currentLanguage);

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: displayTitle,
        text: displayExcerpt,
        url: window.location.href,
      }).catch(() => {});
    } else {
      copy(window.location.href);
    }
  };

  const paragraphs = displayContent
    ? displayContent.split('\n\n').filter((p) => p.trim().length > 0)
    : [displayExcerpt];

  return (
    <article className="bg-ivory min-h-screen pt-28 md:pt-32 pb-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Back Navigation Link */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
          <Link
            to="/news"
            className="inline-flex items-center gap-2 text-sm font-semibold text-burgundy hover:text-gold-dark transition-colors group"
          >
            <ArrowLeft className="w-4 h-4 transition-transform duration-200 group-hover:-translate-x-1" aria-hidden="true" />
            <span>{t('news.backToNews') || 'Back to News'}</span>
          </Link>

          <button
            type="button"
            onClick={handleShare}
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-charcoal/80 hover:text-burgundy bg-white border border-gray-200 hover:border-gold px-3 py-1.5 rounded-full transition-colors shadow-2xs"
            title={t('news.share') || 'Share'}
          >
            <Share2 className="w-3.5 h-3.5 text-gold-dark" aria-hidden="true" />
            <span>{copied ? (t('news.copied') || 'Link Copied!') : (t('news.share') || 'Share')}</span>
          </button>
        </div>

        {/* Article Header Card */}
        <header className="mb-8">
          {displayCategory && (
            <span className="inline-block bg-burgundy/10 text-burgundy border border-burgundy/20 text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wider mb-4">
              {displayCategory}
            </span>
          )}

          <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-charcoal leading-tight mb-5">
            {displayTitle}
          </h1>

          <div className="flex flex-wrap items-center gap-4 sm:gap-6 text-xs sm:text-sm text-charcoal/75">
            {article.date && (
              <div className="flex items-center gap-1.5">
                <Calendar className="w-4 h-4 text-gold-dark flex-shrink-0" aria-hidden="true" />
                <time dateTime={article.date}>{formatDate(article.date, locale)}</time>
              </div>
            )}
            <div className="flex items-center gap-1.5">
              <User className="w-4 h-4 text-gold-dark flex-shrink-0" aria-hidden="true" />
              <span>{t('news.parishAuthor') || 'Parish Administration'}</span>
            </div>
            <div className="flex items-center gap-1.5 text-burgundy font-medium">
              <Church className="w-4 h-4 text-gold-dark flex-shrink-0" aria-hidden="true" />
              <span>{t('hero.label') || 'Ethiopian Orthodox Tewahedo Church'}</span>
            </div>
          </div>

          <div className="gold-divider w-full mt-6" aria-hidden="true" />
        </header>

        {/* Featured Image */}
        {article.image && (
          <div className="mb-10 rounded-xl overflow-hidden shadow-lg border border-gray-100 bg-white max-h-[520px]">
            <ImageWithFallback
              src={article.image}
              alt={displayTitle}
              className="w-full h-full max-h-[520px] object-cover"
              loading="eager"
              fallbackLabel={t('hero.label') || 'St. Mary Church'}
            />
          </div>
        )}

        {/* Article Excerpt Callout */}
        {displayExcerpt && (
          <div className="mb-8 p-6 rounded-xl bg-gold/10 border-l-4 border-gold text-charcoal/90 font-medium text-lg leading-relaxed italic">
            "{displayExcerpt}"
          </div>
        )}

        {/* Article Content */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 sm:p-10 mb-12">
          <div className="prose prose-lg max-w-none text-charcoal/85 text-base sm:text-lg leading-relaxed space-y-6">
            {paragraphs.map((para, index) => (
              <p key={index} className="leading-relaxed">
                {para}
              </p>
            ))}
          </div>

          <div className="mt-10 pt-6 border-t border-gray-100 text-center">
            <p className="font-heading text-gold-dark text-base sm:text-lg italic">
              {t('news.blessingQuote') || '"Peace and blessings be with our entire parish community."'}
            </p>
          </div>
        </div>

        {/* Bottom Back Navigation */}
        <div className="pt-6 border-t border-gold/30 flex flex-wrap items-center justify-between gap-3">
          <Link
            to="/news"
            className="inline-flex items-center gap-2 text-base font-semibold text-burgundy hover:text-gold-dark transition-colors group"
          >
            <ArrowLeft className="w-4 h-4 transition-transform duration-200 group-hover:-translate-x-1" aria-hidden="true" />
            <span>{t('news.backToNews') || 'Back to News'}</span>
          </Link>

          <Link
            to="/"
            className="text-xs sm:text-sm text-charcoal/70 hover:text-burgundy transition-colors"
          >
            {t('common.returnHome') || 'Return to Home'}
          </Link>
        </div>
      </div>
    </article>
  );
}

