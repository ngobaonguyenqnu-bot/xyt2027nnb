import React from 'react';
import L from 'leaflet';
import { Calendar, Clock, MapPin, Navigation, Play, RotateCcw } from 'lucide-react';
import { JOURNEY_STOPS, MEDIA_ASSETS } from '../data/seedData';
import type { JourneyStop } from '../types/campaign';
import { computeRouteDistanceKm } from '../utils/campaignLogic';
import { PageHeroBanner, SafeImage } from '../components/CampaignVisuals';

/** Realistic QL19 road corridor points from Trường ĐH Quy Nhơn to Làng Châu, xã Chư Krey */
const ROUTE_CORRIDOR: [number, number][] = [
  [13.7588, 109.2189], // 01 – Trường ĐH Quy Nhơn
  [13.7765, 109.188], // 02 – Khởi hành rời Quy Nhơn
  [13.809, 109.146], // Diêu Trì – Tuy Phước
  [13.876, 109.104], // An Nhơn
  [13.902, 109.005], // QL19 hướng Tây Sơn
  [13.916, 108.92], // Phú Phong
  [13.949, 108.795], // Tây Giang
  [13.956, 108.708], // Đèo An Khê
  [13.954, 108.665], // Phường An Khê (đơn vị hành chính mới)
  [13.912, 108.642], // Xã Kông Chro (đơn vị hành chính mới)
  [13.882, 108.625], // Xã Chư Krey
  [13.8508, 108.5886], // 03 – Làng Châu
];

/** Visual map positions for the 3 stops so pin 01 and pin 02 stay cleanly separated */
const STOP_PIN_COORDS: Record<string, [number, number]> = {
  'stop-1': [13.7588, 109.2189],
  'stop-2': [13.7765, 109.188],
  'stop-3': [13.8508, 108.5886],
};

function buildArcLengthTable(points: [number, number][]) {
  const cumulative: number[] = [0];
  let total = 0;
  for (let i = 1; i < points.length; i += 1) {
    const dLat = points[i][0] - points[i - 1][0];
    const dLng = points[i][1] - points[i - 1][1];
    total += Math.hypot(dLat, dLng);
    cumulative.push(total);
  }
  return { cumulative, total };
}

const ROUTE_ARC = buildArcLengthTable(ROUTE_CORRIDOR);

function sampleRoute(progress: number): {
  latlng: [number, number];
  angleDeg: number;
  passedCoords: [number, number][];
} {
  const t = Math.max(0, Math.min(1, progress));
  const targetDist = t * ROUTE_ARC.total;
  const passedCoords: [number, number][] = [ROUTE_CORRIDOR[0]];

  for (let i = 1; i < ROUTE_CORRIDOR.length; i += 1) {
    const prevD = ROUTE_ARC.cumulative[i - 1];
    const currD = ROUTE_ARC.cumulative[i];
    if (targetDist <= currD || i === ROUTE_CORRIDOR.length - 1) {
      const span = Math.max(currD - prevD, 1e-9);
      const localT = Math.max(0, Math.min(1, (targetDist - prevD) / span));
      const p0 = ROUTE_CORRIDOR[i - 1];
      const p1 = ROUTE_CORRIDOR[i];
      const lat = p0[0] + (p1[0] - p0[0]) * localT;
      const lng = p0[1] + (p1[1] - p0[1]) * localT;
      // Convert lat/lng vector to clockwise CSS rotation degrees (0 = pointing east/right)
      const angleDeg = (Math.atan2(-(p1[0] - p0[0]), p1[1] - p0[1]) * 180) / Math.PI;
      passedCoords.push([lat, lng]);
      return { latlng: [lat, lng], angleDeg, passedCoords };
    }
    passedCoords.push(ROUTE_CORRIDOR[i]);
  }

  return {
    latlng: ROUTE_CORRIDOR[ROUTE_CORRIDOR.length - 1],
    angleDeg: 180,
    passedCoords: [...ROUTE_CORRIDOR],
  };
}

function createStopIcon(stop: JourneyStop, isActive: boolean): L.DivIcon {
  const isMain = stop.type === 'destination';
  const isDeparture = stop.type === 'departure';
  const size = isMain ? 18 : 13;
  const bg = isMain ? '#8F1725' : isDeparture ? '#244F38' : '#D9A441';
  const border = isMain ? '#D9A441' : '#FFF8EC';
  const ringBg = isMain
    ? 'rgba(143, 23, 37, 0.36)'
    : isDeparture
      ? 'rgba(36, 79, 56, 0.34)'
      : 'rgba(217, 164, 65, 0.38)';
  const secondRing = isMain
    ? `<span class="journey-pin-ring journey-pin-ring--delayed" style="width:${size + 10}px;height:${size + 10}px;background:rgba(217,164,65,0.42);"></span>`
    : '';

  return L.divIcon({
    className: 'custom-journey-pin',
    html: `<div class="journey-pin-wrap ${isActive ? 'journey-pin-wrap--active' : ''}">
      <span class="journey-pin-ring" style="width:${size + 10}px;height:${size + 10}px;background:${ringBg};"></span>
      ${secondRing}
      <div class="journey-pin-core" style="width:${size}px;height:${size}px;background:${bg};border:2.5px solid ${border};box-shadow:0 3px 10px rgba(36,23,20,0.28);"></div>
    </div>`,
    iconSize: [36, 36],
    iconAnchor: [18, 18],
  });
}

function createShuttleIcon(angleDeg: number): L.DivIcon {
  return L.divIcon({
    className: 'custom-journey-shuttle',
    html: `<div class="journey-shuttle-wrap">
      <span class="journey-shuttle-halo"></span>
      <div class="journey-shuttle-badge" style="transform: rotate(${angleDeg.toFixed(1)}deg);">
        <svg width="11" height="11" viewBox="0 0 12 12" fill="none" aria-hidden="true">
          <path d="M2 6H9.5M9.5 6L6.2 2.7M9.5 6L6.2 9.3" stroke="#FFF8EC" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </div>
    </div>`,
    iconSize: [28, 28],
    iconAnchor: [14, 14],
  });
}

export function MapJourneyPage() {
  const [selectedStop, setSelectedStop] = React.useState<JourneyStop>(JOURNEY_STOPS[2]);
  const [isReplaying, setIsReplaying] = React.useState(false);

  const mapContainerRef = React.useRef<HTMLDivElement | null>(null);
  const mapRef = React.useRef<L.Map | null>(null);
  const markersRef = React.useRef<Record<string, L.Marker>>({});
  const shuttleRef = React.useRef<L.Marker | null>(null);
  const progressLineRef = React.useRef<L.Polyline | null>(null);
  const rafRef = React.useRef<number | null>(null);
  const replayModeRef = React.useRef(false);
  const startTimeRef = React.useRef<number>(0);

  const totalDistanceKm = React.useMemo(() => computeRouteDistanceKm(ROUTE_CORRIDOR.map(([lat, lng]) => ({ lat, lng }))), []);

  const stopRaf = React.useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  }, []);

  React.useEffect(() => {
    if (!mapContainerRef.current || mapRef.current) return;

    const map = L.map(mapContainerRef.current, {
      center: [13.868, 108.88],
      zoom: 10,
      scrollWheelZoom: false,
    });

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors',
      maxZoom: 18,
      className: 'journey-map-tiles',
    }).addTo(map);

    // Layer 1: soft warm gold glow halo under the corridor
    L.polyline(ROUTE_CORRIDOR, {
      color: '#D9A441',
      weight: 9,
      opacity: 0.22,
      lineCap: 'round',
      lineJoin: 'round',
    }).addTo(map);

    // Layer 2: translucent crimson solid base
    L.polyline(ROUTE_CORRIDOR, {
      color: '#8F1725',
      weight: 3.5,
      opacity: 0.3,
      lineCap: 'round',
      lineJoin: 'round',
    }).addTo(map);

    // Layer 3: animated flowing crimson dashed route
    L.polyline(ROUTE_CORRIDOR, {
      color: '#8F1725',
      weight: 3.5,
      dashArray: '10 10',
      opacity: 0.92,
      className: 'journey-route-flow',
    }).addTo(map);

    // Layer 4: animated flowing gold shimmer dashes
    L.polyline(ROUTE_CORRIDOR, {
      color: '#EED08E',
      weight: 2,
      dashArray: '6 18',
      opacity: 0.95,
      className: 'journey-route-flow-gold',
    }).addTo(map);

    // Layer 5: live progress glow line synced with the moving beacon
    const progressLine = L.polyline([ROUTE_CORRIDOR[0]], {
      color: '#C62828',
      weight: 4.5,
      opacity: 0.85,
      lineCap: 'round',
      lineJoin: 'round',
    }).addTo(map);
    progressLineRef.current = progressLine;

    // Animated stop markers with radar ripple rings
    for (const stop of JOURNEY_STOPS) {
      const coords = STOP_PIN_COORDS[stop.id] ?? [stop.lat, stop.lng];
      const marker = L.marker(coords, {
        icon: createStopIcon(stop, stop.id === selectedStop.id),
        zIndexOffset: stop.type === 'destination' ? 300 : stop.type === 'departure' ? 200 : 100,
      }).addTo(map);

      marker.bindTooltip(`${stop.stepNumber} · ${stop.timeLabel} – ${stop.title}`, {
        direction: 'top',
        offset: [0, -14],
        className: 'journey-tooltip',
      });

      marker.on('click', () => {
        setSelectedStop(stop);
      });

      markersRef.current[stop.id] = marker;
    }

    // Moving convoy beacon gliding smoothly along the highway
    const initialSample = sampleRoute(0);
    const shuttle = L.marker(initialSample.latlng, {
      icon: createShuttleIcon(initialSample.angleDeg),
      zIndexOffset: 500,
      interactive: false,
    }).addTo(map);
    shuttleRef.current = shuttle;

    const bounds = L.latLngBounds(ROUTE_CORRIDOR);
    map.fitBounds(bounds, { padding: [52, 52] });
    mapRef.current = map;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!prefersReduced) {
      const ambientDurationMs = 8800;
      const pauseMs = 1300;
      const cycleMs = ambientDurationMs + pauseMs;
      startTimeRef.current = performance.now();

      const tick = (now: number) => {
        const elapsed = now - startTimeRef.current;

        if (replayModeRef.current) {
          const replayDuration = 6000;
          const raw = Math.min(1, elapsed / replayDuration);
          // Smooth sine ease-in-out
          const eased = 0.5 - Math.cos(raw * Math.PI) / 2;
          const sample = sampleRoute(eased);
          shuttle.setLatLng(sample.latlng);
          shuttle.setIcon(createShuttleIcon(sample.angleDeg));
          progressLine.setLatLngs(sample.passedCoords);

          if (raw >= 1) {
            replayModeRef.current = false;
            setIsReplaying(false);
            const destStop = JOURNEY_STOPS[2];
            setSelectedStop(destStop);
            markersRef.current[destStop.id]?.openTooltip();
            startTimeRef.current = now - ambientDurationMs;
          }
        } else {
          const cyclePos = elapsed % cycleMs;
          const raw = Math.min(1, cyclePos / ambientDurationMs);
          const eased = 0.5 - Math.cos(raw * Math.PI) / 2;
          const sample = sampleRoute(eased);
          shuttle.setLatLng(sample.latlng);
          shuttle.setIcon(createShuttleIcon(sample.angleDeg));
          progressLine.setLatLngs(sample.passedCoords);
        }

        rafRef.current = requestAnimationFrame(tick);
      };

      rafRef.current = requestAnimationFrame(tick);
    } else {
      const endSample = sampleRoute(1);
      shuttle.setLatLng(endSample.latlng);
      shuttle.setIcon(createShuttleIcon(endSample.angleDeg));
      progressLine.setLatLngs(ROUTE_CORRIDOR);
    }

    return () => {
      stopRaf();
      map.remove();
      mapRef.current = null;
      markersRef.current = {};
      shuttleRef.current = null;
      progressLineRef.current = null;
    };
  }, [stopRaf]);

  const hasMountedRef = React.useRef(false);

  React.useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    Object.entries(markersRef.current).forEach(([id, marker]) => {
      const stop = JOURNEY_STOPS.find((s) => s.id === id);
      if (!stop) return;
      marker.setIcon(createStopIcon(stop, id === selectedStop.id));
    });

    if (!hasMountedRef.current) {
      hasMountedRef.current = true;
      return;
    }

    if (replayModeRef.current) return;

    const coords = STOP_PIN_COORDS[selectedStop.id] ?? [selectedStop.lat, selectedStop.lng];
    const targetZoom = selectedStop.type === 'destination' ? 12 : 11;
    map.flyTo(coords, targetZoom, { duration: 0.85 });
  }, [selectedStop]);

  const handleResetView = () => {
    const map = mapRef.current;
    if (!map) return;
    const bounds = L.latLngBounds(ROUTE_CORRIDOR);
    map.fitBounds(bounds, { padding: [52, 52], animate: true, duration: 0.7 });
  };

  const handleReplayJourney = () => {
    const map = mapRef.current;
    if (!map) return;
    Object.values(markersRef.current).forEach((m) => m.closeTooltip());
    const bounds = L.latLngBounds(ROUTE_CORRIDOR);
    map.fitBounds(bounds, { padding: [52, 52], animate: true, duration: 0.55 });
    setSelectedStop(JOURNEY_STOPS[0]);
    replayModeRef.current = true;
    startTimeRef.current = performance.now();
    setIsReplaying(true);
    progressLineRef.current?.setLatLngs([ROUTE_CORRIDOR[0]]);
  };

  return (
    <div>
      <PageHeroBanner
        kicker="Hành trình & bản đồ"
        title="Từ phố biển Quy Nhơn vượt đèo về Làng Châu, xã Chư Krey"
        subtitle="Theo dõi lộ trình di chuyển, các điểm dừng chân và địa điểm tổ chức hoạt động của đoàn tình nguyện Xuân Yêu Thương 2027."
        imageUrl={MEDIA_ASSETS.heroSpring}
      />

      {/* Updated 2025 administrative map of Gia Lai */}
      <section className="max-w-7xl mx-auto px-6 pt-12">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-6">
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#9B762D] mb-2">
              Địa giới hành chính sau sắp xếp năm 2025
            </p>
            <h2 className="font-serif text-2xl md:text-3xl font-semibold text-[#3B0910]">
              Bản đồ hành chính tỉnh Gia Lai mới
            </h2>
            <p className="mt-2 text-sm text-[#6A5D56]">
              135 đơn vị hành chính cấp xã · 110 xã · 25 phường
            </p>
          </div>
          <a
            href="https://baogialai.com.vn/ban-do.html"
            target="_blank"
            rel="noreferrer"
            className="text-sm font-semibold text-[#8F1725] underline underline-offset-4 hover:text-[#C62828]"
          >
            Tra cứu bản đồ 135 xã, phường
          </a>
        </div>
        <figure className="overflow-hidden rounded-[18px] border border-[#E6D7BC] bg-white shadow-[0_8px_28px_rgba(36,23,20,0.07)]">
          <a
            href="https://cdn2.tuoitre.vn/471584752817336320/2025/6/23/ban-dogia-lai-17506810476841973904814.png"
            target="_blank"
            rel="noreferrer"
            aria-label="Mở bản đồ hành chính tỉnh Gia Lai mới ở kích thước đầy đủ"
          >
            <img
              src="https://cdn2.tuoitre.vn/471584752817336320/2025/6/23/ban-dogia-lai-17506810476841973904814.png"
              alt="Bản đồ hành chính tỉnh Gia Lai sau sắp xếp năm 2025, gồm 135 đơn vị hành chính cấp xã"
              loading="lazy"
              className="block w-full h-auto object-contain"
            />
          </a>
          <figcaption className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 px-4 py-3 border-t border-[#F0E7D9] text-xs text-[#786A60]">
            <span>Bản đồ hành chính Gia Lai sau sắp xếp năm 2025 · Nguồn hình: Báo Tuổi Trẻ</span>
            <span>Nghị quyết 1664/NQ-UBTVQH15</span>
          </figcaption>
        </figure>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-16">
        {/* Compact Route Summary Ribbon */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E2D5C3] pb-5 mb-10 text-sm">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[#453933]">
            <span>
              Xuất phát: <strong>Trường ĐH Quy Nhơn</strong>
            </span>
            <span className="text-[#C99A2E]" aria-hidden="true">→</span>
            <span>
              Điểm đến: <strong>Làng Châu, xã Chư Krey, Gia Lai</strong>
            </span>
            <span className="text-[#CBBBA5]" aria-hidden="true">·</span>
            <span className="tabular-nums">
              Cự ly ước tính: <strong>~{Math.round(totalDistanceKm * 1.18)} km đường bộ</strong>
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleReplayJourney}
              className="btn-press inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[10px] bg-[#8F1725] hover:bg-[#C62828] text-[#FFF8EC] text-xs font-semibold shadow-[0_4px_12px_rgba(143,23,37,0.16)]"
            >
              {isReplaying ? (
                <RotateCcw className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <Play className="w-3.5 h-3.5" />
              )}
              {isReplaying ? 'Đang mô phỏng...' : 'Mô phỏng hành trình'}
            </button>
            <button
              type="button"
              onClick={handleResetView}
              className="btn-press inline-flex items-center gap-1.5 px-3 py-2 rounded-[10px] border border-[#E6D7BC] bg-[#FFFFFF] hover:border-[#D9A441] text-xs font-semibold text-[#7A1622]"
            >
              <Navigation className="w-3.5 h-3.5" />
              Xem toàn tuyến
            </button>
          </div>
        </div>

        {/* Interactive Map + Active Stop Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-8 flex flex-col">
            <div
              ref={mapContainerRef}
              data-testid="journey-leaflet-map"
              className="w-full h-[460px] lg:h-[540px] rounded-[16px] border border-[#E6D7BC] bg-[#EFE5D3] overflow-hidden shadow-[0_6px_22px_rgba(36,23,20,0.06)]"
              aria-label="Bản đồ tương tác hành trình Xuân Yêu Thương 2027 đến Làng Châu, xã Chư Krey, Gia Lai"
            />
            <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#6A5D56]">
              <span>Điểm xanh lá: Tập trung (05:00)</span>
              <span aria-hidden="true">·</span>
              <span>Điểm vàng: Khởi hành (07:00)</span>
              <span aria-hidden="true">·</span>
              <span>Điểm đỏ đô: Làng Châu (11:00 dự kiến)</span>
            </div>
          </div>

          <aside className="group lg:col-span-4 rounded-[16px] border border-[#E6D7BC] bg-[#FFFFFF] shadow-[0_6px_22px_rgba(36,23,20,0.05)] flex flex-col overflow-hidden p-3">
            <div className="aspect-[16/10] bg-[#EBE4D7] rounded-[12px] overflow-hidden shrink-0">
              <SafeImage
                src={selectedStop.imageUrl}
                alt={selectedStop.title}
                className="w-full h-full object-cover rounded-[12px] transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="p-4 flex flex-col justify-between flex-1 space-y-5">
              <div className="space-y-3">
                <p className="text-xs tracking-[0.18em] uppercase text-[#7A1622] font-semibold">
                  Chặng {selectedStop.stepNumber} / 0{JOURNEY_STOPS.length}
                </p>
                <h2 className="font-serif text-2xl font-semibold text-[#231A17] leading-snug">
                  {selectedStop.title}
                </h2>
                <div className="space-y-1.5 text-xs text-[#5A4E47]">
                  <p className="flex items-center gap-2">
                    <MapPin className="w-3.5 h-3.5 text-[#7A1622] shrink-0" />
                    {selectedStop.placeName}
                  </p>
                  <p className="flex items-center gap-2">
                    <Calendar className="w-3.5 h-3.5 text-[#244F38] shrink-0" />
                    {selectedStop.dayLabel}
                  </p>
                  <p className="flex items-center gap-2">
                    <Clock className="w-3.5 h-3.5 text-[#C99A2E] shrink-0" />
                    {selectedStop.timeLabel.includes('dự kiến')
                      ? selectedStop.timeLabel
                      : `Dự kiến lúc ${selectedStop.timeLabel}`}
                  </p>
                </div>
                <p className="text-sm leading-relaxed text-[#3F342F] pt-2">
                  {selectedStop.summary}
                </p>
              </div>
              <div className="pt-4 border-t border-[#D7C9B6]">
                <p className="text-xs font-medium text-[#6A5D56] mb-1">
                  Hoạt động tại điểm dừng
                </p>
                <p className="text-xs text-[#231A17] leading-relaxed">
                  {selectedStop.activitiesNote}
                </p>
              </div>
            </div>
          </aside>
        </div>

        {/* Journey Timeline Selector */}
        <div className="mt-16 pt-12 border-t border-[#E2D5C3]">
          <p className="text-xs tracking-[0.18em] uppercase text-[#7A1622] font-medium mb-6">
            Các mốc thời gian trong hành trình
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {JOURNEY_STOPS.map((stop) => {
              const active = stop.id === selectedStop.id;
              return (
                <button
                  key={stop.id}
                  type="button"
                  onClick={() => setSelectedStop(stop)}
                  className={`btn-press flex flex-col justify-start text-left p-5 rounded-[14px] border hover:-translate-y-0.5 ${
                    active
                      ? 'bg-[#8F1725] text-[#FFF8EC] border-[#8F1725] shadow-[0_8px_22px_rgba(143,23,37,0.2)]'
                      : 'bg-[#FFFFFF] text-[#241714] border-[#E6D7BC] hover:border-[#D9A441] shadow-[0_3px_12px_rgba(36,23,20,0.04)]'
                  }`}
                >
                  <p className={`text-xs font-medium mb-2 ${active ? 'text-[#E5C773]' : 'text-[#7A1622]'}`}>
                    {stop.stepNumber} · {stop.dayLabel} · {stop.timeLabel}
                  </p>
                  <h3 className="font-serif text-lg font-semibold leading-snug mb-1.5">
                    {stop.title}
                  </h3>
                  <p className={`text-xs mb-2.5 ${active ? 'text-[#F3ECE1]/85' : 'text-[#6A5D56]'}`}>
                    {stop.placeName}
                  </p>
                  <p className={`text-xs leading-relaxed ${active ? 'text-[#FFF8EC]/90' : 'text-[#4F433D]'}`}>
                    {stop.summary}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
