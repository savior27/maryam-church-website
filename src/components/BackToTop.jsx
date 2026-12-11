import { useState, useEffect } from 'react';
import { ArrowUp } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

/**
 * Floating BackToTop button
 * Appears smoothly after scrolling down and returns the user to the top of the page.
 */
export default function BackToTop() {
  const [visible, setVisible] = useState(false);
  const { currentLanguage } = useLanguage();

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 400);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  const label =
    currentLanguage === 'am'
      ? 'ወደ ላይ ተመለስ'
      : currentLanguage === 'om'
      ? 'Gara Oliitti Deebi’aa'
      : 'Back to top';

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label={label}
      title={label}
      className="fixed bottom-5 right-4 sm:bottom-6 sm:right-6 z-40 w-11 h-11 rounded-full bg-burgundy hover:bg-green-deep text-gold border-2 border-gold/80 shadow-xl flex items-center justify-center transition-all duration-300 hover:-translate-y-1 focus:outline-none focus:ring-2 focus:ring-gold cursor-pointer animate-fade-in"
    >
      <ArrowUp className="w-5 h-5" aria-hidden="true" />
    </button>
  );
}

export { BackToTop };
