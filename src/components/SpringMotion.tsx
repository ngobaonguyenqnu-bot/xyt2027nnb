import React from 'react';
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';
import L from 'leaflet';

const LOGO_SRC = '/assets/aistudio/LOGO__2__c02c105b.png';

/** Editorial Loading Screen — brief, once per session, reduced-motion aware */
export function LoadingCurtain() {
  const prefersReduced = useReducedMotion();
  const [visible, setVisible] = React.useState(() => {
    if (typeof window === 'undefined') return false;
    try {
      return !window.sessionStorage.getItem('xyt2027_intro_seen');
    } catch {
      return false;
    }
  });
  const [progress, setProgress] = React.useState(0);

  React.useEffect(() => {
    if (!visible) return;
    if (prefersReduced) {
      try {
        window.sessionStorage.setItem('xyt2027_intro_seen', '1');
      } catch {
        // ignore storage errors
      }
      setVisible(false);
      return;
    }

    const start = performance.now();
    const duration = 680;
    let raf = 0;

    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      setProgress(Math.round(p * 100));
      if (p < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        window.setTimeout(() => {
          try {
            window.sessionStorage.setItem('xyt2027_intro_seen', '1');
          } catch {
            // ignore storage errors
          }
          setVisible(false);
        }, 120);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [visible, prefersReduced]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="loading-curtain"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] } }}
          className="fixed inset-0 z-[70] flex flex-col items-center justify-center bg-[#FFF8EC] px-6 text-center"
          aria-live="polite"
          aria-label="Đang tải trang Xuân Yêu Thương 2027"
        >
          <motion.img
            src={LOGO_SRC}
            alt="Logo CLB Tình nguyện Những Người Bạn"
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="w-20 h-20 rounded-full object-contain mb-5 shadow-md"
          />
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.08 }}
            className="font-serif text-2xl md:text-3xl font-semibold text-[#8F1725] tracking-tight"
          >
            Xuân Yêu Thương 2027
          </motion.p>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.35, delay: 0.16 }}
            className="mt-1.5 text-xs tracking-[0.22em] uppercase text-[#695A52]"
          >
            Chở Xuân về Làng Châu
          </motion.p>

          <div className="mt-7 w-44 h-[3px] rounded-sm bg-[#E6D7BC] overflow-hidden">
            <motion.div
              className="h-full bg-[#8F1725] origin-left"
              style={{ transform: `scaleX(${Math.max(0.05, progress / 100)})` }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

const MAI_PETALS = [
  { left: '6%', size: 12, delay: '0s', duration: '15s', rotate: 18 },
  { left: '19%', size: 9, delay: '3.5s', duration: '18s', rotate: -22 },
  { left: '34%', size: 11, delay: '7s', duration: '16s', rotate: 35 },
  { left: '52%', size: 10, delay: '1.8s', duration: '19s', rotate: -14 },
  { left: '68%', size: 13, delay: '5.2s', duration: '17s', rotate: 28 },
  { left: '84%', size: 9, delay: '2.4s', duration: '20s', rotate: -32 },
  { left: '93%', size: 11, delay: '8.5s', duration: '16.5s', rotate: 12 },
];

const GOLD_SPECKS = [
  { left: '14%', top: '28%', size: 5, delay: '0s', duration: '5.5s' },
  { left: '31%', top: '62%', size: 4, delay: '1.2s', duration: '6.2s' },
  { left: '49%', top: '22%', size: 6, delay: '2.5s', duration: '7s' },
  { left: '74%', top: '38%', size: 4, delay: '0.8s', duration: '5.8s' },
  { left: '87%', top: '66%', size: 5, delay: '3.1s', duration: '6.6s' },
];

/** Subtle Vietnamese Tet golden apricot blossom petals + warm gold light specks */
export function SpringAtmosphere({ className = '' }: { className?: string }) {
  const prefersReduced = useReducedMotion();
  if (prefersReduced) return null;

  return (
    <div
      className={`absolute inset-0 pointer-events-none overflow-hidden select-none ${className}`}
      aria-hidden="true"
    >
      {MAI_PETALS.map((petal, idx) => (
        <svg
          key={`petal-${idx}`}
          viewBox="0 0 20 20"
          className="petal-drift absolute -top-6 text-[#D9A441]"
          style={{
            left: petal.left,
            width: `${petal.size}px`,
            height: `${petal.size}px`,
            animationDelay: petal.delay,
            animationDuration: petal.duration,
            opacity: 0,
          }}
          fill="currentColor"
        >
          <path d="M10 2C12 5 14 7 14 10C14 12.2 12.2 14 10 14C7.8 14 6 12.2 6 10C6 7 8 5 10 2Z" />
        </svg>
      ))}

      {GOLD_SPECKS.map((speck, idx) => (
        <span
          key={`speck-${idx}`}
          className="gold-spark absolute rounded-full bg-[#EED08E]"
          style={{
            left: speck.left,
            top: speck.top,
            width: `${speck.size}px`,
            height: `${speck.size}px`,
            animationDelay: speck.delay,
            animationDuration: speck.duration,
            boxShadow: '0 0 10px rgba(217, 164, 65, 0.55)',
          }}
        />
      ))}
    </div>
  );
}

/** Scroll-triggered editorial reveal using compositor-only transform/opacity */
export function ScrollReveal({
  children,
  delay = 0,
  y = 22,
  className = '',
}: {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.65, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/** Subtle scroll-linked parallax backdrop wrapper */
export function ParallaxBackdrop({
  children,
  offset = 48,
  className = '',
}: {
  children: React.ReactNode;
  offset?: number;
  className?: string;
}) {
  const prefersReduced = useReducedMotion();
  const ref = React.useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [-offset, offset]);

  return (
    <div ref={ref} className={`absolute inset-0 overflow-hidden ${className}`}>
      {prefersReduced ? (
        <div className="w-full h-full">{children}</div>
      ) : (
        <motion.div style={{ y }} className="w-full h-[118%] -top-[9%] relative will-change-transform">
          {children}
        </motion.div>
      )}
    </div>
  );
}

/** Animated counter for verified campaign numbers */
export function AnimatedCounter({
  value,
  suffix = '',
  padDigits = 0,
  suffixAfterComplete = '',
  suffixClassName = '',
}: {
  value: number;
  suffix?: string;
  padDigits?: number;
  suffixAfterComplete?: string;
  suffixClassName?: string;
}) {
  const ref = React.useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.35 });
  const prefersReduced = useReducedMotion();
  const [display, setDisplay] = React.useState(() => (prefersReduced ? value : 0));
  const [completed, setCompleted] = React.useState(() => Boolean(prefersReduced));
  const hasAnimatedRef = React.useRef(false);

  React.useEffect(() => {
    if (!inView || hasAnimatedRef.current) return;
    hasAnimatedRef.current = true;

    if (prefersReduced) {
      setDisplay(value);
      setCompleted(true);
      return;
    }

    const start = performance.now();
    const duration = value <= 5 ? 600 : 1050;
    let raf = 0;

    const frame = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(eased * value));
      if (progress < 1) {
        raf = requestAnimationFrame(frame);
      } else {
        setDisplay(value);
        setCompleted(true);
      }
    };

    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [inView, value, prefersReduced]);

  const formatted =
    padDigits > 0
      ? String(display).padStart(padDigits, '0')
      : new Intl.NumberFormat('vi-VN').format(display);

  return (
    <span ref={ref} className="inline-flex items-baseline tabular-nums">
      <span>{formatted}</span>
      {suffix && <span className={suffixClassName}>{suffix}</span>}
      {suffixAfterComplete && (
        <span
          className={`transition-all duration-500 ${
            completed ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-1'
          } ${suffixClassName}`}
        >
          {suffixAfterComplete}
        </span>
      )}
    </span>
  );
}

/** Subtle Vietnamese Tet corner motif ornament (minimal hairline geometric) */
export function TetCornerFrame({
  tone = 'gold',
  className = '',
}: {
  tone?: 'gold' | 'crimson';
  className?: string;
}) {
  const stroke = tone === 'gold' ? '#D9A441' : '#8F1725';
  return (
    <div className={`pointer-events-none select-none ${className}`} aria-hidden="true">
      <svg
        width="44"
        height="44"
        viewBox="0 0 44 44"
        fill="none"
        className="absolute top-5 left-5 opacity-45"
      >
        <path d="M1 32V1H32" stroke={stroke} strokeWidth="1" />
        <path d="M7 22V7H22" stroke={stroke} strokeWidth="0.75" strokeOpacity="0.65" />
      </svg>
      <svg
        width="44"
        height="44"
        viewBox="0 0 44 44"
        fill="none"
        className="absolute top-5 right-5 opacity-45 rotate-90"
      >
        <path d="M1 32V1H32" stroke={stroke} strokeWidth="1" />
        <path d="M7 22V7H22" stroke={stroke} strokeWidth="0.75" strokeOpacity="0.65" />
      </svg>
      <svg
        width="44"
        height="44"
        viewBox="0 0 44 44"
        fill="none"
        className="absolute bottom-5 left-5 opacity-45 -rotate-90"
      >
        <path d="M1 32V1H32" stroke={stroke} strokeWidth="1" />
        <path d="M7 22V7H22" stroke={stroke} strokeWidth="0.75" strokeOpacity="0.65" />
      </svg>
      <svg
        width="44"
        height="44"
        viewBox="0 0 44 44"
        fill="none"
        className="absolute bottom-5 right-5 opacity-45 rotate-180"
      >
        <path d="M1 32V1H32" stroke={stroke} strokeWidth="1" />
        <path d="M7 22V7H22" stroke={stroke} strokeWidth="0.75" strokeOpacity="0.65" />
      </svg>
    </div>
  );
}

/** Compact embedded Leaflet map focused on Làng Châu, xã Chư Krey, Gia Lai */
export function MiniLangChauMap() {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const mapRef = React.useRef<L.Map | null>(null);

  React.useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    const coords: [number, number] = [13.8495, 108.5872];
    const map = L.map(containerRef.current, {
      center: coords,
      zoom: 11,
      scrollWheelZoom: false,
      attributionControl: false,
      zoomControl: false,
    });

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 16,
      className: 'journey-map-tiles',
    }).addTo(map);

    const markerIcon = L.divIcon({
      className: 'custom-lang-chau-pin',
      html: `<div class="journey-pin-wrap"><span class="journey-pin-ring" style="width:20px;height:20px;background:rgba(143,23,37,0.34);"></span><span class="journey-pin-ring journey-pin-ring--delayed" style="width:20px;height:20px;background:rgba(217,164,65,0.42);"></span><div class="journey-pin-core" style="width:16px;height:16px;background:#8F1725;border:2.5px solid #FFF8EC;box-shadow:0 2px 10px rgba(143,23,37,0.45);"></div></div>`,
      iconSize: [36, 36],
      iconAnchor: [18, 18],
    });

    L.marker(coords, { icon: markerIcon })
      .addTo(map)
      .bindPopup(
        '<div style="font-size:12px;line-height:1.45;"><strong>Làng Châu</strong><br/>Xã Chư Krey, huyện Kông Chro, Gia Lai</div>',
      );

    mapRef.current = map;
    return () => {
      map.remove();
      mapRef.current = null;
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="w-full h-[220px] md:h-[240px] rounded-[14px] border border-[#E6D7BC] overflow-hidden bg-[#EFE5D3] shadow-[0_3px_14px_rgba(36,23,20,0.05)]"
      aria-label="Bản đồ vị trí Làng Châu, xã Chư Krey, Gia Lai"
    />
  );
}
