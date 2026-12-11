import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import EthiopianCrossIcon from './EthiopianCrossIcon';

/**
 * Reusable PageHero Component
 * Unified subpage header with background image, deep burgundy/dark-green gradient overlay,
 * accessible breadcrumb navigation, Ethiopian Cross crest, and gold accent line.
 */
export default function PageHero({
  title,
  subtitle,
  breadcrumbLabel,
  backgroundImage,
  imageAlt = 'Ethiopian Orthodox Tewahedo Church sanctuary',
}) {
  const { t } = useLanguage();

  return (
    <section
      className="relative min-h-[290px] md:min-h-[350px] pt-20 flex items-center justify-center overflow-hidden bg-charcoal"
      aria-label={title}
    >
      {backgroundImage && (
        <div
          className="hero-bg-responsive absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-out"
          style={{ backgroundImage: `url('${backgroundImage}')` }}
          role="img"
          aria-label={imageAlt}
        />
      )}
      <div
        className="absolute inset-0 bg-gradient-to-b from-burgundy-dark/80 via-charcoal/75 to-charcoal/95"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(36,75,60,0.28),transparent_65%)]"
        aria-hidden="true"
      />

      <div className="relative z-10 text-center px-4 sm:px-6 max-w-4xl mx-auto py-10 md:py-12">
        <div className="w-10 h-10 rounded-full bg-burgundy/90 text-gold border border-gold/70 flex items-center justify-center mx-auto mb-3 shadow-md">
          <EthiopianCrossIcon className="w-5 h-5" />
        </div>

        <nav
          aria-label="Breadcrumb"
          className="flex items-center justify-center gap-2 text-xs md:text-sm text-ivory/85 mb-3"
        >
          <Link
            to="/"
            className="hover:text-gold-light transition-colors focus:outline-none focus:ring-1 focus:ring-gold rounded px-1"
          >
            {t('nav.home') || 'Home'}
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-gold" aria-hidden="true" />
          <span className="text-gold-light font-semibold" aria-current="page">
            {breadcrumbLabel || title}
          </span>
        </nav>

        <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight drop-shadow-md">
          {title}
        </h1>

        {subtitle && (
          <p className="text-sm sm:text-base md:text-lg text-ivory/85 max-w-2xl mx-auto mt-3 leading-relaxed">
            {subtitle}
          </p>
        )}

        <div
          className="w-20 h-1 bg-gradient-to-r from-transparent via-gold to-transparent rounded-full mx-auto mt-5"
          aria-hidden="true"
        />
      </div>

      {/* Bottom cream blend */}
      <div
        className="absolute bottom-0 left-0 right-0 h-8 bg-gradient-to-t from-ivory to-transparent pointer-events-none"
        aria-hidden="true"
      />
    </section>
  );
}

export { PageHero };
