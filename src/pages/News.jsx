import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, ArrowRight, Sparkles, Tag, Search } from 'lucide-react';
import { useDocumentTitle } from '../hooks';
import { useLanguage } from '../i18n/LanguageContext';
import SectionHeading from '../components/SectionHeading';
import NewsCard from '../components/NewsCard';
import PageHero from '../components/PageHero';
import NoticeBanner from '../components/NoticeBanner';
import ImageWithFallback from '../components/ImageWithFallback';
import news from '../data/news';
import { formatDate, getLocalizedField } from '../utils';

/**
 * News & Announcements Listing Page
 * Displays church news, announcements, search/category filtering, and community updates
 * with full English, Amharic, and Afaan Oromo support.
 */
export default function News() {
  const { t, currentLanguage } = useLanguage();
  useDocumentTitle(t('nav.news') || 'News & Announcements');

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = useMemo(() => {
    const unique = Array.from(new Set(news.map((item) => item.category).filter(Boolean)));
    return ['All', ...unique];
  }, []);

  const getCategoryDisplay = (cat) => {
    if (cat === 'All') return t('news.allCategories') || 'All';
    const match = news.find((n) => n.category === cat);
    return match ? getLocalizedField(match, 'category', currentLanguage) : cat;
  };

  const featuredArticle = news.find((item) => item.featured) || (news.length > 0 ? news[0] : null);

  const filteredArticles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const isFiltering = q.length > 0 || selectedCategory !== 'All';
    const baseList = isFiltering
      ? news
      : featuredArticle
      ? news.filter((item) => item.id !== featuredArticle.id)
      : news;

    return baseList.filter((item) => {
      const matchesCat = selectedCategory === 'All' || item.category === selectedCategory;
      if (!matchesCat) return false;
      if (!q) return true;
      const title = getLocalizedField(item, 'title', currentLanguage).toLowerCase();
      const excerpt = getLocalizedField(item, 'excerpt', currentLanguage).toLowerCase();
      return title.includes(q) || excerpt.includes(q);
    });
  }, [searchQuery, selectedCategory, featuredArticle, currentLanguage]);

  const showFeatured = Boolean(featuredArticle && !searchQuery.trim() && selectedCategory === 'All');
  const locale = currentLanguage === 'am' ? 'am-ET' : 'en-US';

  return (
    <div className="bg-ivory min-h-screen pb-20">
      <PageHero
        title={t('news.title') || 'News & Announcements'}
        subtitle={t('news.subtitle')}
        breadcrumbLabel={t('nav.news') || 'News'}
        backgroundImage="https://images.unsplash.com/photo-1548407260-da850faa41e8?w=1600&auto=format&fit=crop&q=80"
        imageAlt="Ethiopian Orthodox parish sanctuary"
      />

      {/* Main Content Container */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 md:pt-16">
        {/* Parish Notice Banner */}
        <div className="mb-10 max-w-3xl mx-auto">
          <NoticeBanner
            message={
              t('news.sampleNotice') ||
              'Parish bulletins and spiritual announcements are shared here. Contact the parish administration for the latest weekly notices.'
            }
          />
        </div>

        {/* Search & Category Filter Bar */}
        <div className="mb-12 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 bg-white p-4 rounded-2xl border border-gray-100 shadow-2xs">
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  aria-pressed={active}
                  className={`px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold transition-all ${
                    active
                      ? 'bg-burgundy text-white shadow-xs'
                      : 'bg-ivory text-charcoal hover:bg-gold/15 hover:text-burgundy border border-gray-200'
                  }`}
                >
                  {getCategoryDisplay(cat)}
                </button>
              );
            })}
          </div>

          <div className="relative w-full md:w-72">
            <Search
              className="w-4 h-4 text-charcoal/50 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t('news.searchPlaceholder') || 'Search announcements...'}
              aria-label={t('news.searchPlaceholder') || 'Search announcements'}
              className="w-full pl-10 pr-4 py-2.5 text-base sm:text-sm bg-ivory border border-gray-200 rounded-full text-charcoal placeholder:text-charcoal/50 focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold"
            />
          </div>
        </div>

        {/* Featured Article Section */}
        {showFeatured && (
          <section className="mb-16 md:mb-20" aria-labelledby="featured-news-heading">
            <div className="flex items-center gap-2 mb-6">
              <Sparkles className="w-5 h-5 text-gold-dark" aria-hidden="true" />
              <h2
                id="featured-news-heading"
                className="font-heading text-2xl md:text-3xl font-bold text-charcoal"
              >
                {t('news.featured') || 'Featured Announcement'}
              </h2>
            </div>

            <article className="bg-white rounded-2xl overflow-hidden shadow-lg border border-gold/20 border-t-4 border-t-gold hover:shadow-xl transition-all duration-300">
              <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                {/* Image (Left on desktop) */}
                <div className="lg:col-span-7 relative overflow-hidden aspect-[4/3] sm:aspect-video lg:aspect-auto lg:min-h-[380px] bg-ivory">
                  <ImageWithFallback
                    src={featuredArticle.image}
                    alt={getLocalizedField(featuredArticle, 'title', currentLanguage)}
                    className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                    loading="eager"
                    fallbackLabel={t('hero.label') || 'St. Mary Church'}
                  />
                  <div className="absolute top-4 left-4 flex items-center gap-2">
                    <span className="bg-burgundy text-white font-semibold text-xs tracking-wider uppercase px-3 py-1.5 rounded-full shadow-md border border-gold/30 flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-gold" aria-hidden="true" />
                      {t('news.featured') || 'Featured'}
                    </span>
                    {featuredArticle.category && (
                      <span className="bg-charcoal/85 backdrop-blur-xs text-white text-xs font-medium px-3 py-1 rounded-full uppercase tracking-wider">
                        {getLocalizedField(featuredArticle, 'category', currentLanguage)}
                      </span>
                    )}
                  </div>
                </div>

                {/* Content (Right on desktop) */}
                <div className="lg:col-span-5 p-6 sm:p-8 md:p-10 flex flex-col justify-between bg-white">
                  <div>
                    {featuredArticle.date && (
                      <div className="flex items-center gap-2 text-xs sm:text-sm text-charcoal/65 mb-3">
                        <Calendar className="w-4 h-4 text-gold-dark flex-shrink-0" aria-hidden="true" />
                        <time dateTime={featuredArticle.date}>
                          {formatDate(featuredArticle.date, locale)}
                        </time>
                      </div>
                    )}

                    <h3 className="font-heading text-2xl sm:text-3xl font-bold text-charcoal hover:text-burgundy transition-colors leading-tight mb-4">
                      <Link to={`/news/${featuredArticle.id}`}>
                        {getLocalizedField(featuredArticle, 'title', currentLanguage)}
                      </Link>
                    </h3>

                    <p className="text-charcoal/80 text-base leading-relaxed line-clamp-4 mb-6">
                      {getLocalizedField(featuredArticle, 'excerpt', currentLanguage)}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-gray-100">
                    <Link
                      to={`/news/${featuredArticle.id}`}
                      className="inline-flex items-center gap-2 text-base font-semibold text-burgundy hover:text-gold-dark transition-colors group"
                    >
                      <span>{t('news.readMore') || 'Read More'}</span>
                      <ArrowRight className="w-4 h-4 text-gold-dark group-hover:translate-x-1.5 transition-transform duration-200" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </div>
            </article>
          </section>
        )}

        {/* Recent Announcements Grid */}
        <section aria-labelledby="recent-announcements-heading">
          <SectionHeading
            label={t('news.label') || 'Parish Updates'}
            title={showFeatured ? (t('news.recent') || 'Recent Announcements') : (t('news.allNews') || 'All News')}
            subtitle={t('news.subtitle') || 'Stay connected with ongoing church liturgies, spiritual gatherings, and parish activities.'}
          />

          {filteredArticles.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {filteredArticles.map((item) => (
                <NewsCard key={item.id} {...item} featured={false} />
              ))}
            </div>
          ) : (
            <div className="text-center py-16 bg-white rounded-xl border border-gray-100 max-w-md mx-auto px-6">
              <Tag className="w-12 h-12 text-gold-dark mx-auto mb-3 opacity-70" aria-hidden="true" />
              <p className="text-charcoal/75">
                {t('news.noMatches') || 'No announcements match your search.'}
              </p>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

