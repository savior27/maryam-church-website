import { Info } from 'lucide-react';

/**
 * Reusable NoticeBanner Component
 * Styled parish advisory or informational note box.
 */
export default function NoticeBanner({ title, message, icon: Icon = Info, className = '' }) {
  return (
    <div
      className={`bg-gold/10 border border-gold/30 rounded-xl p-4 sm:p-5 flex items-start gap-3.5 text-xs sm:text-sm text-charcoal/85 shadow-2xs ${className}`}
    >
      <div className="w-8 h-8 rounded-full bg-gold/20 flex items-center justify-center flex-shrink-0 text-gold-dark mt-0.5">
        <Icon className="w-4 h-4 text-gold-dark" aria-hidden="true" />
      </div>
      <div className="leading-relaxed">
        {title && (
          <h3 className="font-heading text-base sm:text-lg font-bold text-charcoal mb-1">
            {title}
          </h3>
        )}
        <p>{message}</p>
      </div>
    </div>
  );
}

export { NoticeBanner };
