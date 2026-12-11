/**
 * Ethiopian Orthodox Cross Icon
 * Decorative sacred cross silhouette inspired by traditional Ethiopian cross motifs.
 */
export default function EthiopianCrossIcon({ className = 'w-5 h-5', ...props }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="currentColor"
      className={className}
      aria-hidden="true"
      {...props}
    >
      {/* Vertical and horizontal shafts */}
      <rect x="29" y="10" width="6" height="44" rx="1.5" />
      <rect x="14" y="24" width="36" height="6" rx="1.5" />
      {/* Decorative flared Ethiopian cross finials */}
      <rect x="25" y="7" width="14" height="5" rx="1.5" />
      <rect x="25" y="52" width="14" height="5" rx="1.5" />
      <rect x="10" y="20" width="5" height="14" rx="1.5" />
      <rect x="49" y="20" width="5" height="14" rx="1.5" />
      {/* Center diamond halo */}
      <polygon points="32,19 41,27 32,35 23,27" opacity="0.9" />
      <circle cx="32" cy="27" r="2.5" fill="#641E2B" />
    </svg>
  );
}

export { EthiopianCrossIcon };
