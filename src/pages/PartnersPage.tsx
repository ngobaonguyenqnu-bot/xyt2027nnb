import { Mail, Globe, Phone } from 'lucide-react';
import { useCampaign } from '../context/CampaignContext';
import { MEDIA_ASSETS } from '../data/seedData';
import type { SponsorTier } from '../types/campaign';
import { groupSponsorsByTier, sanitizeExternalUrl, SPONSOR_TIER_LABELS } from '../utils/campaignLogic';
import { BrocadeDivider, PageHeroBanner } from '../components/CampaignVisuals';

const TIER_ORDER: SponsorTier[] = ['kim_cuong', 'vang', 'bac', 'dong', 'bao_tro'];

const SUPPORT_FORMS = [
  {
    index: '01',
    title: 'Tài trợ kinh phí',
    detail: 'Đóng góp trực tiếp vào quỹ quà Tết, học bổng thiếu nhi và chi phí vận chuyển đoàn xe lên Gia Lai.',
  },
  {
    index: '02',
    title: 'Hiện vật & nhu yếu phẩm',
    detail: 'Gạo thơm, dầu ăn, mắm muối, bánh mứt, mền ấm, áo khoác mùa đông và túi thuốc gia đình.',
  },
  {
    index: '03',
    title: 'Quà Tết & dụng cụ học tập',
    detail: 'Cặp sách, vở viết, bút màu, truyện thiếu nhi, đèn lồng đỏ và bao lì xì đầu xuân cho các em nhỏ.',
  },
  {
    index: '04',
    title: 'Truyền thông & nguồn lực',
    detail: 'Hỗ trợ lan tỏa thông điệp chiến dịch, ấn phẩm in ấn, nhiếp ảnh tư liệu hoặc phương tiện di chuyển.',
  },
];

export function PartnersPage() {
  const { sponsors } = useCampaign();
  const grouped = groupSponsorsByTier(sponsors);

  return (
    <div>
      <PageHeroBanner
        kicker="Đồng hành cùng Xuân Yêu Thương 2027"
        title="Chung tay mang một mùa xuân ấm áp và đủ đầy hơn đến Làng Châu"
        subtitle="Mỗi sự đồng hành của quý doanh nghiệp, tổ chức và mạnh thường quân đều là nhịp cầu đưa yêu thương vượt qua những cung đường Tây Nguyên."
        imageUrl={MEDIA_ASSETS.heroSpring}
        centered
      />

      {/* Open letter */}
      <section className="max-w-5xl mx-auto px-6 py-20">
        <div className="bg-[#F6ECDA]/75 p-8 md:p-14 rounded-[16px] border border-[#E6D7BC] shadow-[0_6px_24px_rgba(36,23,20,0.05)]">
          <p className="text-xs tracking-[0.2em] uppercase text-[#7A1622] font-medium mb-3">
            Thư ngỏ đồng hành
          </p>
          <h2 className="font-serif text-3xl md:text-4xl font-semibold text-[#231A17] mb-6">
            Kính gửi quý Doanh nghiệp, Tổ chức và Mạnh thường quân,
          </h2>
          <div className="space-y-4 text-base leading-[1.85] text-[#3F342F] max-w-3xl">
            <p>
              Một mùa xuân mới đang gõ cửa trên từng nẻo đường Tây Nguyên. Tại Làng Châu, xã Chư Krey, tỉnh Gia Lai, vẫn còn nhiều hộ gia đình lớn tuổi và những em nhỏ mong chờ một cái Tết ấm áp hơn với gạo mới, áo lành và niềm vui sum vầy.
            </p>
            <p>
              Câu lạc bộ Tình nguyện Những Người Bạn trân trọng gửi lời mời đồng hành cùng chương trình <strong>Xuân Yêu Thương 2027 – Chở Xuân về Làng Châu</strong>, dự kiến diễn ra từ ngày <strong>26 đến 28/01/2026</strong>. Chúng tôi cam kết toàn bộ nguồn lực tài trợ được tiếp nhận, ghi nhận công khai, phân bổ đúng mục tiêu và trao tận tay bà con địa phương.
            </p>
            <p className="font-serif italic text-lg text-[#7A1622] pt-2">
              Trân trọng tri ân và kính chúc quý đơn vị một năm mới an khang, thịnh vượng.
            </p>
          </div>
          <p className="mt-6 text-sm font-semibold text-[#231A17]">
            Ban Chủ nhiệm CLB Tình nguyện Những Người Bạn
          </p>
        </div>
      </section>

      {/* Forms of support */}
      <section className="max-w-6xl mx-auto px-6 pb-20">
        <div className="mb-12">
          <p className="text-xs tracking-[0.18em] uppercase text-[#7A1622] font-medium mb-2">
            Hình thức hỗ trợ
          </p>
          <h2 className="font-serif text-3xl font-semibold text-[#231A17]">
            Nhiều cách để cùng nhau sẻ chia
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {SUPPORT_FORMS.map((form) => (
            <div key={form.index} className="border-t border-[#C99A2E] pt-5">
              <p className="text-xs tracking-widest text-[#7A1622] font-medium mb-2">
                {form.index}.
              </p>
              <h3 className="font-serif text-xl font-semibold text-[#231A17] mb-2">
                {form.title}
              </h3>
              <p className="text-sm leading-relaxed text-[#4F433D]">{form.detail}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-6">
        <BrocadeDivider />
      </div>

      {/* Sponsor Tiers */}
      <section className="max-w-6xl mx-auto px-6 py-20 space-y-16">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-xs tracking-[0.18em] uppercase text-[#7A1622] font-medium mb-3">
            Danh sách tri ân
          </p>
          <h2 className="font-serif text-3xl md:text-4xl font-semibold text-[#231A17]">
            Các đơn vị đồng hành &amp; tài trợ 2027
          </h2>
        </div>

        {TIER_ORDER.map((tier) => {
          const items = grouped[tier];
          if (!items.length) return null;
          const meta = SPONSOR_TIER_LABELS[tier];
          const isTop = tier === 'kim_cuong';
          const isGold = tier === 'vang';

          return (
            <div key={tier} className="space-y-6">
              <div className="text-center border-b border-[#E2D5C3] pb-4">
                <h3 className="font-serif text-2xl font-semibold text-[#7A1622]">
                  {meta.label}
                </h3>
                <p className="text-sm text-[#6A5D56] mt-1">{meta.subtitle}</p>
              </div>

              <div
                className={`grid gap-6 ${
                  isTop
                    ? 'grid-cols-1 md:grid-cols-2'
                    : isGold
                      ? 'grid-cols-1 md:grid-cols-3'
                      : 'grid-cols-1 sm:grid-cols-2 md:grid-cols-3'
                }`}
              >
                {items.map((sp) => {
                  const safeLink = sp.website ? sanitizeExternalUrl(sp.website) : '#';
                  const hasLink = safeLink !== '#';
                  return (
                    <article
                      key={sp.id}
                      className={`card-soft p-7 ${
                        isTop
                          ? 'border-[#D9A441]/75 bg-[#FAF5EA]'
                          : 'bg-[#FFFDF8]'
                      }`}
                    >
                      <div className="flex items-start gap-4">
                        <div
                          className={`shrink-0 rounded-[12px] flex items-center justify-center font-serif font-bold tracking-wider ${
                            isTop
                              ? 'w-16 h-16 bg-[#8F1725] text-[#EED08E] text-xl'
                              : isGold
                                ? 'w-14 h-14 bg-[#F6ECDA] text-[#8F1725] text-lg border border-[#D9A441]/50'
                                : 'w-12 h-12 bg-[#F6ECDA] text-[#453933] text-sm'
                          }`}
                        >
                          {sp.monogram}
                        </div>
                        <div className="min-w-0">
                          <h4 className="font-serif text-lg font-semibold text-[#231A17] leading-snug">
                            {hasLink ? (
                              <a
                                href={safeLink}
                                target="_blank"
                                rel="noreferrer"
                                className="hover:text-[#7A1622] transition-colors"
                              >
                                {sp.name}
                              </a>
                            ) : (
                              sp.name
                            )}
                          </h4>
                          <p className="text-sm text-[#5B4D46] mt-2 leading-relaxed">
                            {sp.contribution}
                          </p>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          );
        })}
      </section>

      {/* Direct contact */}
      <section className="max-w-6xl mx-auto px-6 pb-8">
        <div className="bg-[#8F1725] text-[#FFF8EC] p-8 md:p-12 rounded-[18px] shadow-[0_12px_32px_rgba(143,23,37,0.2)] grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-7 space-y-3">
            <p className="text-xs tracking-[0.18em] uppercase text-[#E5C773]">
              Kết nối tài trợ &amp; đồng hành
            </p>
            <h2 className="font-serif text-2xl md:text-3xl font-semibold">
              Liên hệ trực tiếp Ban Chủ nhiệm chương trình
            </h2>
            <p className="text-sm md:text-base text-[#F3ECE1]/85 leading-relaxed">
              Chúng tôi luôn trân trọng mọi sự quan tâm và sẵn sàng gửi hồ sơ chương trình chi tiết đến quý doanh nghiệp, tổ chức và cá nhân.
            </p>
          </div>
          <div className="md:col-span-5 space-y-3 text-sm">
            <p className="flex items-center gap-3">
              <Mail className="w-4 h-4 text-[#E5C773] shrink-0" />
              <a href="mailto:xuanyeuthuong@clbnhunguoiban.io.vn" className="hover:underline">
                xuanyeuthuong@clbnhunguoiban.io.vn
              </a>
            </p>
            <p className="flex items-center gap-3">
              <Phone className="w-4 h-4 text-[#E5C773] shrink-0" />
              <span>0935 202 701 (Trưởng Ban Chủ nhiệm – Ngô Bảo Nguyên)</span>
            </p>
            <p className="flex items-center gap-3">
              <Globe className="w-4 h-4 text-[#E5C773] shrink-0" />
              <span>xuanyeuthuong2027.clbnhunguoiban.io.vn</span>
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
