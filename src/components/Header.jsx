import { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Globe, ChevronDown, Heart } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import churchConfig from '../data/churchConfig';
import { getLocalizedChurchName } from '../utils';
import EthiopianCrossIcon from './EthiopianCrossIcon';

const DARK_HERO_PATHS = new Set([
  '/',
  '/about',
  '/services',
  '/calendar',
  '/news',
  '/teachings',
  '/gallery',
  '/donations',
  '/contact',
]);

/**
 * Header Component for Ethiopian Orthodox Tewahedo Church
 * Features:
 * - Transparent over dark hero banners, solid white on scroll (> 50px) or on light-background pages
 * - Desktop horizontal navigation with active link highlighting (including News)
 * - Mobile full-screen animated drawer navigation with Escape-key support & scroll lock
 * - Language switcher dropdown (EN, AM, OM) with click-outside & Escape detection
 */
const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuPath, setMobileMenuPath] = useState(null);
  const [langDropdownPath, setLangDropdownPath] = useState(null);
  const [isMobileLangOpen, setIsMobileLangOpen] = useState(false);

  const { t, currentLanguage, setLanguage, languages } = useLanguage();
  const location = useLocation();
  const langDropdownRef = useRef(null);

  const isMobileMenuOpen = mobileMenuPath === location.pathname;
  const isLangDropdownOpen = langDropdownPath === location.pathname;

  const availableLanguages = languages && languages.length > 0 ? languages : [
    { code: 'en', name: 'English', nativeName: 'English' },
    { code: 'am', name: 'Amharic', nativeName: 'አማርኛ' },
    { code: 'om', name: 'Afaan Oromo', nativeName: 'Afaan Oromoo' },
  ];

  // Pages without a full-bleed dark hero banner (e.g., /news/:id, 404) always use solid header
  const hasDarkHero = DARK_HERO_PATHS.has(location.pathname);
  const useSolidHeader = isScrolled || !hasDarkHero;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock body scroll when mobile menu is active
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileMenuOpen]);

  // Close dropdowns/drawer on click outside or Escape
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (langDropdownRef.current && !langDropdownRef.current.contains(event.target)) {
        setLangDropdownPath(null);
      }
    };
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setLangDropdownPath(null);
        setMobileMenuPath(null);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const localizedChurchName = getLocalizedChurchName(churchConfig, currentLanguage);

  const navItems = [
    { path: '/', label: t('nav.home') || 'Home' },
    { path: '/about', label: t('nav.about') || 'About Us' },
    { path: '/services', label: t('nav.services') || 'Services' },
    { path: '/calendar', label: t('nav.calendar') || 'Calendar' },
    { path: '/news', label: t('nav.news') || 'News' },
    { path: '/teachings', label: t('nav.teachings') || 'Teachings' },
    { path: '/gallery', label: t('nav.gallery') || 'Gallery' },
    {
      path: '/donations',
      label: t('nav.donations') || t('donation.title') || 'Donations',
      isCta: true,
    },
    { path: '/contact', label: t('nav.contact') || t('contact.title') || 'Contact Us' },
  ];

  const isActive = (path) => {
    if (path === '/') {
      return location.pathname === '/';
    }
    return location.pathname === path || location.pathname.startsWith(`${path}/`);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-in-out ${
        useSolidHeader
          ? 'bg-white/95 text-charcoal shadow-md backdrop-blur-md border-b border-ivory-dark'
          : 'bg-gradient-to-b from-black/75 via-black/40 to-transparent text-white'
      }`}
      role="banner"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 gap-3">
          {/* Skip to main content (keyboard accessibility) */}
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-4 focus:z-[70] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-burgundy focus:text-white focus:text-xs focus:font-semibold focus:shadow-lg"
          >
            Skip to content
          </a>

          {/* Church Brand (Left) */}
          <Link
            to="/"
            onClick={() => {
              if (location.pathname === '/') {
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }
            }}
            className="flex flex-1 lg:flex-initial items-center gap-2.5 sm:gap-3 group focus:outline-none focus:ring-2 focus:ring-gold rounded-lg p-1 transition-transform min-w-0"
            aria-label={`${localizedChurchName} - Home`}
          >
            <div className="relative flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-burgundy text-gold border border-gold/70 shadow-md group-hover:scale-105 transition-transform duration-200 flex-shrink-0">
              <EthiopianCrossIcon className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>
            <div className="flex flex-col text-left min-w-0 flex-1">
              <span
                className={`font-heading font-bold text-xs sm:text-base leading-tight tracking-tight transition-colors duration-200 truncate lg:max-w-[210px] xl:max-w-[270px] ${
                  useSolidHeader
                    ? 'text-charcoal group-hover:text-burgundy'
                    : 'text-white group-hover:text-white/90 drop-shadow-sm'
                }`}
                title={localizedChurchName}
              >
                {localizedChurchName}
              </span>
              <span
                className={`text-[9px] sm:text-[10px] uppercase tracking-wider sm:tracking-widest font-semibold truncate lg:max-w-[210px] xl:max-w-[270px] ${
                  useSolidHeader ? 'text-gold-dark' : 'text-gold-light'
                }`}
              >
                {t('hero.label') || 'Ethiopian Orthodox Tewahedo'}
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links (Center / Right) */}
          <nav
            className="hidden lg:flex items-center gap-0.5 xl:gap-1.5 flex-shrink-0"
            role="navigation"
            aria-label="Main Navigation"
          >
            {navItems.map((item) => {
              const active = isActive(item.path);

              if (item.isCta) {
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    aria-current={active ? 'page' : undefined}
                    className={`ml-1.5 inline-flex items-center gap-1.5 px-3 xl:px-3.5 py-1.5 rounded-full text-xs font-semibold text-white shadow-sm hover:shadow-md transition-all duration-200 active:scale-95 focus:outline-none focus:ring-2 focus:ring-gold whitespace-nowrap ${
                      active
                        ? 'bg-burgundy ring-2 ring-gold'
                        : 'bg-gold-dark hover:bg-burgundy'
                    }`}
                  >
                    <Heart className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                    <span>{item.label}</span>
                  </Link>
                );
              }

              return (
                <Link
                  key={item.path}
                  to={item.path}
                  aria-current={active ? 'page' : undefined}
                  className={`relative px-2.5 xl:px-3 py-2 text-xs xl:text-[13px] font-medium rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-gold whitespace-nowrap ${
                    active
                      ? useSolidHeader
                        ? 'text-burgundy bg-burgundy/8 font-semibold'
                        : 'text-gold-light bg-white/12 font-semibold'
                      : useSolidHeader
                      ? 'text-charcoal hover:text-burgundy hover:bg-ivory'
                      : 'text-white/95 hover:text-gold-light hover:bg-white/10 drop-shadow-sm'
                  }`}
                >
                  {item.label}
                  {active && (
                    <span
                      className="absolute bottom-0.5 left-2.5 right-2.5 h-0.5 bg-gold rounded-full"
                      aria-hidden="true"
                    />
                  )}
                </Link>
              );
            })}

            {/* Desktop Language Selector Dropdown (Far Right) */}
            <div
              className={`relative ml-1.5 pl-2 border-l ${
                useSolidHeader ? 'border-gray-200' : 'border-white/25'
              }`}
              ref={langDropdownRef}
            >
              <button
                type="button"
                onClick={() => setLangDropdownPath(isLangDropdownOpen ? null : location.pathname)}
                aria-expanded={isLangDropdownOpen}
                aria-haspopup="true"
                aria-label={t('nav.selectLanguage') || 'Choose website language'}
                className={`flex items-center gap-1 px-2.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-all duration-200 border focus:outline-none focus:ring-2 focus:ring-gold ${
                  useSolidHeader
                    ? 'border-gold/50 text-charcoal hover:border-gold hover:text-burgundy bg-ivory'
                    : 'border-white/40 text-white hover:border-gold hover:text-gold-light bg-black/30'
                }`}
              >
                <Globe className={`w-3.5 h-3.5 ${useSolidHeader ? 'text-gold-dark' : 'text-gold'}`} aria-hidden="true" />
                <span>{currentLanguage.toUpperCase()}</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    isLangDropdownOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>

              {isLangDropdownOpen && (
                <div
                  role="menu"
                  aria-orientation="vertical"
                  className="absolute right-0 mt-2 w-52 rounded-xl bg-white shadow-xl ring-1 ring-black/10 py-1.5 z-50 animate-fade-in divide-y divide-gray-100"
                >
                  <div className="px-3 py-1.5 text-[10px] uppercase font-bold tracking-wider text-gray-500">
                    {t('nav.selectLanguage') || 'Select Language'}
                  </div>
                  <div className="py-1">
                    {availableLanguages.map((lang) => {
                      const isSelected = currentLanguage === lang.code;
                      return (
                        <button
                          key={lang.code}
                          type="button"
                          onClick={() => {
                            setLanguage(lang.code);
                            setLangDropdownPath(null);
                          }}
                          role="menuitem"
                          className={`w-full flex items-center justify-between px-3.5 py-2 text-xs font-medium transition-colors ${
                            isSelected
                              ? 'bg-burgundy/10 text-burgundy font-bold'
                              : 'text-charcoal hover:bg-ivory hover:text-burgundy'
                          }`}
                        >
                          <span className="flex items-center gap-2">
                            <span className="font-semibold text-[10px] uppercase px-1.5 py-0.5 rounded bg-gray-100 text-gray-700">
                              {lang.code.toUpperCase()}
                            </span>
                            <span>{lang.nativeName || lang.name}</span>
                          </span>
                          {isSelected && (
                            <span className="w-2 h-2 rounded-full bg-gold" aria-hidden="true" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </nav>

          {/* Mobile Right Controls: Language Badge + Hamburger Menu Toggle */}
          <div className="flex items-center gap-2 lg:hidden flex-shrink-0">
            <button
              type="button"
              onClick={() => {
                const nextLang =
                  currentLanguage === 'en' ? 'am' : currentLanguage === 'am' ? 'om' : 'en';
                setLanguage(nextLang);
              }}
              aria-label={`Current language: ${currentLanguage.toUpperCase()}. Tap to switch.`}
              className={`flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold uppercase transition-colors border ${
                useSolidHeader
                  ? 'border-gold/50 text-charcoal bg-ivory'
                  : 'border-white/35 text-white bg-black/35'
              }`}
            >
              <Globe className={`w-3.5 h-3.5 ${useSolidHeader ? 'text-gold-dark' : 'text-gold'}`} aria-hidden="true" />
              <span>{currentLanguage.toUpperCase()}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setMobileMenuPath(isMobileMenuOpen ? null : location.pathname);
                setIsMobileLangOpen(false);
              }}
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-navigation-overlay"
              aria-label={isMobileMenuOpen ? (t('nav.closeMenu') || 'Close Navigation Menu') : (t('nav.openMenu') || 'Open Navigation Menu')}
              className={`p-2 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-gold ${
                useSolidHeader
                  ? 'text-charcoal hover:bg-gray-100'
                  : 'text-white hover:bg-white/10'
              }`}
            >
              {isMobileMenuOpen ? (
                <X className="w-7 h-7 text-gold" aria-hidden="true" />
              ) : (
                <Menu className="w-7 h-7" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Full-Screen Overlay Navigation */}
      <div
        id="mobile-navigation-overlay"
        role="dialog"
        aria-modal="true"
        aria-label="Mobile Navigation Menu"
        className={`fixed inset-0 h-[100dvh] z-[60] bg-charcoal text-ivory lg:hidden flex flex-col justify-between transition-all duration-300 ease-in-out ${
          isMobileMenuOpen
            ? 'opacity-100 pointer-events-auto translate-x-0'
            : 'opacity-0 pointer-events-none translate-x-full'
        }`}
      >
        {/* Mobile Overlay Top Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-charcoal-light">
          <Link
            to="/"
            onClick={() => {
              setMobileMenuPath(null);
              if (location.pathname === '/') {
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }
            }}
            className="flex items-center gap-3 min-w-0"
            aria-label={`${localizedChurchName} - Home`}
          >
            <div className="flex items-center justify-center w-9 h-9 rounded-full bg-burgundy text-gold border border-gold/70 shadow-md flex-shrink-0">
              <EthiopianCrossIcon className="w-5 h-5" />
            </div>
            <div className="flex flex-col text-left min-w-0">
              <span className="font-heading font-bold text-sm text-ivory leading-tight truncate">
                {localizedChurchName}
              </span>
              <span className="text-[10px] uppercase tracking-widest text-gold font-semibold truncate">
                {t('hero.label') || 'Ethiopian Orthodox Tewahedo'}
              </span>
            </div>
          </Link>

          <button
            type="button"
            onClick={() => setMobileMenuPath(null)}
            aria-label={t('nav.closeMenu') || 'Close menu'}
            className="p-2 text-gold hover:text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-gold flex-shrink-0"
          >
            <X className="w-7 h-7" aria-hidden="true" />
          </button>
        </div>

        {/* Mobile Navigation Links */}
        <div className="flex-1 overflow-y-auto px-6 py-6 space-y-1">
          {navItems.map((item) => {
            const active = isActive(item.path);

            if (item.isCta) {
              return (
                <div key={item.path} className="pt-3 pb-2">
                  <Link
                    to={item.path}
                    onClick={() => setMobileMenuPath(null)}
                    className="w-full flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-base font-semibold text-white bg-gold-dark hover:bg-burgundy shadow-lg transition-all"
                  >
                    <Heart className="w-4 h-4 fill-current" aria-hidden="true" />
                    <span>{item.label}</span>
                  </Link>
                </div>
              );
            }

            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setMobileMenuPath(null)}
                aria-current={active ? 'page' : undefined}
                className={`flex items-center justify-between px-4 py-3 rounded-xl text-base font-medium transition-colors ${
                  active
                    ? 'bg-burgundy text-gold-light font-bold border-l-4 border-gold'
                    : 'text-ivory/90 hover:bg-charcoal-light hover:text-white'
                }`}
              >
                <span>{item.label}</span>
                {active && (
                  <span className="w-2 h-2 rounded-full bg-gold" aria-hidden="true" />
                )}
              </Link>
            );
          })}
        </div>

        {/* Mobile Drawer Footer: Language Selector & Blessings */}
        <div className="px-6 pt-4 pb-[max(1.25rem,env(safe-area-inset-bottom))] border-t border-charcoal-light bg-charcoal/95 space-y-3">
          <div>
            <button
              type="button"
              onClick={() => setIsMobileLangOpen(!isMobileLangOpen)}
              aria-expanded={isMobileLangOpen}
              className="w-full text-xs uppercase font-semibold text-gold mb-2 flex items-center justify-between gap-1.5 focus:outline-none focus:ring-2 focus:ring-gold rounded-lg px-1 py-1"
            >
              <span className="flex items-center gap-1.5">
                <Globe className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Language / ቋንቋ / Afaan</span>
              </span>
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-200 ${
                  isMobileLangOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>
            {isMobileLangOpen && (
              <div className="grid grid-cols-3 gap-2">
                {availableLanguages.map((lang) => {
                  const isSelected = currentLanguage === lang.code;
                  return (
                    <button
                      key={lang.code}
                      type="button"
                      onClick={() => {
                        setLanguage(lang.code);
                      }}
                      className={`flex flex-col items-center justify-center py-2 px-2 rounded-lg text-xs font-semibold transition-all ${
                        isSelected
                          ? 'bg-burgundy text-gold-light border border-gold'
                          : 'bg-charcoal-light text-white/85 hover:bg-charcoal-light/80'
                      }`}
                    >
                      <span className="uppercase text-[10px] text-gray-300">{lang.code}</span>
                      <span className="truncate max-w-full">{lang.nativeName || lang.name}</span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          <div className="text-center text-xs text-ivory/65 pt-2 border-t border-charcoal-light">
            {t('footer.tagline') || 'Rooted in Ancient Faith, Guided by Tradition'}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;

