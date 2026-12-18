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
import { MEDIA_ASSETS } from '../data/seedData';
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

const TEAM_HIGHLIGHTS = [
  {
    title: 'Ban Chủ nhiệm',
    subtitle: 'Điều phối & giữ nhịp hành trình',
    image: MEDIA_ASSETS.chuKreyLandscape,
  },
  {
    title: 'Đội hình tình nguyện',
    subtitle: '113 trái tim đồng lòng lên đường',
    image: MEDIA_ASSETS.giftConvoy,
  },
  {
    title: 'Công tác chuẩn bị',
    subtitle: 'Gói ghém từng yêu thương nhỏ',
    image: MEDIA_ASSETS.banhChung,
  },
  {
    title: 'Khoảnh khắc gắn kết',
    subtitle: 'Quây quần bên ánh lửa nhà rông',
    image: MEDIA_ASSETS.culturalBonfire,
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

  // Honest impact stats: 113 volunteers explicitly confirmed; other stats update once synced from Firestore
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
              className="mt-3 italic font-semibold text-2xl md:text-3xl text-[#D9A441] tracking-[-0.01em]"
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
                className="group btn-primary bg-[#C62828] hover:bg-[#8F1725] text-xs md:text-sm tracking-[0.12em] uppercase whitespace-nowrap shadow-sm"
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
                className="btn-outline-light text-xs md:text-sm tracking-[0.12em] uppercase whitespace-nowrap"
              >
                Về với Làng Châu
              </button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* =================================================================
          SECTION 02 – SPRING STORY (01 / Our Story)
          ================================================================= */}
      <section
        id="section-story"
        className="relative bg-[#FFF8EC] max-w-7xl mx-auto px-6 py-20 md:py-24 lg:py-28 overflow-x-clip"
      >
        <div className="grid grid-cols-1 md:grid-cols-[46%_1fr] lg:grid-cols-[48%_1fr] gap-10 md:gap-12 lg:gap-16 xl:gap-20 items-center">
          {/* Left column (~48%): natural aspect photograph with soft 14px corners */}
          <ScrollReveal className="flex flex-col">
            <div className="group relative overflow-hidden rounded-[14px] bg-[#EFE5D3] border border-[#E6D7BC]/75 shadow-[0_10px_30px_rgba(41,27,23,0.07)]">
              <SafeImage
                src={MEDIA_ASSETS.chuKreyLandscape}
                alt="Khung cảnh núi rừng và nếp nhà rông Làng Châu, xã Chư Krey"
                className="w-full h-auto block object-cover rounded-[14px] transition-transform duration-500 ease-out group-hover:scale-[1.03]"
              />
            </div>
            <p className="mt-3 text-xs italic leading-relaxed text-[#62574E]/85">
              Bình minh và sương sớm trên vùng cao Chư Krey, huyện Kông Chro, tỉnh Gia Lai.
            </p>
          </ScrollReveal>

          {/* Right column (~52%): Editorial Luxury storytelling typography */}
          <div className="flex flex-col justify-center lg:pl-2 xl:pl-4 max-w-[58ch]">
            <ScrollReveal delay={0.08}>
              <h2 className="text-[30px] sm:text-[34px] md:text-[36px] lg:text-[42px] xl:text-[44px] font-extrabold uppercase leading-[1.15] text-[#291B17] mb-6 md:mb-7">
                MỘT MÙA XUÂN –
                <br />
                NGÀN YÊU THƯƠNG
              </h2>
            </ScrollReveal>

            <div className="space-y-5 text-[15px] sm:text-[16px] lg:text-[16.5px] font-normal leading-[1.8] text-[#62574E] text-left">
              <ScrollReveal delay={0.16}>
                <p>
                  Có những mùa xuân được dệt nên từ sắc hoa, nắng mới và những ngày đoàn viên. Nhưng cũng có những mùa xuân được vun đắp bằng sự sẻ chia, bằng những bàn tay cùng nắm lấy nhau và những trái tim luôn hướng về cộng đồng.
                </p>
              </ScrollReveal>
              <ScrollReveal delay={0.24}>
                <p>
                  Xuân Yêu Thương 2027 mang theo hành trang là những món quà, những lời chúc và tình cảm chân thành đến với Làng Châu, xã Chư Krey, tỉnh Gia Lai. Trên hành trình ấy, mỗi bước chân là một sự kết nối, mỗi món quà là một lời gửi trao và mỗi nụ cười là một mùa xuân được thắp lên.
                </p>
              </ScrollReveal>
            </div>

            <ScrollReveal delay={0.34}>
              <p className="mt-7 pl-4 border-l-2 border-[#D9B66F] text-[17px] lg:text-[18px] font-semibold italic leading-[1.6] text-[#981E2D]">
                Bởi chúng tôi tin rằng, mùa xuân không chỉ đến từ đất trời, mà còn được tạo nên từ những yêu thương được trao đi.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={0.42}>
              <div className="mt-8 pt-6 border-t border-[#D9B66F]/35">
                <button
                  type="button"
                  onClick={() => navigateTo('about')}
                  className="group btn-press inline-flex items-center gap-2.5 py-1.5 text-[13px] md:text-[13.5px] font-semibold uppercase tracking-[0.06em] text-[#981E2D] hover:text-[#6E121E] transition-colors duration-300"
                >
                  <span className="border-b border-transparent group-hover:border-[#D9B66F] transition-colors duration-300 pb-0.5">
                    KHÁM PHÁ CÂU CHUYỆN CHƯƠNG TRÌNH
                  </span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-300 ease-out group-hover:translate-x-1.5" />
                </button>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* =================================================================
          SECTION 03 – IMPACT NUMBERS (Deep Crimson Band)
          ================================================================= */}
      <section
        id="section-impact"
        className="relative bg-[#981E2D] text-[#FFF8EC] py-20 md:py-26 px-6 overflow-hidden"
      >
        <TetCornerFrame tone="gold" />

        {/* Subtle minimalist apricot blossom linework in top-right background */}
        <svg
          aria-hidden="true"
          viewBox="0 0 220 220"
          fill="none"
          className="pointer-events-none select-none absolute -top-10 -right-10 w-64 h-64 md:w-80 md:h-80 text-[#E6B85C]/[0.07]"
        >
          <circle cx="110" cy="110" r="88" stroke="currentColor" strokeWidth="1" strokeDasharray="4 6" />
          <circle cx="110" cy="110" r="56" stroke="currentColor" strokeWidth="0.9" />
          <path
            d="M110 56 C122 80, 140 80, 164 92 C140 104, 140 122, 144 148 C122 134, 108 134, 86 148 C90 122, 90 104, 66 92 C90 80, 98 80, 110 56 Z"
            stroke="currentColor"
            strokeWidth="1"
          />
          <circle cx="110" cy="108" r="9" stroke="currentColor" strokeWidth="1" />
        </svg>

        <div className="max-w-7xl mx-auto relative z-10">
          {/* Header Row: Title left, emotional intro right */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-center pb-10 md:pb-12">
            <ScrollReveal className="lg:col-span-7">
              <h2 className="text-3xl sm:text-4xl lg:text-[46px] font-extrabold uppercase leading-[1.12] tracking-[-0.025em] text-[#FFF8EC]">
                DẤU ẤN CỦA YÊU THƯƠNG
              </h2>
            </ScrollReveal>

            <ScrollReveal delay={0.14} className="lg:col-span-5">
              <p className="text-[15px] md:text-[15.5px] font-normal leading-[1.78] text-[#F5EBDD] max-w-[46ch] lg:ml-auto">
                Mỗi con số là một dấu ấn, mỗi món quà là một lời gửi trao và mỗi hành trình là một câu chuyện đẹp về sự sẻ chia. Xuân Yêu Thương 2027 ghi lại những nỗ lực, tình cảm và sự đồng hành của tất cả những trái tim cùng hướng về Làng Châu.
              </p>
            </ScrollReveal>
          </div>

          {/* Horizontal gold hairline expanding left to right */}
          <motion.div
            initial={prefersReduced ? false : { scaleX: 0, opacity: 0.4 }}
            whileInView={{ scaleX: 1, opacity: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="h-px w-full bg-gradient-to-r from-[#E6B85C]/55 via-[#E6B85C]/35 to-[#E6B85C]/15 origin-left"
          />

          {/* Four seamless stat columns directly on the deep crimson canvas */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-y-10 gap-x-8 lg:gap-x-12 pt-12 md:pt-14">
            {impactStats.map((stat, idx) => (
              <ScrollReveal key={stat.key} delay={idx * 0.1} className="h-full">
                <div className="group h-full flex flex-col justify-between pb-7 border-b border-[#E6B85C]/32 transition-all duration-300 ease-out hover:border-[#E6B85C]/80">
                  <div className="transition-transform duration-300 ease-out group-hover:-translate-y-1">
                    <p className="text-[54px] sm:text-[58px] lg:text-[62px] font-extrabold text-[#E6B85C] leading-none mb-5 tracking-[-0.03em] transition-colors duration-300 group-hover:text-[#F4CE7A]">
                      <AnimatedCounter
                        value={stat.value}
                        padDigits={stat.padDigits}
                        suffixAfterComplete={stat.suffixAfterComplete}
                        suffixClassName="text-[24px] sm:text-[26px] lg:text-[28px] font-extrabold tracking-[0.04em] ml-2.5 text-[#E6B85C] group-hover:text-[#F4CE7A]"
                      />
                    </p>
                    <h3 className="text-[15px] md:text-base font-bold uppercase tracking-[0.06em] text-[#FFF8EC] mb-2.5">
                      {stat.label}
                    </h3>
                    <p className="text-[13.5px] md:text-sm font-normal leading-[1.68] text-[#F5EBDD]/88 max-w-[30ch]">
                      {stat.note}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* =================================================================
          SECTION 04 – DESTINATION (Làng Châu)
          ================================================================= */}
      <section id="section-destination" className="bg-[#FFFFFF] py-24 md:py-28 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-stretch">
          {/* Scenic Photography Column */}
          <ScrollReveal className="lg:col-span-7 relative overflow-hidden rounded-[18px] min-h-[380px] md:min-h-[540px] bg-[#241714] shadow-[0_12px_34px_rgba(36,23,20,0.1)] group">
            <ParallaxBackdrop offset={28} className="rounded-[18px]">
              <SafeImage
                src={MEDIA_ASSETS.heroSpring}
                alt="Con đường mùa xuân dẫn về Làng Châu, xã Chư Krey, Gia Lai"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#241714]/75 via-transparent to-transparent" />
            </ParallaxBackdrop>
            <div className="relative z-10 h-full flex flex-col justify-end p-8 md:p-10">
              <p className="inline-flex items-center gap-2 text-xs tracking-[0.18em] uppercase text-[#EED08E] font-medium">
                <MapPin className="w-4 h-4 shrink-0" />
                <span>Huyện Kông Chro · Tỉnh Gia Lai</span>
              </p>
              <p className="mt-2 font-serif text-2xl md:text-3xl text-[#FFF8EC] font-medium">
                Điểm hẹn mùa xuân nơi đại ngàn Tây Nguyên
              </p>
            </div>
          </ScrollReveal>

          {/* Copy + Mini Leaflet Map */}
          <ScrollReveal delay={0.12} className="lg:col-span-5 flex flex-col justify-between gap-8">
            <div className="space-y-5">
              <h2 className="font-serif text-3xl md:text-4xl font-semibold uppercase leading-tight text-[#241714]">
                Nơi mùa xuân đang chờ chúng ta
              </h2>
              <div className="py-4 border-y border-[#E6D7BC]">
                <p className="font-serif text-2xl font-semibold text-[#8F1725] tracking-wide">
                  LÀNG CHÂU
                </p>
                <p className="text-xs tracking-[0.18em] uppercase text-[#695A52] mt-1">
                  Xã Chư Krey – Gia Lai
                </p>
              </div>
              <p className="text-[15.5px] leading-[1.8] text-[#43352F]">
                Mỗi hành trình đều bắt đầu từ một điểm đến. Với Xuân Yêu Thương 2027, Làng Châu không đơn thuần là nơi chúng tôi đặt chân đến, mà còn là nơi những tình cảm chân thành được kết nối, những nụ cười được lan tỏa và những câu chuyện đẹp được viết tiếp.
              </p>
            </div>

            <div className="space-y-4">
              <MiniLangChauMap />
              <div className="flex items-center justify-end pt-1">
                <button
                  type="button"
                  onClick={() => navigateTo('map')}
                  className="group btn-primary text-xs tracking-[0.12em] uppercase whitespace-nowrap"
                >
                  <span>Khám phá Làng Châu</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </button>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* =================================================================
          SECTION 05 – OUR ACTIVITIES (Asymmetric Photo Grid — 5 Pillars)
          ================================================================= */}
      <section className="max-w-7xl mx-auto px-6 py-24 md:py-28">
        <ScrollReveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <h2 className="font-serif text-3xl md:text-[42px] font-semibold uppercase leading-tight text-[#241714]">
              Những điều tử tế được gửi trao
            </h2>
          </div>
          <button
            type="button"
            onClick={() => navigateTo('activities')}
            className="group inline-flex items-center gap-2 text-sm font-semibold text-[#8F1725] hover:text-[#C62828] shrink-0"
          >
            <span className="uppercase tracking-[0.08em] text-xs">Xem tất cả hoạt động</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </button>
        </ScrollReveal>

        {/* Row 1: Asymmetric 7 + 5 */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
          {displayActivities.slice(0, 2).map((item, i) => (
            <ScrollReveal
              key={item.id}
              delay={i * 0.08}
              className={i === 0 ? 'md:col-span-7' : 'md:col-span-5'}
            >
              <button
                type="button"
                onClick={() => navigateTo('activities')}
                className="group relative w-full block overflow-hidden rounded-[14px] aspect-[16/10] md:h-[400px] md:aspect-auto bg-[#241714] text-left border border-[#E6D7BC]/60 shadow-[0_4px_18px_rgba(36,23,20,0.06)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_36px_rgba(36,23,20,0.14)] active:scale-[0.99]"
              >
                <SafeImage
                  src={item.imageUrl}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#241714]/88 via-[#241714]/25 to-transparent transition-opacity duration-300 group-hover:from-[#520C15]/90" />
                <div className="absolute inset-x-0 bottom-0 p-6 md:p-8">
                  <p className="text-xs tracking-[0.2em] text-[#EED08E] font-medium mb-2 tabular-nums">
                    {item.index}
                  </p>
                  <h3 className="font-serif text-xl md:text-2xl font-semibold text-[#FFF8EC] leading-snug">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs md:text-sm text-[#FFF8EC]/82 max-w-md leading-relaxed line-clamp-2">
                    {item.caption}
                  </p>
                </div>
              </button>
            </ScrollReveal>
          ))}
        </div>

        {/* Row 2: 3 Balanced Editorial Photo Tiles */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-5">
          {displayActivities.slice(2, 5).map((item, i) => (
            <ScrollReveal key={item.id} delay={i * 0.08}>
              <button
                type="button"
                onClick={() => navigateTo('activities')}
                className="group relative w-full block overflow-hidden rounded-[14px] aspect-[4/3] md:h-[320px] md:aspect-auto bg-[#241714] text-left border border-[#E6D7BC]/60 shadow-[0_4px_18px_rgba(36,23,20,0.06)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_36px_rgba(36,23,20,0.14)] active:scale-[0.99]"
              >
                <SafeImage
                  src={item.imageUrl}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#241714]/88 via-[#241714]/25 to-transparent transition-opacity duration-300 group-hover:from-[#520C15]/90" />
                <div className="absolute inset-x-0 bottom-0 p-5 md:p-6">
                  <p className="text-xs tracking-[0.2em] text-[#EED08E] font-medium mb-1.5 tabular-nums">
                    {item.index}
                  </p>
                  <h3 className="font-serif text-lg md:text-xl font-semibold text-[#FFF8EC] leading-snug">
                    {item.title}
                  </h3>
                </div>
              </button>
            </ScrollReveal>
          ))}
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
            <h2 className="font-serif text-3xl md:text-5xl font-semibold uppercase tracking-tight leading-tight text-[#FFF8EC]">
              Những trái tim cùng chung nhịp đập
            </h2>
            <BrocadeDivider tone="dark" className="max-w-xs mx-auto" />
            <blockquote className="font-serif italic text-xl md:text-2xl text-[#FFF8EC]/92 leading-relaxed max-w-3xl mx-auto">
              “Tuổi trẻ đẹp nhất không chỉ bởi những điều chúng ta nhận được, mà còn bởi những điều chúng ta sẵn sàng trao đi.”
            </blockquote>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => navigateTo('volunteers')}
                className="group btn-accent text-xs tracking-[0.14em] uppercase whitespace-nowrap"
              >
                <span>Gặp gỡ đội ngũ tình nguyện viên</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>
            </div>
          </ScrollReveal>
        </div>

        {/* Team showcase strip */}
        <div className="bg-[#520C15] border-t border-[#EED08E]/20">
          <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-2 lg:grid-cols-4 gap-5">
            {TEAM_HIGHLIGHTS.map((item, i) => (
              <ScrollReveal key={item.title} delay={i * 0.06}>
                <button
                  type="button"
                  onClick={() => navigateTo('volunteers')}
                  className="group w-full text-left block rounded-[14px] p-2 -m-2 transition-all duration-300 hover:-translate-y-1 hover:bg-[#FFF8EC]/5"
                >
                  <div className="overflow-hidden rounded-[12px] aspect-[4/3] bg-[#241714] mb-3 ring-1 ring-[#EED08E]/20">
                    <SafeImage
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover rounded-[12px] transition-transform duration-500 group-hover:scale-105 opacity-92 group-hover:opacity-100"
                    />
                  </div>
                  <p className="font-serif text-lg font-medium text-[#FFF8EC] group-hover:text-[#EED08E] transition-colors">
                    {item.title}
                  </p>
                  <p className="text-xs text-[#FFF8EC]/72 mt-0.5">{item.subtitle}</p>
                </button>
              </ScrollReveal>
            ))}
          </div>
          <div className="max-w-7xl mx-auto px-6 pb-8 border-t border-[#FFF8EC]/10 pt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[#EED08E]/80">
            <span className="uppercase tracking-[0.16em]">Cơ cấu đội hình:</span>
            <span className="text-[#FFF8EC]/85">Ban tổ chức và Tình nguyện viên</span>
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
            <div className="space-y-10">
              {SPONSOR_TIERS.map((tier) => {
                const members = sponsors.filter((s) =>
                  tier.id === 'kim_cuong'
                    ? s.tier === 'kim_cuong'
                    : tier.id === 'vang'
                      ? s.tier === 'vang' || s.tier === 'bac'
                      : tier.id === 'bao_tro'
                        ? s.tier === 'bao_tro'
                        : s.tier === 'dong',
                );
                if (members.length === 0) return null;
                return (
                  <div key={tier.id} className="border-t border-[#E6D7BC] pt-6">
                    <p className="text-xs tracking-[0.2em] uppercase text-[#8F1725] font-semibold mb-5">
                      {tier.label}
                    </p>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
                      {members.map((sp, i) => (
                        <ScrollReveal key={sp.id} delay={i * 0.05}>
                          <div className="card-soft p-6 bg-[#FFF8EC]/65 flex flex-col items-center justify-center text-center min-h-[124px]">
                            <span className="font-serif text-xl font-bold tracking-wider text-[#8F1725] mb-2">
                              {sp.monogram}
                            </span>
                            <p className="text-xs font-medium text-[#43352F] leading-snug">
                              {sp.name}
                            </p>
                          </div>
                        </ScrollReveal>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {SPONSOR_TIERS.map((tier, idx) => (
                <ScrollReveal
                  key={tier.id}
                  delay={idx * 0.07}
                  className="card-soft p-7 flex flex-col justify-between min-h-[188px] bg-[#FFF8EC]/55 hover:bg-[#FFF8EC]"
                >
                  <div>
                    <p className="text-xs tracking-[0.18em] uppercase text-[#8F1725] font-semibold">
                      {tier.label}
                    </p>
                    <p className="mt-2.5 text-sm text-[#43352F] leading-relaxed">
                      {tier.description}
                    </p>
                  </div>
                  <p className="mt-6 text-xs font-serif italic text-[#695A52]">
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
                <h2 className="font-serif text-3xl md:text-4xl font-semibold uppercase leading-tight text-[#241714]">
                  Những trái tim kể chuyện
                </h2>
                <p className="mt-4 text-[15.5px] text-[#695A52] leading-relaxed">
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
