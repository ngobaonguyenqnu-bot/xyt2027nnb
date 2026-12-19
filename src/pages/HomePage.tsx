import React from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Play,
  X,
} from 'lucide-react';
import { useCampaign } from '../context/CampaignContext';
import type { PageRoute, SponsorTier } from '../types/campaign';
import { MEDIA_ASSETS, VOLUNTEER_PROFILES } from '../data/seedData';
import { BrocadeDivider, SafeImage } from '../components/CampaignVisuals';
import {
  AnimatedCounter,
  MiniLangChauMap,
  ParallaxBackdrop,
  ScrollReveal,
  SpringAtmosphere,
  TetCornerFrame,
} from '../components/SpringMotion';

interface HomePageProps {
  onNavigate: (page: PageRoute) => void;
}

const SPONSOR_TIERS: Array<{ id: SponsorTier; label: string; description: string }> = [
  { id: 'kim_cuong', label: 'Nhà tài trợ', description: 'Đồng hành hiện kim & nhu yếu phẩm chính' },
  { id: 'vang', label: 'Đơn vị hỗ trợ', description: 'Hỗ trợ vận chuyển, hậu cần và quà Tết' },
  { id: 'bao_tro', label: 'Đối tác truyền thông', description: 'Lan tỏa câu chuyện và giá trị chiến dịch' },
  { id: 'dong', label: 'Cá nhân đồng hành', description: 'Những tấm lòng gửi gắm yêu thương' },
];

const ACTIVITY_PILLARS = [
  {
    index: '01',
    title: 'Gửi trao những phần quà Tết',
    caption: 'Nhu yếu phẩm thiết yếu, mền ấm và hương vị đoàn viên đến từng mái nhà Làng Châu.',
    fallbackImage: MEDIA_ASSETS.giftConvoy,
  },
  {
    index: '02',
    title: 'Mang niềm vui đến trẻ em',
    caption: 'Tủ sách nhỏ, đồ dùng học tập và những chiếc đèn lồng đỏ thắp sáng ước mơ tuổi thơ.',
    fallbackImage: MEDIA_ASSETS.childrenSmiles,
  },
  {
    index: '03',
    title: 'Kết nối và sẻ chia cùng người dân',
    caption: 'Lắng nghe câu chuyện buôn làng và cùng bà con gói trọn nồi bánh chưng xanh bên bếp lửa.',
    fallbackImage: MEDIA_ASSETS.banhChung,
  },
  {
    index: '04',
    title: 'Giao lưu văn nghệ và sinh hoạt cộng đồng',
    caption: 'Đêm hội lửa thiêng hòa nhịp cồng chiêng Tây Nguyên cùng tiếng hát tuổi trẻ rộn ràng.',
    fallbackImage: MEDIA_ASSETS.culturalBonfire,
  },
  {
    index: '05',
    title: 'Chung tay xây dựng một mùa xuân ấm áp',
    caption: 'Chỉnh trang tuyến đường xuân và gieo lại những nụ cười ấm áp nơi đại ngàn Chư Krey.',
    fallbackImage: MEDIA_ASSETS.chuKreyLandscape,
  },
];



export function HomePage({ onNavigate }: HomePageProps) {
  const {
    settings,
    activities,
    sponsors,
    gallery,
    reflections,
    news,
    dataSyncedFromCloud,
  } = useCampaign();
  const prefersReduced = useReducedMotion();

  const [storyIdx, setStoryIdx] = React.useState(0);
  const [lightboxIdx, setLightboxIdx] = React.useState<number | null>(null);

  const navigateTo = (page: PageRoute) => {
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Resolve Hero photograph — prefer scenic Gia Lai photo over baked-in poster cover
  const heroBgUrl =
    settings.heroImageUrl && !settings.heroImageUrl.includes('/assets/aistudio/_nh_b_a_')
      ? settings.heroImageUrl
      : MEDIA_ASSETS.heroSpring;

  // Campaign impact statistics confirmed for Xuân Yêu Thương 2027.
  const impactStats: Array<{
    key: string;
    label: string;
    value: number;
    note: string;
    padDigits?: number;
    suffixAfterComplete?: string;
  }> = [
    {
      key: 'volunteers',
      label: 'TÌNH NGUYỆN VIÊN',
      value: 49,
      note: 'Cùng chung sức, chung lòng viết nên hành trình yêu thương và lan tỏa tinh thần tuổi trẻ tình nguyện.',
    },
    {
      key: 'gifts',
      label: 'PHẦN QUÀ YÊU THƯƠNG',
      value: 135,
      note: 'Những phần quà được chuẩn bị bằng sự quan tâm, sẻ chia và gửi trao đến người dân địa phương.',
    },
    {
      key: 'households',
      label: 'HỘ GIA ĐÌNH',
      value: 50,
      note: 'Những gia đình được chương trình hướng đến, sẻ chia và gửi gắm những tình cảm chân thành.',
    },
    {
      key: 'days',
      label: 'HÀNH TRÌNH YÊU THƯƠNG',
      value: 3,
      padDigits: 2,
      suffixAfterComplete: 'NGÀY',
      note: 'Ba ngày hoạt động với những trải nghiệm, kết nối và khoảnh khắc đáng nhớ tại Làng Châu.',
    },
  ];

  // Match each editorial pillar to its corresponding CMS activity photo (or thematic fallback)
  const ACTIVITY_KEYWORDS = ['qua', 'tre em', 'nguoi dan', 'van nghe', 'sinh hoat'];
  const displayActivities = ACTIVITY_PILLARS.map((pillar, i) => {
    const keyword = ACTIVITY_KEYWORDS[i];
    const matched =
      dataSyncedFromCloud && keyword
        ? activities.find((a) =>
            `${a.category} ${a.title}`
              .toLowerCase()
              .normalize('NFD')
              .replace(/[\u0300-\u036f]/g, '')
              .replace(/đ/g, 'd')
              .includes(keyword),
          )
        : undefined;
    return {
      id: matched?.id || `pillar-${i}`,
      index: pillar.index,
      title: pillar.title,
      caption: pillar.caption,
      imageUrl: matched?.imageUrl || pillar.fallbackImage,
    };
  });

  // Volunteer reflections (approved only, max 3 for the editorial feature)
  const approvedReflections = reflections.filter((r) => r.status === 'approved').slice(0, 3);
  const activeStory = approvedReflections[storyIdx] || approvedReflections[0];

  // Masonry gallery (up to 6 items)
  const journalItems = gallery.slice(0, 6);

  // Latest 3 published news articles
  const latestNews = news.filter((a) => a.published).slice(0, 3);

  // Keyboard handling for Lightbox
  React.useEffect(() => {
    if (lightboxIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowRight') {
        setLightboxIdx((prev) => (prev === null ? null : (prev + 1) % journalItems.length));
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIdx((prev) =>
          prev === null ? null : (prev - 1 + journalItems.length) % journalItems.length,
        );
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIdx, journalItems.length]);

  const activeLightboxItem = lightboxIdx !== null ? journalItems[lightboxIdx] : null;

  return (
    <div className="bg-[#FFF8EC] text-[#241714]">
      {/* =================================================================
          SECTION 01 – HERO EXPERIENCE
          ================================================================= */}
      <section className="relative min-h-[92vh] w-full flex flex-col justify-end overflow-hidden bg-[#3B0910] text-[#FFF8EC]">
        <ParallaxBackdrop offset={52}>
          <SafeImage
            src={heroBgUrl}
            alt="Mùa xuân vùng cao Làng Châu, xã Chư Krey, tỉnh Gia Lai"
            loading="eager"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#3B0910]/92 via-[#520C15]/52 to-[#2A060B]/48" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#3B0910]/82 via-[#520C15]/32 to-transparent" />
          {/* Subtle warm golden glow in upper corner */}
          <div
            className="absolute -top-24 -right-20 w-[420px] h-[420px] rounded-full opacity-25 pointer-events-none"
            style={{
              background:
                'radial-gradient(circle, rgba(217,164,65,0.55) 0%, rgba(217,164,65,0) 70%)',
            }}
            aria-hidden="true"
          />
        </ParallaxBackdrop>

        <SpringAtmosphere />

        <div className="relative z-10 max-w-7xl mx-auto w-full px-6 pt-32 pb-20 md:pb-28">
          <div className="max-w-4xl">
            <motion.h1
              initial={prefersReduced ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
              className="font-extrabold uppercase tracking-[-0.03em] leading-[1.05] text-[#FFF8EC] text-[clamp(2.35rem,5.2vw,4.4rem)]"
            >
              {settings.programName}
            </motion.h1>

            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="mt-4 inline-block font-display italic font-semibold text-[clamp(1.8rem,3.8vw,3.2rem)] leading-none tracking-[0.01em] whitespace-nowrap text-[#F5D995] drop-shadow-[0_4px_22px_rgba(0,0,0,0.5)] [text-shadow:0_2px_0_rgba(82,12,21,0.45),0_0_30px_rgba(238,208,142,0.22)]"
            >
              {settings.themeTitle}
            </motion.p>

            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.42, ease: [0.16, 1, 0.3, 1] }}
              className="mt-5 font-serif italic text-base md:text-xl text-[#FFF8EC]/92 max-w-2xl leading-relaxed"
            >
              “Một hành trình mang theo yêu thương, một mùa xuân được viết nên từ những tấm lòng.”
            </motion.p>

            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.54, ease: [0.16, 1, 0.3, 1] }}
              className="mt-9 flex flex-wrap items-center gap-5"
            >
              <button
                type="button"
                onClick={() => navigateTo('map')}
                className="group btn-primary min-h-[56px] rounded-full px-8 py-4 bg-[#C62828] hover:bg-[#8F1725] text-xs md:text-sm tracking-[0.12em] uppercase whitespace-nowrap shadow-[0_8px_24px_rgba(198,40,40,0.28)] transition-all duration-300 hover:-translate-y-1 hover:scale-[1.035] hover:shadow-[0_14px_32px_rgba(198,40,40,0.4)] active:translate-y-0 active:scale-[0.99]"
              >
                Khám phá hành trình
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </button>

              <button
                type="button"
                onClick={() => {
                  document
                    .getElementById('section-destination')
                    ?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="btn-outline-light min-h-[56px] rounded-full px-8 py-4 text-xs md:text-sm tracking-[0.12em] uppercase whitespace-nowrap transition-all duration-300 hover:-translate-y-1 hover:scale-[1.035] hover:bg-[#FFF8EC]/15 hover:shadow-[0_12px_28px_rgba(0,0,0,0.2)] active:translate-y-0 active:scale-[0.99]"
              >
                Về với Làng Châu
              </button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* =================================================================
          SECTION 02 – SPRING STORY
          ================================================================= */}
      <section
        id="section-story"
        className="relative isolate overflow-hidden bg-[radial-gradient(ellipse_at_18%_42%,#F5EBD9_0%,#FFF8EC_52%,#FFF8EC_100%)] px-5 py-14 sm:px-7 sm:py-16 lg:px-10 lg:py-20"
      >
        <div aria-hidden="true" className="pointer-events-none absolute -left-28 top-1/2 h-72 w-72 -translate-y-1/2 rounded-full bg-[#D9A441]/[0.055] blur-3xl" />
        <div className="relative mx-auto grid max-w-[1440px] grid-cols-1 items-stretch gap-9 md:grid-cols-[1.06fr_0.94fr] md:gap-10 lg:gap-[clamp(3rem,5vw,5.5rem)]">
          <ScrollReveal className="h-full min-w-0">
            <figure className="group relative h-full">
              <div className="relative h-[340px] min-h-full overflow-hidden rounded-[18px] md:h-full md:min-h-[520px] bg-[#EDE1CE] shadow-[0_24px_60px_rgba(49,31,22,0.13)] ring-1 ring-[#7B5C3B]/10">
                <SafeImage
                  src={MEDIA_ASSETS.chuKreyLandscape}
                  alt="Nhà rông và cảnh sắc mùa xuân tại Làng Châu, xã Chư Krey, tỉnh Gia Lai"
                  className="story-image-drift h-full w-full object-cover"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#241714]/35 via-transparent to-[#241714]/[0.03] opacity-70 transition-opacity duration-700 group-hover:opacity-90" />
                <div className="pointer-events-none absolute inset-0 rounded-[18px] ring-1 ring-inset ring-white/25" />

              </div>
            </figure>
          </ScrollReveal>

          <div className="mx-auto flex w-full max-w-[650px] flex-col justify-center md:mx-0 md:py-2">
            <ScrollReveal delay={0.08}>
              <h2 className="max-w-full font-extrabold uppercase leading-[1.08] tracking-[-0.045em]">
                <span className="mb-2 block text-[clamp(1.35rem,2.1vw,1.85rem)] font-bold tracking-[0.015em] text-[#6B5144]">
                  MỘT MÙA XUÂN
                </span>
                <span className="block whitespace-nowrap text-[clamp(1.85rem,3.25vw,3.05rem)] text-[#981E2D]">
                  NGÀN YÊU THƯƠNG
                </span>
              </h2>
            </ScrollReveal>

            <div className="mt-7 space-y-4 text-[14px] leading-[1.9] text-[#62574E] sm:mt-8 sm:text-[15px]">
              <ScrollReveal delay={0.16}>
                <p className="text-justify">
                  Có những mùa xuân được nhớ bằng sắc hoa và ngày đoàn viên. Cũng có mùa xuân được dệt nên từ sự sẻ chia, từ những bàn tay chung sức và những tấm lòng hướng về cộng đồng.
                </p>
              </ScrollReveal>
              <ScrollReveal delay={0.24}>
                <p className="text-justify">
                  Xuân Yêu Thương 2027 mang những món quà cùng tình cảm chân thành đến với Làng Châu, xã Chư Krey, tỉnh Gia Lai – để yêu thương được trao đi và hơi ấm mùa xuân lan tỏa đến mọi người.
                </p>
              </ScrollReveal>
            </div>

            <ScrollReveal delay={0.31}>
              <div className="mt-6 flex items-start gap-3 sm:mt-7">
                <span aria-hidden="true" className="mt-[9px] h-2 w-2 shrink-0 rotate-45 bg-[#D9A441]" />
                <p className="text-[17px] font-bold leading-[1.55] text-[#981E2D] sm:text-[19px]">
                  Mang yêu thương đi, để mùa xuân ở lại.
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.39}>
              <div className="mt-8">
                <button
                  type="button"
                  onClick={() => navigateTo('about')}
                  className="group inline-flex min-h-[48px] items-center gap-5 rounded-[9px] bg-[#981E2D] px-5 py-3 text-[11px] font-extrabold uppercase tracking-[0.1em] text-[#FFF8EC] shadow-[0_9px_24px_rgba(152,30,45,0.16)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#7F1725] hover:shadow-[0_15px_30px_rgba(152,30,45,0.22)] active:translate-y-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D9A441] sm:px-6 sm:text-[12px]"
                >
                  Khám phá câu chuyện
                  <span className="flex h-7 w-7 items-center justify-center rounded-full border border-white/30 transition-all duration-300 group-hover:translate-x-1 group-hover:border-[#E6B85C] group-hover:bg-white/10">
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </button>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* =================================================================
          SECTION 03 – IMPACT NUMBERS
          ================================================================= */}
      <section
        id="section-impact"
        className="relative isolate overflow-hidden bg-[#3B0910] px-6 py-20 text-[#FFF8EC] md:py-24 lg:py-28"
      >
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-30" style={{ background: 'radial-gradient(ellipse at 12% 20%, rgba(198,166,106,0.22), transparent 38%), radial-gradient(ellipse at 90% 85%, rgba(152,30,45,0.5), transparent 42%)' }} />
        <div aria-hidden="true" className="pointer-events-none absolute -right-28 -top-28 h-[520px] w-[520px] rounded-full border border-[#EED08E]/10" />
        <div aria-hidden="true" className="pointer-events-none absolute -right-16 -top-16 h-[390px] w-[390px] rounded-full border border-[#EED08E]/10" />

        <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:gap-20">
          <div className="flex flex-col justify-center">
            <ScrollReveal>
              <span className="mb-6 block h-px w-14 bg-[#D9A441]" />
              <h2 className="max-w-[620px] font-extrabold uppercase text-[#FFF8EC]">
                <span className="block text-[clamp(1.25rem,2.2vw,1.8rem)] leading-tight tracking-[0.18em] text-[#EED08E]">
                  DẤU ẤN
                </span>
                <span className="mt-3 block text-[clamp(2.15rem,4.2vw,3.75rem)] leading-[1.12] tracking-[-0.035em]">
                  CỦA <span className="text-[#E3B85F]">YÊU THƯƠNG</span>
                </span>
              </h2>
              <p className="mt-7 max-w-md text-[14px] leading-[1.95] text-[#F5E8D8]/75 sm:text-[15px]">
                Mỗi con số là một phần của hành trình: những người trẻ cùng lên đường, những món quà được chuẩn bị và những mái nhà được sẻ chia.
              </p>
            </ScrollReveal>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2">
            {impactStats.map((stat, idx) => (
              <ScrollReveal key={stat.key} delay={idx * 0.09} className="h-full">
                <article className={`group relative flex h-full min-h-[210px] flex-col justify-center py-8 sm:px-7 lg:py-9 ${idx % 2 === 0 ? 'sm:border-r sm:border-[#EED08E]/20' : ''} ${idx < 2 ? 'border-b border-[#EED08E]/20' : ''}`}>
                  <span className="mb-5 block h-[2px] w-8 bg-[#D9A441] transition-all duration-500 group-hover:w-16" />
                  <p className="flex items-baseline text-[clamp(3.7rem,6vw,5.4rem)] font-extrabold leading-none tracking-[-0.075em] text-[#FFF8EC]">
                    <AnimatedCounter
                      value={stat.value}
                      padDigits={stat.padDigits}
                      suffixAfterComplete={stat.suffixAfterComplete}
                      suffixClassName="ml-2 text-[15px] font-bold tracking-[0.08em] text-[#E3B85F] sm:text-[17px]"
                    />
                  </p>
                  <h3 className="mt-4 text-[12px] font-extrabold uppercase leading-[1.6] tracking-[0.12em] text-[#E3B85F] sm:text-[13px]">
                    {stat.label}
                  </h3>
                  <p className="mt-3 max-w-[330px] text-[12px] leading-[1.85] text-[#F5E8D8]/65 sm:text-[12.5px]">
                    {stat.note}
                  </p>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* =================================================================
          SECTION 04 – DESTINATION (Làng Châu)
          ================================================================= */}
      <section id="section-destination" className="relative overflow-hidden bg-[#F5EFE4] px-6 py-20 md:py-24 lg:py-28">
        <div className="pointer-events-none absolute -right-24 top-10 h-72 w-72 rounded-full border border-[#D8C7A8]/45" />
        <div className="pointer-events-none absolute -right-12 top-24 h-48 w-48 rounded-full border border-[#D8C7A8]/35" />

        <div className="relative mx-auto max-w-7xl">
          <div className="mb-10 grid grid-cols-1 gap-5 md:mb-14 md:grid-cols-12 md:items-end">
            <ScrollReveal className="md:col-span-8">
              <h2 className="max-w-4xl text-[clamp(1.9rem,4.15vw,3.75rem)] font-bold uppercase leading-[1.2] tracking-[-0.025em] text-[#3B0910]">
                <span className="block">NƠI MÙA XUÂN</span>
                <span className="mt-1 block font-semibold tracking-[-0.02em] text-[#A51F32]">ĐANG CHỜ CHÚNG TA</span>
              </h2>
            </ScrollReveal>
            <ScrollReveal delay={0.1} className="md:col-span-4 md:pb-1">
              <p className="max-w-md text-sm leading-7 text-[#66574C] md:ml-auto">
                Một điểm đến bình dị giữa đại ngàn, nơi những bước chân tình nguyện mang theo hơi ấm và niềm vui ngày Tết.
              </p>
            </ScrollReveal>
          </div>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:gap-7">
            <ScrollReveal className="group relative min-h-[390px] overflow-hidden rounded-[22px] bg-[#241714] shadow-[0_18px_48px_rgba(59,9,16,0.13)] md:min-h-[520px] lg:col-span-7">
              <ParallaxBackdrop offset={22} className="h-full rounded-[22px]">
                <SafeImage
                  src={MEDIA_ASSETS.heroSpring}
                  alt="Khung cảnh đường làng và thiên nhiên tại Làng Châu, xã Chư Krey, Gia Lai"
                  className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.045]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#21080D]/85 via-[#21080D]/10 to-transparent" />
              </ParallaxBackdrop>
              <div className="absolute inset-x-0 bottom-0 flex flex-col gap-4 p-6 md:flex-row md:items-end md:justify-between md:p-9">
                <div>
                  <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.22em] text-[#EED08E]">
                    XUÂN YÊU THƯƠNG 2027
                  </p>
                  <p className="text-3xl font-extrabold uppercase tracking-[-0.035em] text-[#FFF8EC] md:text-4xl">
                    LÀNG CHÂU
                  </p>
                  <p className="mt-2 text-sm text-[#FFF8EC]/85">
                    Xã Chư Krey · Tỉnh Gia Lai
                  </p>
                </div>
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#FFF8EC]/55 text-[#FFF8EC]">
                  <MapPin className="h-5 w-5" />
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.12} className="flex flex-col justify-between gap-6 rounded-[22px] bg-[#3B0910] p-6 text-[#FFF8EC] shadow-[0_18px_48px_rgba(59,9,16,0.12)] md:p-8 lg:col-span-5">
              <div>
                <h3 className="text-2xl font-extrabold uppercase leading-tight tracking-[-0.035em] md:text-[2rem]">
                  Hẹn gặp nhau
                  <span className="block text-[#E3B85F]">ở nơi yêu thương bắt đầu.</span>
                </h3>
                <p className="mt-5 text-sm leading-7 text-[#FFF8EC]/80">
                  Làng Châu không chỉ là điểm đến của chuyến đi. Đó là nơi những tấm lòng gặp nhau, những phần quà được trao gửi và niềm vui ngày Tết được sẻ chia đến từng mái nhà.
                </p>
              </div>

              <div className="rounded-[16px] bg-[#FFF8EC] p-3 text-[#3B0910] md:p-4">
                <div className="mb-3 flex items-center justify-between gap-3 px-1">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#9A713B]">VỊ TRÍ</p>
                    <p className="mt-1 text-sm font-extrabold">Làng Châu, Chư Krey</p>
                  </div>
                  <MapPin className="h-5 w-5 shrink-0 text-[#A51F32]" />
                </div>
                <MiniLangChauMap />
              </div>

              <button
                type="button"
                onClick={() => navigateTo('map')}
                className="group inline-flex w-full items-center justify-between rounded-full border border-[#EED08E]/55 px-5 py-3.5 text-xs font-bold uppercase tracking-[0.12em] text-[#FFF8EC] transition-colors duration-300 hover:bg-[#EED08E] hover:text-[#3B0910]"
              >
                <span>Khám phá Làng Châu</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* =================================================================
          SECTION 05 – OUR ACTIVITIES
          ================================================================= */}
      <section className="relative overflow-hidden bg-[#FFFCF6] px-6 py-20 md:py-24 lg:py-28">
        <div className="pointer-events-none absolute -left-28 top-24 h-72 w-72 rounded-full bg-[#F2E7D5]/55 blur-3xl" />
        <div className="relative mx-auto max-w-7xl">
          <ScrollReveal className="mb-11 md:mb-16">
            <div className="mx-auto flex max-w-5xl flex-col items-center text-center">
              <div className="mb-6 flex items-center gap-3 sm:mb-7">
                <span className="h-px w-8 bg-gradient-to-r from-transparent to-[#C99A52] sm:w-12" />
                <span className="text-[9px] font-bold uppercase tracking-[0.28em] text-[#9A713B] sm:text-[11px] sm:tracking-[0.34em]">
                  NHỮNG ĐIỀU TỬ TẾ ĐƯỢC GỬI TRAO
                </span>
                <span className="h-px w-8 bg-gradient-to-l from-transparent to-[#C99A52] sm:w-12" />
              </div>
              <h2 className="font-sans uppercase leading-[0.96] tracking-[-0.06em]">
                <span className="block text-[clamp(1.05rem,2.1vw,1.75rem)] font-semibold tracking-[0.1em] text-[#8A6B55]">
                  MỖI HOẠT ĐỘNG
                </span>
                <span className="mt-3 flex items-baseline justify-center gap-x-1.5 whitespace-nowrap sm:gap-x-2.5">
                  <span className="text-[clamp(1.2rem,3.35vw,3.2rem)] font-extrabold tracking-[-0.055em] text-[#3B0910]">
                    MỘT NIỀM VUI
                  </span>
                  <span className="font-serif text-[clamp(1.05rem,2.85vw,2.65rem)] font-medium italic tracking-[-0.045em] text-[#A51F32]">
                    ĐƯỢC TRAO
                  </span>
                </span>
              </h2>
              <div className="mt-7 flex items-center gap-2.5" aria-hidden="true">
                <span className="h-px w-7 bg-[#D9B875]" />
                <span className="h-2 w-2 rotate-45 border border-[#C99A52] bg-[#F5E7C9]" />
                <span className="h-px w-7 bg-[#D9B875]" />
              </div>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 gap-x-6 gap-y-9 md:grid-cols-2 lg:grid-cols-6 lg:gap-x-7 lg:gap-y-11">
            {displayActivities.map((item, i) => (
              <ScrollReveal
                key={item.id}
                delay={i * 0.07}
                className={i < 3 ? "lg:col-span-2" : "lg:col-span-3"}
              >
                <button
                  type="button"
                  onClick={() => navigateTo('activities')}
                  className="group block w-full text-left"
                >
                  <div className="relative aspect-[5/3] overflow-hidden rounded-[18px] bg-[#3B0910] shadow-[0_10px_28px_rgba(59,9,16,0.09)]">
                    <SafeImage
                      src={item.imageUrl}
                      alt={item.title}
                      className="h-full w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.055]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#21080D]/55 via-transparent to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-100" />
                    <span className="absolute left-4 top-4 inline-flex h-10 min-w-10 items-center justify-center rounded-full border border-[#FFF8EC]/65 bg-[#3B0910]/35 px-3 text-xs font-semibold tracking-[0.12em] text-[#FFF8EC] backdrop-blur-sm">
                      {item.index}
                    </span>
                    <span className="absolute bottom-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-[#FFF8EC] text-[#8F1725] transition-transform duration-300 group-hover:translate-x-1">
                      <ArrowRight className="h-4 w-4" />
                    </span>
                  </div>
                  <div className="px-1 pt-5">
                    <h3 className="max-w-xl text-lg font-bold leading-snug tracking-[-0.02em] text-[#3B0910] transition-colors duration-300 group-hover:text-[#A51F32] md:text-xl">
                      {item.title}
                    </h3>
                    <p className="mt-2 max-w-xl text-sm leading-7 text-[#74665B]">
                      {item.caption}
                    </p>
                    <div className="mt-4 h-px w-12 bg-[#C69A55] transition-all duration-300 group-hover:w-20" />
                  </div>
                </button>
              </ScrollReveal>
            ))}
          </div>

          <div className="mt-12 flex justify-center md:mt-14">
            <button
              type="button"
              onClick={() => navigateTo('activities')}
              className="group inline-flex items-center gap-3 rounded-full border border-[#8F1725]/25 px-6 py-3.5 text-xs font-bold uppercase tracking-[0.12em] text-[#8F1725] transition-all duration-300 hover:border-[#8F1725] hover:bg-[#8F1725] hover:text-[#FFF8EC]"
            >
              <span>Khám phá tất cả hoạt động</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
          </div>
        </div>
      </section>

      {/* =================================================================
          SECTION 06 – VOLUNTEER TEAM (Full-bleed Parallax + Strip)
          ================================================================= */}
      <section className="relative bg-[#3B0910] text-[#FFF8EC]">
        <div className="relative min-h-[460px] md:min-h-[540px] flex items-center justify-center overflow-hidden px-6 py-24">
          <ParallaxBackdrop offset={44}>
            <SafeImage
              src={MEDIA_ASSETS.culturalBonfire}
              alt="Đội hình tình nguyện viên bên đêm lửa thiêng Nhà rông Làng Châu"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#3B0910]/72 via-[#520C15]/68 to-[#3B0910]/92" />
          </ParallaxBackdrop>

          <ScrollReveal className="relative z-10 max-w-4xl mx-auto text-center space-y-6">
            <h2 className="font-sans text-center uppercase leading-[1.12]">
              <span className="block text-[clamp(0.9rem,1.7vw,1.2rem)] font-semibold tracking-[0.28em] text-[#EED08E]">
                NHỮNG TRÁI TIM
              </span>
              <span className="mt-3 block whitespace-nowrap text-[clamp(1.65rem,4.8vw,4.25rem)] font-extrabold tracking-[-0.045em] text-[#FFF8EC]">
                CÙNG CHUNG NHỊP ĐẬP
              </span>
            </h2>
            <BrocadeDivider tone="dark" className="max-w-xs mx-auto" />
            <blockquote className="font-serif italic text-xl md:text-2xl text-[#FFF8EC]/92 leading-relaxed max-w-3xl mx-auto">
              “Tuổi trẻ đẹp nhất không chỉ bởi những điều chúng ta nhận được, mà còn bởi những điều chúng ta sẵn sàng trao đi.”
            </blockquote>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => navigateTo('volunteers')}
                className="group btn-accent volunteer-cta rounded-full px-7 py-3 text-xs tracking-[0.12em] uppercase whitespace-nowrap"
              >
                <span>Gặp gỡ đội ngũ tình nguyện viên</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>
            </div>
          </ScrollReveal>
        </div>

        {/* Volunteer portrait marquee */}
        <div className="overflow-hidden border-t border-[#EED08E]/20 bg-[#520C15] py-10 md:py-14">
          <div className="mx-auto mb-8 max-w-7xl px-6 text-center">
            <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.28em] text-[#EED08E]">Những gương mặt phía sau hành trình</p>
            <h3 className="font-sans text-2xl font-bold uppercase tracking-[-0.03em] text-[#FFF8EC] md:text-3xl">Mỗi trái tim – Một sắc màu yêu thương</h3>
            <p className="mt-2 text-xs text-[#FFF8EC]/65">Chân dung các thành viên đồng hành cùng Xuân Yêu Thương 2027</p>
          </div>
          <div className="volunteer-marquee group" aria-label="Danh sách gương mặt tình nguyện viên, chạy từ phải sang trái">
            <div className={`volunteer-marquee__track ${prefersReduced ? 'volunteer-marquee__track--static' : ''}`}>
              {[0, 1].map((copy) => (
                <div className="volunteer-marquee__group" key={copy} aria-hidden={copy === 1}>
                  {VOLUNTEER_PROFILES.map((member) => (
                    <button
                      type="button"
                      key={`${copy}-${member.id}`}
                      onClick={() => navigateTo('volunteers')}
                      className="volunteer-person group/card"
                      tabIndex={copy === 1 ? -1 : 0}
                    >
                      <span className="volunteer-person__portrait">
                        <span className={`volunteer-person__monogram volunteer-person__monogram--${member.tone}`}>{member.initials}</span>
                        <span className="volunteer-person__view">Xem hồ sơ <ArrowRight className="h-3 w-3" /></span>
                      </span>
                      <span className="volunteer-person__name">{member.fullName}</span>
                      <span className="volunteer-person__role">{member.major}</span>
                      <span className="volunteer-person__role">{member.role}</span>
                    </button>
                  ))}
                </div>
              ))}
            </div>
          </div>
          <div className="mx-auto mt-7 flex max-w-7xl items-center justify-center gap-2 px-6 text-[10px] uppercase tracking-[0.2em] text-[#EED08E]/75">
            <span className="h-px w-8 bg-[#EED08E]/35" />
            <span>Chạm vào từng gương mặt để tìm hiểu thêm</span>
            <span className="h-px w-8 bg-[#EED08E]/35" />
          </div>
        </div>
      </section>

      {/* =================================================================
          SECTION 07 – PARTNERS & SPONSORS (Real-data-only, Tiered)
          ================================================================= */}
      <section className="bg-[#FFFFFF] py-24 md:py-28 px-6">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="max-w-2xl">
              <h2 className="font-serif text-3xl md:text-4xl font-semibold uppercase leading-tight text-[#241714]">
                Trân trọng những tấm lòng đồng hành
              </h2>
              <p className="mt-4 font-serif italic text-lg text-[#695A52] leading-relaxed">
                “Mỗi sự đồng hành là một nguồn động lực, mỗi đóng góp là một hạt mầm yêu thương được gieo xuống hành trình.”
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigateTo('partners')}
              className="group btn-primary text-xs tracking-[0.12em] uppercase whitespace-nowrap shrink-0"
            >
              <span>Xem các đơn vị đồng hành</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>
          </ScrollReveal>

          {dataSyncedFromCloud && sponsors.length > 0 ? (
            <div className="sponsor-marquee-wrap">
              <div className="sponsor-marquee" aria-label="Danh sách các đơn vị tài trợ và đồng hành, chuyển động từ trái sang phải">
                <div className={`sponsor-marquee__track ${prefersReduced ? 'sponsor-marquee__track--static' : ''}`}>
                  {[0, 1].map((copy) => (
                    <div className="sponsor-marquee__group" key={copy} aria-hidden={copy === 1}>
                      {sponsors.map((sp) => {
                        const tierLabel = SPONSOR_TIERS.find((tier) =>
                          tier.id === sp.tier ||
                          (tier.id === 'vang' && sp.tier === 'bac'),
                        )?.label || 'Đơn vị đồng hành';
                        return (
                          <div className="sponsor-marquee__card" key={`${copy}-${sp.id}`}>
                            <span className="sponsor-marquee__monogram">{sp.monogram}</span>
                            <span className="sponsor-marquee__name">{sp.name}</span>
                            <span className="sponsor-marquee__tier">{tierLabel}</span>
                          </div>
                        );
                      })}
                    </div>
                  ))}
                </div>
              </div>
              <p className="mt-6 text-center text-[10px] uppercase tracking-[0.2em] text-[#8B756B]">
                Xin tri ân sự đồng hành và sẻ chia quý báu
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {SPONSOR_TIERS.map((tier, idx) => (
                <ScrollReveal
                  key={tier.id}
                  delay={idx * 0.07}
                  className="sponsor-placeholder-card card-soft group relative isolate overflow-hidden p-7 flex flex-col justify-between min-h-[208px]"
                >
                  <div>
                    <p className="relative z-10 text-xs tracking-[0.18em] uppercase text-[#8F1725] font-semibold">
                      {tier.label}
                    </p>
                    <p className="relative z-10 mt-2.5 text-sm text-[#43352F] leading-relaxed">
                      {tier.description}
                    </p>
                  </div>
                  <p className="relative z-10 mt-6 border-t border-[#D9A441]/30 pt-4 text-xs font-serif italic text-[#695A52]">
                    Danh sách chính thức đang được cập nhật
                  </p>
                </ScrollReveal>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* =================================================================
          SECTION 08 – VOLUNTEER STORIES (Editorial Magazine Carousel)
          ================================================================= */}
      {activeStory && (
        <section className="bg-[#FFF8EC] py-24 md:py-28 px-6 border-t border-[#E6D7BC]/60">
          <div className="max-w-7xl mx-auto">
            <ScrollReveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
              <div className="max-w-2xl">
                <div className="mb-4 flex items-center gap-3">
                  <span className="h-px w-9 bg-[#C99A52]" />
                  <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#9A713B]">
                    DƯ ÂM CỦA HÀNH TRÌNH
                  </span>
                </div>
                <h2 className="flex flex-nowrap items-baseline gap-x-2 whitespace-nowrap font-sans uppercase leading-none tracking-[-0.055em]">
                  <span className="inline-block text-[clamp(1.25rem,3.25vw,2.8rem)] font-extrabold text-[#3B0910]">
                    NHỮNG TRÁI TIM
                  </span>
                  <span className="inline-block font-serif text-[clamp(1.55rem,4vw,3.45rem)] font-medium italic normal-case tracking-[-0.035em] text-[#A51F32]">
                    kể chuyện
                  </span>
                </h2>
                <p className="mt-5 max-w-xl text-[14px] leading-[1.9] text-[#695A52] sm:text-[15px]">
                  Có những điều không thể đong đếm bằng những con số. Đó là cảm xúc, là kỷ niệm và là những yêu thương còn ở lại sau mỗi hành trình.
                </p>
              </div>
              {approvedReflections.length > 1 && (
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() =>
                      setStoryIdx(
                        (prev) => (prev - 1 + approvedReflections.length) % approvedReflections.length,
                      )
                    }
                    className="btn-press w-11 h-11 rounded-[10px] flex items-center justify-center border border-[#E6D7BC] hover:border-[#8F1725] hover:bg-[#8F1725] hover:text-[#FFF8EC] bg-[#FFFFFF]"
                    aria-label="Câu chuyện trước"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setStoryIdx((prev) => (prev + 1) % approvedReflections.length)
                    }
                    className="btn-press w-11 h-11 rounded-[10px] flex items-center justify-center border border-[#E6D7BC] hover:border-[#8F1725] hover:bg-[#8F1725] hover:text-[#FFF8EC] bg-[#FFFFFF]"
                    aria-label="Câu chuyện tiếp theo"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </ScrollReveal>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeStory.id}
                initial={prefersReduced ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? undefined : { opacity: 0, y: -10 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch"
              >
                <div className="lg:col-span-5 overflow-hidden rounded-[12px] bg-[#EFE5D3] aspect-[4/3] lg:aspect-auto lg:min-h-[380px] border border-[#E6D7BC]/70 shadow-[0_6px_22px_rgba(36,23,20,0.06)]">
                  <SafeImage
                    src={activeStory.imageUrl || MEDIA_ASSETS.childrenSmiles}
                    alt={activeStory.authorName}
                    className="w-full h-full object-cover rounded-[12px] transition-transform duration-700 hover:scale-[1.03]"
                  />
                </div>
                <div className="lg:col-span-7 flex flex-col justify-between py-2">
                  <div>
                    <span
                      className="block font-serif text-7xl leading-none text-[#D9A441] select-none -mb-5"
                      aria-hidden="true"
                    >
                      “
                    </span>
                    <blockquote className="font-serif italic text-2xl md:text-3xl leading-[1.48] text-[#241714]">
                      {activeStory.quote}
                    </blockquote>
                  </div>

                  <div className="mt-10 pt-6 border-t border-[#E6D7BC] flex flex-col sm:flex-row sm:items-end justify-between gap-6">
                    <div>
                      <p className="font-serif text-xl font-semibold text-[#8F1725]">
                        {activeStory.authorName}
                      </p>
                      <p className="text-sm text-[#695A52] mt-0.5">{activeStory.teamName}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => navigateTo('reflections')}
                      className="group inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] uppercase text-[#8F1725] hover:text-[#C62828] whitespace-nowrap"
                    >
                      <span>Đọc câu chuyện</span>
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </button>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Quick selector strip for the remaining stories */}
            {approvedReflections.length > 1 && (
              <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 border-t border-[#E6D7BC] pt-6">
                {approvedReflections.map((item, i) => {
                  const selected = i === storyIdx;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setStoryIdx(i)}
                      className={`text-left pb-3 border-b-2 transition-colors ${
                        selected
                          ? 'border-[#8F1725] text-[#241714]'
                          : 'border-transparent text-[#695A52] hover:text-[#8F1725]'
                      }`}
                    >
                      <p className="text-sm font-semibold">{item.authorName}</p>
                      <p className="text-xs opacity-80 mt-0.5">{item.teamName}</p>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </section>
      )}

      {/* =================================================================
          SECTION 09 – PHOTO JOURNAL (Masonry Gallery + Lightbox)
          ================================================================= */}
      <section className="bg-[#FFFFFF] py-24 md:py-28 px-6">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <h2 className="font-serif text-3xl md:text-4xl font-semibold uppercase leading-tight text-[#241714]">
                Một hành trình – Muôn vàn khoảnh khắc
              </h2>
            </div>
            <button
              type="button"
              onClick={() => navigateTo('gallery')}
              className="group inline-flex items-center gap-2 text-xs font-semibold tracking-[0.12em] uppercase text-[#8F1725] hover:text-[#C62828] shrink-0"
            >
              <span>Mở toàn bộ thư viện</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>
          </ScrollReveal>

          {/* True asymmetric Masonry columns */}
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5">
            {journalItems.map((item, idx) => (
              <ScrollReveal key={item.id} delay={idx * 0.05} className="break-inside-avoid">
                <button
                  type="button"
                  onClick={() => setLightboxIdx(idx)}
                  className="group relative w-full block overflow-hidden rounded-[12px] bg-[#241714] text-left shadow-[0_4px_16px_rgba(36,23,20,0.06)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_14px_30px_rgba(36,23,20,0.14)] active:scale-[0.99]"
                >
                  <div
                    className={
                      item.aspect === 'tall'
                        ? 'aspect-[3/4]'
                        : item.aspect === 'wide'
                          ? 'aspect-[16/10]'
                          : 'aspect-[4/3]'
                    }
                  >
                    <SafeImage
                      src={item.thumbnailUrl}
                      alt={item.title}
                      loading="lazy"
                      className="w-full h-full object-cover rounded-[12px] transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-[#241714]/80 via-transparent to-transparent opacity-85 group-hover:opacity-100 transition-opacity" />
                  {item.type === 'video' && (
                    <span className="absolute top-4 right-4 w-10 h-10 rounded-[10px] bg-[#FFF8EC]/92 text-[#8F1725] flex items-center justify-center shadow-sm">
                      <Play className="w-4 h-4 fill-current ml-0.5" />
                    </span>
                  )}
                  <div className="absolute inset-x-0 bottom-0 p-5">
                    <p className="text-[11px] tracking-[0.14em] uppercase text-[#EED08E]">
                      {item.category}
                    </p>
                    <p className="font-serif text-lg text-[#FFF8EC] mt-1 leading-snug">
                      {item.title}
                    </p>
                  </div>
                </button>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* =================================================================
          SECTION 10 – NEWS & UPDATES (3 Latest Articles)
          ================================================================= */}
      {latestNews.length > 0 && (
        <section className="bg-[#FFF8EC] py-24 md:py-28 px-6 border-t border-[#E6D7BC]/60">
          <div className="max-w-7xl mx-auto">
            <ScrollReveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div>
                <h2 className="font-serif text-3xl md:text-4xl font-semibold uppercase leading-tight text-[#241714]">
                  Nhịp đập Xuân Yêu Thương
                </h2>
              </div>
              <button
                type="button"
                onClick={() => navigateTo('news')}
                className="group inline-flex items-center gap-2 text-xs font-semibold tracking-[0.12em] uppercase text-[#8F1725] hover:text-[#C62828] shrink-0"
              >
                <span>Xem tất cả tin tức</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>
            </ScrollReveal>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {latestNews.map((article, idx) => (
                <ScrollReveal key={article.id} delay={idx * 0.08}>
                  <article
                    onClick={() => navigateTo('news')}
                    className="group card-soft cursor-pointer flex flex-col h-full p-4"
                  >
                    <div className="overflow-hidden rounded-[10px] aspect-[4/3] bg-[#EFE5D3] mb-4">
                      <SafeImage
                        src={article.imageUrl}
                        alt={article.title}
                        loading="lazy"
                        className="w-full h-full object-cover rounded-[10px] transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>
                    <div className="flex flex-col flex-1 px-1 pb-2">
                      <p className="text-xs text-[#695A52] mb-2">
                        <span>{article.category}</span>
                        <span className="mx-2" aria-hidden="true">·</span>
                        <span className="tabular-nums">{article.dateLabel}</span>
                      </p>
                      <h3 className="font-serif text-xl font-semibold text-[#241714] leading-snug group-hover:text-[#8F1725] transition-colors">
                        {article.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#4B3D37] line-clamp-3 flex-1">
                        {article.excerpt}
                      </p>
                    </div>
                  </article>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* =================================================================
          SECTION 11 – FINAL MESSAGE
          ================================================================= */}
      <section className="relative min-h-[72vh] flex items-center justify-center overflow-hidden bg-[#3B0910] text-[#FFF8EC] px-6 py-24 md:py-32">
        <ParallaxBackdrop offset={42}>
          <SafeImage
            src={MEDIA_ASSETS.heroSpring}
            alt="Xuân Yêu Thương 2027 – Núi rừng Tây Nguyên mùa xuân"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#3B0910]/94 via-[#8F1725]/74 to-[#3B0910]/82" />
        </ParallaxBackdrop>

        <SpringAtmosphere />

        <ScrollReveal className="relative z-10 max-w-4xl mx-auto text-center space-y-6">
          <p className="font-extrabold uppercase text-3xl sm:text-4xl md:text-[50px] leading-[1.15] tracking-[-0.025em] text-[#FFF8EC]">
            “Xuân sẽ đẹp hơn khi chúng ta biết sẻ chia.”
          </p>
          <p className="italic font-medium text-xl md:text-2xl text-[#EED08E] leading-relaxed">
            “Và có những hành trình, dù đã đi qua, yêu thương vẫn còn ở lại.”
          </p>

          <div className="pt-4">
            <BrocadeDivider tone="dark" className="max-w-xs mx-auto mb-6" />
            <p className="text-lg md:text-xl font-bold tracking-[0.14em] uppercase text-[#FFF8EC]">
              Xuân Yêu Thương 2027
            </p>
            <p className="mt-1 text-xs md:text-sm tracking-[0.22em] uppercase text-[#D9A441]">
              Chở Xuân về Làng Châu
            </p>
          </div>

          <div className="pt-6 flex flex-wrap items-center justify-center gap-5">
            <button
              type="button"
              onClick={() => navigateTo('map')}
              className="group btn-accent text-xs md:text-sm tracking-[0.12em] uppercase whitespace-nowrap"
            >
              <span>Khám phá hành trình</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>
            <button
              type="button"
              onClick={() => navigateTo('news')}
              className="btn-outline-light text-xs md:text-sm tracking-[0.12em] uppercase whitespace-nowrap"
            >
              Theo dõi chương trình
            </button>
          </div>
        </ScrollReveal>
      </section>

      {/* Photo Journal Lightbox Modal */}
      <AnimatePresence>
        {activeLightboxItem && lightboxIdx !== null && (
          <motion.div
            key="home-lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            role="dialog"
            aria-modal="true"
            aria-label={activeLightboxItem.title}
            className="fixed inset-0 z-[60] bg-[#1C080B]/92 backdrop-blur-sm flex items-center justify-center p-4 md:p-8"
            onClick={() => setLightboxIdx(null)}
          >
            <div
              className="relative max-w-5xl w-full rounded-[16px] bg-[#241714] border border-[#EED08E]/25 overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setLightboxIdx(null)}
                className="btn-press absolute top-3 right-3 z-20 w-10 h-10 flex items-center justify-center bg-[#241714]/80 text-[#FFF8EC] hover:bg-[#8F1725] hover:text-[#EED08E] rounded-[10px]"
                aria-label="Đóng ảnh"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="relative bg-black max-h-[70vh] flex items-center justify-center overflow-hidden">
                <SafeImage
                  src={activeLightboxItem.url}
                  alt={activeLightboxItem.title}
                  className="max-h-[70vh] w-auto object-contain rounded-[10px]"
                />
                {journalItems.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxIdx(
                          (lightboxIdx - 1 + journalItems.length) % journalItems.length,
                        )
                      }
                      className="btn-press absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-[10px] bg-[#241714]/75 text-[#FFF8EC] hover:bg-[#8F1725] flex items-center justify-center"
                      aria-label="Ảnh trước"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setLightboxIdx((lightboxIdx + 1) % journalItems.length)}
                      className="btn-press absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-[10px] bg-[#241714]/75 text-[#FFF8EC] hover:bg-[#8F1725] flex items-center justify-center"
                      aria-label="Ảnh tiếp theo"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </>
                )}
              </div>

              <div className="p-6 text-[#FFF8EC] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="text-xs tracking-[0.16em] uppercase text-[#EED08E]">
                    {activeLightboxItem.category}
                    {activeLightboxItem.dateLabel ? ` · ${activeLightboxItem.dateLabel}` : ''}
                  </p>
                  <h3 className="font-serif text-xl font-semibold mt-1">
                    {activeLightboxItem.title}
                  </h3>
                  <p className="text-sm text-[#FFF8EC]/80 mt-1.5 max-w-2xl">
                    {activeLightboxItem.caption}
                  </p>
                </div>
                <span className="text-xs text-[#EED08E]/80 tabular-nums shrink-0">
                  {lightboxIdx + 1} / {journalItems.length}
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
