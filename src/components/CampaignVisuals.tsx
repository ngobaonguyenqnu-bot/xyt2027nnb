import React from 'react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'lazy' | 'eager';
  title?: string;
}

export function SafeImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  loading = 'lazy',
  title,
}: SafeImageProps) {
  const [failed, setFailed] = React.useState(false);

  React.useEffect(() => {
    setFailed(false);
  }, [src]);

  if (failed || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#7A1622] via-[#5B1019] to-[#244F38] text-[#FBF8F3] p-6 text-center ${className}`}
      >
        <HoaMaiMark className="w-8 h-8 text-[#D8B04C] mb-2 opacity-90" />
        <p className="font-serif text-sm tracking-wide max-w-[220px]">
          {title || alt}
        </p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}

/** Minimal 5-petal Vietnamese apricot blossom (hoa mai) crest */
export function HoaMaiMark({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
      <g fill="currentColor">
        <ellipse cx="18" cy="8.5" rx="4.4" ry="6.2" />
        <ellipse cx="18" cy="8.5" rx="4.4" ry="6.2" transform="rotate(72 18 18)" />
        <ellipse cx="18" cy="8.5" rx="4.4" ry="6.2" transform="rotate(144 18 18)" />
        <ellipse cx="18" cy="8.5" rx="4.4" ry="6.2" transform="rotate(216 18 18)" />
        <ellipse cx="18" cy="8.5" rx="4.4" ry="6.2" transform="rotate(288 18 18)" />
      </g>
      <circle cx="18" cy="18" r="3.2" fill="#7A1622" />
      <circle cx="18" cy="18" r="1.4" fill="#FBF8F3" />
    </svg>
  );
}

/** Subtle Central Highlands (Tây Nguyên) thổ cẩm geometric divider band */
export function BrocadeDivider({
  tone = 'light',
  className = '',
}: {
  tone?: 'light' | 'dark' | 'gold';
  className?: string;
}) {
  const stroke =
    tone === 'dark' ? '#E5C773' : tone === 'gold' ? '#C99A2E' : '#7A1622';
  const lineOpacity = tone === 'dark' ? 0.38 : 0.25;

  return (
    <div className={`w-full flex items-center gap-4 ${className}`} aria-hidden="true">
      <div className="flex-1 h-px" style={{ backgroundColor: stroke, opacity: lineOpacity }} />
      <svg width="72" height="12" viewBox="0 0 72 12" fill="none" className="shrink-0">
        <path
          d="M2 6L8 1L14 6L8 11L2 6Z"
          stroke={stroke}
          strokeOpacity="0.65"
          strokeWidth="1"
        />
        <path
          d="M22 6L36 1L50 6L36 11L22 6Z"
          stroke={stroke}
          strokeOpacity="0.8"
          strokeWidth="1.1"
        />
        <circle cx="36" cy="6" r="1.8" fill={stroke} fillOpacity="0.8" />
        <path
          d="M58 6L64 1L70 6L64 11L58 6Z"
          stroke={stroke}
          strokeOpacity="0.65"
          strokeWidth="1"
        />
      </svg>
      <div className="flex-1 h-px" style={{ backgroundColor: stroke, opacity: lineOpacity }} />
    </div>
  );
}

export function PageHeroBanner({
  kicker,
  title,
  subtitle,
  imageUrl,
  details,
  centered = false,
}: {
  kicker: string;
  title: string;
  subtitle: string;
  imageUrl: string;
  details?: { label: string; value: string }[];
  centered?: boolean;
}) {
  return (
    <section className="relative overflow-hidden bg-[#520D16] text-[#FBF8F3]">
      <div className="absolute inset-0">
        <SafeImage
          src={imageUrl}
          alt={title}
          loading="eager"
          className="w-full h-full object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#520D16] via-[#7A1622]/70 to-[#520D16]/60" />
      </div>
      <div
        className={`relative max-w-6xl mx-auto px-6 py-20 md:py-24 ${centered ? 'flex flex-col items-center text-center' : ''}`}
      >
        <p className={`w-full text-base md:text-lg tracking-[0.2em] uppercase text-[#E5C773] font-semibold mb-4 ${centered ? 'text-center' : ''}`}>
          {kicker}
        </p>
        <h1
          className={`font-serif text-4xl md:text-5xl font-semibold leading-tight max-w-3xl text-[#FBF8F3] whitespace-pre-line ${centered ? 'w-full mx-auto text-center' : ''}`}
        >
          {title}
        </h1>
        <p
          className={`mt-5 text-base md:text-lg text-[#F3ECE1]/90 leading-relaxed max-w-2xl ${centered ? 'w-full mx-auto text-center' : ''}`}
        >
          {subtitle}
        </p>
        {details && details.length > 0 && (
          <div className={`mt-8 flex flex-wrap gap-3 ${centered ? 'justify-center' : ''}`}>
            {details.map((item) => (
              <div key={item.label} className="min-w-[190px] rounded-xl border border-[#E5C773]/35 bg-[#2B080D]/35 px-4 py-3 backdrop-blur-sm">
                <p className="text-[10px] uppercase tracking-[0.16em] text-[#E5C773]">{item.label}</p>
                <p className="mt-1 text-sm md:text-base font-semibold text-[#FFF8EC]">{item.value}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
