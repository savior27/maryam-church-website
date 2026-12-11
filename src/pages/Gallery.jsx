import { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import {
  Maximize2,
  X,
  ChevronLeft,
  ChevronRight,
  Camera,
  CheckCircle2,
  MapPin,
  Play,
  Video,
} from 'lucide-react';
import { useDocumentTitle } from '../hooks';
import { useLanguage } from '../i18n/LanguageContext';
import { galleryImages, galleryCategories } from '../data/gallery';
import PageHero from '../components/PageHero';
import NoticeBanner from '../components/NoticeBanner';
import ImageWithFallback from '../components/ImageWithFallback';
import { getLocalizedField } from '../utils';

/**
 * Photo and video gallery page
 * Features:
 * - Authentic St. Mary Ketabero parish sanctuary spotlight first
 * - Modern responsive media grid with consistent proportions & loading shimmer
 * - Category filter pills with item counts
 * - Smooth hover effects + touch-friendly mobile captions
 * - Full-screen lightbox with Prev/Next, Close, keyboard arrows/Escape/Home/End,
 *   touch swipe navigation, and interactive thumbnail strip
 */
export default function Gallery() {
  const { t, currentLanguage } = useLanguage();

  useDocumentTitle(t('nav.gallery') || 'Gallery');

  const [activeCategory, setActiveCategory] = useState('All');
  const [isOpen, setIsOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const touchStartXRef = useRef(null);
  const closeBtnRef = useRef(null);

  const parishFeature = useMemo(
    () => galleryImages.find((img) => img.isParishPhoto) || galleryImages[0],
    []
  );

  const getCategoryLabel = useCallback(
    (category) => {
      if (category === 'All') return t('gallery.all') || 'All';
      if (category === 'Church Building') return t('gallery.categories.churchBuilding') || category;
      if (category === 'Religious Celebrations') return t('gallery.categories.religiousCelebrations') || category;
      if (category === 'Community Activities') return t('gallery.categories.communityActivities') || category;
      if (category === 'Church Events') return t('gallery.categories.churchEvents') || category;
      return category;
    },
    [t]
  );

  const categoryCounts = useMemo(() => {
    const counts = { All: galleryImages.length };
    for (const img of galleryImages) {
      if (img.category) {
        counts[img.category] = (counts[img.category] || 0) + 1;
      }
    }
    return counts;
  }, []);

  const filteredImages = useMemo(() => {
    if (!galleryImages || galleryImages.length === 0) return [];
    if (activeCategory === 'All') return galleryImages;
    return galleryImages.filter((img) => img.category === activeCategory);
  }, [activeCategory]);

  const openLightbox = useCallback((index) => {
    setCurrentIndex(index);
    setIsOpen(true);
  }, []);

  const openParishFeatureLightbox = () => {
    if (!parishFeature) return;
    const idxInFiltered = filteredImages.findIndex((item) => item.id === parishFeature.id);
    if (idxInFiltered >= 0) {
      openLightbox(idxInFiltered);
    } else {
      setActiveCategory('All');
      const idxInAll = galleryImages.findIndex((item) => item.id === parishFeature.id);
      openLightbox(Math.max(0, idxInAll));
    }
  };

  const closeLightbox = useCallback(() => {
    setIsOpen(false);
  }, []);

  const nextImage = useCallback(() => {
    if (filteredImages.length === 0) return;
    setCurrentIndex((prev) => (prev + 1) % filteredImages.length);
  }, [filteredImages.length]);

  const prevImage = useCallback(() => {
    if (filteredImages.length === 0) return;
    setCurrentIndex((prev) => (prev - 1 + filteredImages.length) % filteredImages.length);
  }, [filteredImages.length]);

  useEffect(() => {
    if (!isOpen) return;

    closeBtnRef.current?.focus();

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        closeLightbox();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        nextImage();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        prevImage();
      } else if (e.key === 'Home') {
        e.preventDefault();
        setCurrentIndex(0);
      } else if (e.key === 'End') {
        e.preventDefault();
        setCurrentIndex(Math.max(0, filteredImages.length - 1));
      }
    };

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, closeLightbox, nextImage, prevImage, filteredImages.length]);

  const handleTouchStart = (e) => {
    touchStartXRef.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e) => {
    if (touchStartXRef.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartXRef.current;
    const deltaX = endX - touchStartXRef.current;
    touchStartXRef.current = null;

    if (Math.abs(deltaX) > 45) {
      if (deltaX < 0) {
        nextImage();
      } else {
        prevImage();
      }
    }
  };

  const currentImage = filteredImages[currentIndex];

  return (
    <div className="bg-ivory min-h-screen pb-24">
      <PageHero
        title={t('gallery.title') || 'Photo Gallery'}
        subtitle={t('gallery.subtitle')}
        breadcrumbLabel={t('nav.gallery') || 'Gallery'}
        backgroundImage="https://images.unsplash.com/photo-1548407260-da850faa41e8?w=1600&auto=format&fit=crop&q=80"
        imageAlt="St. Mary Church photo gallery"
      />

      {/* Main Container */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 md:pt-16 space-y-10">
        {/* Authenticity Notice */}
        <div className="max-w-3xl mx-auto">
          <NoticeBanner
            message={
              t('gallery.sampleNotice') ||
              'Our authentic parish photograph of St. Mary Church in Ketabero is featured first, accompanied by representative imagery of Ethiopian Orthodox Tewahedo liturgical life.'
            }
          />
        </div>

        {/* Featured Authentic Parish Photograph Spotlight */}
        {parishFeature && (
          <section aria-labelledby="parish-photo-spotlight">
            <div className="bg-white rounded-2xl overflow-hidden shadow-md border border-gold/30 border-t-4 border-t-green-deep grid grid-cols-1 lg:grid-cols-12 items-stretch">
              <button
                type="button"
                onClick={openParishFeatureLightbox}
                className="lg:col-span-7 relative aspect-[4/3] lg:aspect-auto lg:min-h-[340px] bg-charcoal overflow-hidden group cursor-pointer text-left focus:outline-none focus:ring-2 focus:ring-gold"
                aria-label={`${t('gallery.featuredTitle') || 'St. Mary Church Sanctuary'} — ${t('gallery.viewFullScreen') || 'View Full Size'}`}
              >
                <ImageWithFallback
                  src={parishFeature.src}
                  alt={getLocalizedField(parishFeature, 'alt', currentLanguage)}
                  loading="eager"
                  className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/70 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
                <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-green-deep text-white text-xs font-semibold shadow-md border border-gold/40">
                  <CheckCircle2 className="w-3.5 h-3.5 text-gold" aria-hidden="true" />
                  <span>{t('gallery.officialBadge') || 'Official Parish Photo • Ketabero'}</span>
                </span>
                <span className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-charcoal/85 text-white text-xs font-semibold border border-gold/40 group-hover:bg-burgundy transition-colors">
                  <Maximize2 className="w-3.5 h-3.5 text-gold" aria-hidden="true" />
                  <span>{t('gallery.viewFullScreen') || 'View Full Size'}</span>
                </span>
              </button>

              <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between bg-white">
                <div>
                  <div className="inline-flex items-center gap-1.5 text-xs uppercase tracking-wider font-semibold text-green-deep mb-2">
                    <MapPin className="w-3.5 h-3.5 text-gold-dark" aria-hidden="true" />
                    <span>{t('gallery.officialBadge') || 'Official Parish Photo • Ketabero'}</span>
                  </div>
                  <h2
                    id="parish-photo-spotlight"
                    className="font-heading text-2xl sm:text-3xl font-bold text-charcoal mb-3 leading-snug"
                  >
                    {t('gallery.featuredTitle') || 'St. Mary Church Sanctuary in Ketabero'}
                  </h2>
                  <p className="text-charcoal/80 text-sm sm:text-base leading-relaxed mb-4">
                    {getLocalizedField(parishFeature, 'caption', currentLanguage)}
                  </p>
                  <p className="text-xs text-charcoal/65 leading-relaxed">
                    {t('gallery.featuredSubtitle') ||
                      'Photographed in Ketabero Kebele, Agaro Woreda, Jimma Zone — click to view full screen.'}
                  </p>
                </div>

                <div className="pt-6 mt-6 border-t border-gray-100">
                  <button
                    type="button"
                    onClick={openParishFeatureLightbox}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-burgundy hover:bg-burgundy-light text-white text-sm font-semibold shadow-sm hover:shadow-md transition-all cursor-pointer"
                  >
                    <Maximize2 className="w-4 h-4 text-gold" aria-hidden="true" />
                    <span>{t('gallery.viewFullScreen') || 'View Full Size'}</span>
                  </button>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Category Filter Pills with Item Counts */}
        <div
          className="flex flex-wrap items-center justify-center gap-2 sm:gap-3"
          role="tablist"
          aria-label="Gallery Categories"
        >
          {galleryCategories.map((category) => {
            const isActive = activeCategory === category;
            const count = categoryCounts[category] || 0;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => {
                  setActiveCategory(category);
                  setCurrentIndex(0);
                }}
                className={`px-4 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer shadow-2xs inline-flex items-center gap-2 ${
                  isActive
                    ? 'bg-burgundy text-white shadow-sm ring-2 ring-burgundy/25'
                    : 'bg-white border border-gray-200 text-charcoal hover:border-gold hover:text-burgundy'
                }`}
              >
                <span>{getCategoryLabel(category)}</span>
                <span
                  className={`text-[11px] px-1.5 py-0.5 rounded-full ${
                    isActive ? 'bg-white/20 text-gold-light' : 'bg-ivory text-charcoal/70'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Modern Proportional Image Grid */}
        {filteredImages.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5 md:gap-6">
            {filteredImages.map((image, idx) => {
              const currentTitle = getLocalizedField(image, 'title', currentLanguage);
              const currentCaption = getLocalizedField(image, 'caption', currentLanguage);
              const currentAlt =
                getLocalizedField(image, 'alt', currentLanguage) ||
                (image.type === 'video' ? t('gallery.videoLabel') : 'Parish photograph');
              const currentCategoryName = getLocalizedField(image, 'category', currentLanguage);
              const isVideo = image.type === 'video';

              return (
                <button
                  key={image.id || idx}
                  type="button"
                  onClick={() => openLightbox(idx)}
                  className="group relative cursor-pointer overflow-hidden rounded-xl sm:rounded-2xl bg-charcoal aspect-square sm:aspect-[4/3] shadow-sm hover:shadow-xl border border-ivory-dark transition-all duration-300 hover:-translate-y-1 text-left focus:outline-none focus:ring-2 focus:ring-gold"
                  aria-label={
                    isVideo
                      ? `${t('gallery.playVideo')}: ${currentTitle || currentAlt}`
                      : currentCaption || currentAlt
                  }
                >
                  {isVideo ? (
                    <video
                      src={image.src}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      preload="metadata"
                      playsInline
                      muted
                      aria-hidden="true"
                      tabIndex={-1}
                    />
                  ) : (
                    <ImageWithFallback
                      src={image.src}
                      alt={currentAlt}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      fallbackLabel={currentCategoryName}
                    />
                  )}

                  {/* Top Authenticity Pill */}
                  <div className="absolute top-2 left-2 sm:top-3 sm:left-3 z-10 max-w-[calc(100%-1rem)]">
                    {isVideo ? (
                      <span className="inline-flex items-center gap-1 px-2 sm:px-2.5 py-0.5 rounded-full bg-burgundy/90 text-white text-[9px] sm:text-[10px] font-semibold border border-gold/50 shadow-xs">
                        <Video className="w-3 h-3 text-gold flex-shrink-0" aria-hidden="true" />
                        <span>{t('gallery.videoLabel')}</span>
                      </span>
                    ) : image.isParishPhoto ? (
                      <span className="inline-flex items-center gap-1 px-2 sm:px-2.5 py-0.5 rounded-full bg-green-deep/90 text-white text-[9px] sm:text-[10px] font-semibold border border-gold/40 shadow-xs truncate max-w-full">
                        <CheckCircle2 className="w-3 h-3 text-gold flex-shrink-0" aria-hidden="true" />
                        <span className="truncate">{t('gallery.officialBadge') || 'Official Parish Photo'}</span>
                      </span>
                    ) : (
                      <span className="inline-block px-2 py-0.5 rounded-full bg-charcoal/75 backdrop-blur-xs text-ivory/90 text-[9px] sm:text-[10px] font-medium border border-white/15">
                        {t('gallery.representativeBadge') || 'Representative'}
                      </span>
                    )}
                  </div>

                  {isVideo && (
                    <span
                      className="absolute left-1/2 top-1/2 z-10 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/60 bg-charcoal/70 text-white shadow-lg transition-transform group-hover:scale-110"
                      aria-hidden="true"
                    >
                      <Play className="ml-1 h-6 w-6 fill-current" />
                    </span>
                  )}

                  {/* Top-right Expand Button Indicator (sm+) */}
                  <div
                    className="hidden sm:flex absolute top-3 right-3 z-10 w-8 h-8 rounded-full bg-charcoal/70 text-gold border border-gold/40 items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:scale-110"
                    aria-hidden="true"
                  >
                    <Maximize2 className="w-3.5 h-3.5" />
                  </div>

                  {/* Persistent Subtle Bottom Scrim (mobile-friendly) + Enhanced Hover Reveal */}
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-charcoal/95 via-charcoal/70 to-transparent p-2.5 sm:p-3.5 pt-8 sm:pt-10 transition-all duration-300">
                    {currentCategoryName && (
                      <span className="inline-block text-[9px] sm:text-[10px] uppercase tracking-wider text-gold font-semibold mb-0.5 truncate max-w-full">
                        {currentCategoryName}
                      </span>
                    )}
                    {isVideo && currentTitle && (
                      <p className="text-white text-[11px] sm:text-xs font-semibold line-clamp-1 leading-snug">
                        {currentTitle}
                      </p>
                    )}
                    {currentCaption && (
                      <p className="text-white text-[11px] sm:text-xs font-medium line-clamp-1 sm:line-clamp-2 leading-snug">
                        {currentCaption}
                      </p>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-16 bg-white rounded-2xl border border-gray-100 max-w-md mx-auto">
            <Camera className="w-12 h-12 text-gold-dark mx-auto mb-3 opacity-60" aria-hidden="true" />
            <p className="text-charcoal/70">
              {t('common.sampleContent') || 'No photos available in this category.'}
            </p>
          </div>
        )}
      </div>

      {/* Lightbox Modal (Keyboard + Touch Swipe + Thumbnail Strip) */}
      {isOpen && currentImage && (
        <div
          className="fixed inset-0 h-[100dvh] z-50 bg-black/92 backdrop-blur-md flex flex-col justify-between p-3 sm:p-6 pb-[max(0.75rem,env(safe-area-inset-bottom))] animate-fade-in"
          onClick={closeLightbox}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          role="dialog"
          aria-modal="true"
          aria-label={t('gallery.mediaViewer')}
        >
          {/* Top Bar: Counter, Authenticity Tag, Close Button */}
          <div
            className="flex items-center justify-between gap-2 sm:gap-3 z-50"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-2 flex-wrap min-w-0">
              <span className="px-2.5 sm:px-3 py-1 rounded-full bg-white/10 text-white text-xs sm:text-sm font-semibold border border-white/15">
                {currentIndex + 1} / {filteredImages.length}
              </span>
              {currentImage.type === 'video' ? (
                <span className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1 rounded-full bg-burgundy text-white text-[11px] sm:text-xs font-semibold border border-gold/40">
                  <Video className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                  <span>{t('gallery.videoLabel')}</span>
                </span>
              ) : currentImage.isParishPhoto ? (
                <span className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1 rounded-full bg-green-deep text-white text-[11px] sm:text-xs font-semibold border border-gold/40 truncate max-w-[200px] sm:max-w-none">
                  <CheckCircle2 className="w-3.5 h-3.5 text-gold flex-shrink-0" aria-hidden="true" />
                  <span className="truncate">{t('gallery.officialBadge') || 'Official Parish Photo • Ketabero'}</span>
                </span>
              ) : (
                <span className="inline-block px-2.5 sm:px-3 py-1 rounded-full bg-white/10 text-ivory/85 text-[11px] sm:text-xs font-medium border border-white/15 truncate max-w-[200px] sm:max-w-none">
                  {t('gallery.representativeBadge') || 'Representative Orthodox Photo'}
                </span>
              )}
            </div>

            <button
              ref={closeBtnRef}
              type="button"
              onClick={closeLightbox}
              className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white/10 hover:bg-burgundy text-white flex items-center justify-center transition-colors cursor-pointer border border-white/25 focus:outline-none focus:ring-2 focus:ring-gold flex-shrink-0"
              aria-label={t('gallery.close') || 'Close Lightbox'}
            >
              <X className="w-6 h-6" aria-hidden="true" />
            </button>
          </div>

          {/* Center Image Stage + Prev/Next Buttons */}
          <div className="relative flex-1 flex items-center justify-center my-2 sm:my-3 min-h-0">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                prevImage();
              }}
              className="hidden sm:flex absolute left-4 top-1/2 -translate-y-1/2 z-50 w-12 h-12 rounded-full bg-black/55 hover:bg-burgundy text-white items-center justify-center transition-colors cursor-pointer border border-white/25 focus:outline-none focus:ring-2 focus:ring-gold"
              aria-label={t('gallery.prev') || 'Previous Image'}
            >
              <ChevronLeft className="w-6 h-6" aria-hidden="true" />
            </button>

            <div
              className="w-full max-w-5xl max-h-full flex flex-col items-center justify-center px-1 sm:px-16"
              onClick={(e) => e.stopPropagation()}
            >
              {currentImage.type === 'video' ? (
                <video
                  key={currentImage.id}
                  src={currentImage.src}
                  className="max-h-[55dvh] sm:max-h-[65dvh] w-full max-w-full rounded-xl border border-white/10 bg-black object-contain shadow-2xl"
                  controls
                  playsInline
                  preload="metadata"
                  aria-label={`${getLocalizedField(currentImage, 'title', currentLanguage)}. ${getLocalizedField(currentImage, 'caption', currentLanguage)}`}
                  onTouchStart={(e) => e.stopPropagation()}
                  onTouchEnd={(e) => e.stopPropagation()}
                />
              ) : (
                <div className="relative max-h-[55dvh] sm:max-h-[65dvh] flex items-center justify-center overflow-hidden rounded-xl shadow-2xl bg-black/50 border border-white/10">
                  <ImageWithFallback
                    key={currentImage.id}
                    src={currentImage.fullSrc || currentImage.src}
                    alt={getLocalizedField(currentImage, 'alt', currentLanguage) || 'Enlarged photo'}
                    className="max-h-[55dvh] sm:max-h-[65dvh] w-auto max-w-full object-contain animate-fade-in"
                    loading="eager"
                  />
                </div>
              )}

              <div className="mt-3 text-center max-w-2xl px-2">
                {currentImage.type === 'video' && getLocalizedField(currentImage, 'title', currentLanguage) && (
                  <p className="text-white text-xs sm:text-base font-semibold leading-snug">
                    {getLocalizedField(currentImage, 'title', currentLanguage)}
                  </p>
                )}
                {getLocalizedField(currentImage, 'caption', currentLanguage) && (
                  <p className="text-white text-xs sm:text-base font-medium leading-snug">
                    {getLocalizedField(currentImage, 'caption', currentLanguage)}
                  </p>
                )}
                <p className="text-ivory/60 text-[11px] mt-1">
                  {t('gallery.keyboardHint') || 'Use ← → arrow keys or swipe to browse • Esc to close'}
                </p>
              </div>

              {/* Mobile Prev / Next Controls */}
              {filteredImages.length > 1 && (
                <div className="flex sm:hidden items-center justify-center gap-4 mt-3">
                  <button
                    type="button"
                    onClick={prevImage}
                    className="inline-flex items-center gap-1 px-4 py-2 rounded-full bg-white/15 active:bg-burgundy text-white text-xs font-semibold border border-white/25"
                    aria-label={t('gallery.prev') || 'Previous Image'}
                  >
                    <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                    <span>{t('gallery.prev') || 'Previous'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={nextImage}
                    className="inline-flex items-center gap-1 px-4 py-2 rounded-full bg-white/15 active:bg-burgundy text-white text-xs font-semibold border border-white/25"
                    aria-label={t('gallery.next') || 'Next Image'}
                  >
                    <span>{t('gallery.next') || 'Next'}</span>
                    <ChevronRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                nextImage();
              }}
              className="hidden sm:flex absolute right-4 top-1/2 -translate-y-1/2 z-50 w-12 h-12 rounded-full bg-black/55 hover:bg-burgundy text-white items-center justify-center transition-colors cursor-pointer border border-white/25 focus:outline-none focus:ring-2 focus:ring-gold"
              aria-label={t('gallery.next') || 'Next Image'}
            >
              <ChevronRight className="w-6 h-6" aria-hidden="true" />
            </button>
          </div>

          {/* Bottom Scrollable Thumbnail Strip */}
          {filteredImages.length > 1 && (
            <div
              className="no-scrollbar flex items-center justify-start sm:justify-center gap-2 overflow-x-auto pb-1 pt-2 border-t border-white/10"
              onClick={(e) => e.stopPropagation()}
            >
              {filteredImages.map((thumb, idx) => {
                const isSelected = idx === currentIndex;
                return (
                  <button
                    key={thumb.id || idx}
                    type="button"
                    onClick={() => setCurrentIndex(idx)}
                    aria-label={getLocalizedField(thumb, 'caption', currentLanguage) || `Photo ${idx + 1}`}
                    aria-current={isSelected ? 'true' : undefined}
                    className={`relative w-14 h-11 sm:w-16 sm:h-12 rounded-lg overflow-hidden flex-shrink-0 border-2 transition-all cursor-pointer ${
                      isSelected
                        ? 'border-gold scale-105 opacity-100 shadow-md'
                        : 'border-transparent opacity-55 hover:opacity-90'
                    }`}
                  >
                    {thumb.type === 'video' ? (
                      <>
                        <video
                          src={thumb.src}
                          className="h-full w-full object-cover"
                          preload="metadata"
                          playsInline
                          muted
                          aria-hidden="true"
                        />
                        <span className="absolute inset-0 flex items-center justify-center bg-black/25" aria-hidden="true">
                          <Play className="h-4 w-4 fill-current text-white" />
                        </span>
                      </>
                    ) : (
                      <ImageWithFallback
                        src={thumb.src}
                        alt=""
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
