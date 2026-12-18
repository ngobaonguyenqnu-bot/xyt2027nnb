import { useEffect, useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { ABOUT_VALUES, MEDIA_ASSETS } from '../data/seedData';
import type { PageRoute } from '../types/campaign';
import { BrocadeDivider, PageHeroBanner, SafeImage } from '../components/CampaignVisuals';

interface AboutPageProps {
  onNavigate: (page: PageRoute) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  const pageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = pageRef.current;
    if (!root) return;

    const items = root.querySelectorAll<HTMLElement>('[data-reveal]');
    if (!('IntersectionObserver' in window)) {
      items.forEach((item) => item.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -48px 0px' });

    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  const go = (p: PageRoute) => {
    onNavigate(p);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div>
      <PageHeroBanner
        kicker="Giới thiệu chương trình"
        title="Chở Xuân về Làng Châu"
        subtitle="Mỗi mùa xuân đi qua là một lần chúng tôi chọn lên đường, để những điều tử tế của tuổi trẻ chạm đến những vùng đất bình yên còn nhiều khó khăn."
        imageUrl={MEDIA_ASSETS.chuKreyLandscape}
        centered
      />

      {/* Storytelling opening */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div data-reveal className="lg:col-span-7 space-y-6 text-justify text-base md:text-[17px] leading-[1.85] text-[#3F342F]">
            <p className="text-left text-base md:text-lg tracking-[0.18em] uppercase text-[#7A1622] font-medium">
              Câu chuyện hình thành
            </p>
            <h2 className="text-left font-serif text-3xl md:text-4xl font-semibold text-[#231A17] leading-tight">
              Từ những trái tim nhỏ, viết nên hành trình lớn
            </h2>
            <p>
              Xuất phát từ tinh thần sẻ chia và trách nhiệm với cộng đồng, <strong className="font-semibold text-[#8F1725]">Xuân Yêu Thương là chương trình thiện nguyện thường niên do Câu lạc bộ Tình nguyện Những Người Bạn tổ chức</strong>, được duy trì qua nhiều năm như một hành trình mang mùa xuân đến với những hoàn cảnh còn nhiều khó khăn.
            </p>
            <p>
              Với tâm niệm <strong className="font-semibold text-[#8F1725]">“Nhìn bằng mắt, lắng nghe bằng trái tim và hành động bằng đôi bàn tay nhân ái”</strong>, mỗi hành trình là dịp để những người trẻ nhìn thấy những điều còn thiếu thốn, lắng nghe những câu chuyện đời thường và thấu hiểu những mong mỏi của cộng đồng. Từ sự thấu cảm ấy, những tấm lòng được kết nối, những bàn tay cùng chung sức và những hành động thiết thực được trao đi bằng tất cả sự chân thành.
            </p>
            <p>
              Mỗi dịp Tết đến, các thành viên CLB lại cùng nhau chuẩn bị hành trang, kết nối những tấm lòng nhân ái và lên đường đến với những vùng đất còn nhiều gian khó. Qua từng năm, chương trình không chỉ mang theo những phần quà ý nghĩa mà còn vun đắp tình đoàn kết, lan tỏa tinh thần tình nguyện và viết tiếp những câu chuyện đẹp về lòng nhân ái.
            </p>
            <p>
              Đến năm 2027, hành trình ấy tiếp tục được viết nên với chủ đề <strong className="font-semibold text-[#8F1725]">“Chở Xuân về Làng Châu”</strong>, mang yêu thương và hơi ấm mùa xuân đến với bà con và các em nhỏ tại Làng Châu, xã Chư Krey, tỉnh Gia Lai.
            </p>
          </div>

          <aside data-reveal className="lg:col-span-5 space-y-6">
            <figure>
              <div className="group aspect-[4/3] overflow-hidden rounded-[12px] bg-[#EBE4D7] border border-[#E6D7BC]/70 shadow-[0_6px_20px_rgba(36,23,20,0.06)]">
                <SafeImage
                  src={MEDIA_ASSETS.giftConvoy}
                  alt="Đoàn tình nguyện trên đường mang quà Tết về Làng Châu"
                  className="w-full h-full object-cover rounded-[12px] transition-transform duration-500 group-hover:scale-105"
                />
              </div>
            </figure>

            <dl className="border-t border-[#E2D5C3] divide-y divide-[#E2D5C3] text-sm">
              <div className="py-3.5 flex justify-between gap-4">
                <dt className="text-[#6A5D56]">Đơn vị tổ chức</dt>
                <dd className="font-medium text-[#231A17] text-right">CLB Tình nguyện Những Người Bạn</dd>
              </div>
              <div className="py-3.5 flex justify-between gap-4">
                <dt className="text-[#6A5D56]">Địa điểm dừng chân</dt>
                <dd className="font-medium text-[#231A17] text-right">Làng Châu, xã Chư Krey, Gia Lai</dd>
              </div>
              <div className="py-3.5 flex justify-between gap-4">
                <dt className="text-[#6A5D56]">Thời gian thực hiện</dt>
                <dd className="font-medium text-[#231A17] text-right">26 – 28/01/2027</dd>
              </div>
              <div className="py-3.5 flex justify-between gap-4">
                <dt className="text-[#6A5D56]">Cộng đồng thụ hưởng</dt>
                <dd className="font-medium text-[#231A17] text-right">150 hộ dân &amp; 170+ trẻ em</dd>
              </div>
            </dl>
          </aside>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-6">
        <BrocadeDivider />
      </div>

      {/* Why Lang Chau */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div data-reveal className="lg:col-span-6 order-2 lg:order-1">
            <div className="group aspect-[16/10] overflow-hidden rounded-[14px] bg-[#EBE4D7] border border-[#E6D7BC]/70 shadow-[0_6px_20px_rgba(36,23,20,0.06)]">
              <SafeImage
                src={MEDIA_ASSETS.banhChung}
                alt="Gói bánh chưng xanh cùng bà con Làng Châu"
                className="w-full h-full object-cover rounded-[14px] transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <p className="font-serif italic text-xs text-[#6A5D56] mt-2.5">
            </p>
          </div>
          <div data-reveal className="lg:col-span-6 order-1 lg:order-2 space-y-5">
            <p className="text-base md:text-lg tracking-[0.18em] uppercase text-[#244F38] font-medium">
              Vì sao là Làng Châu?
            </p>
            <h2 className="font-serif text-3xl md:text-4xl font-semibold text-[#231A17] leading-tight">
              Một buôn làng bình yên nép mình giữa núi rừng xã Chư Krey
            </h2>
            <p className="text-base text-justify leading-[1.8] text-[#453933]">
              Làng Châu nằm giữa không gian núi rừng của xã Chư Krey, tỉnh Gia Lai, là nơi cộng đồng người Ba Na gìn giữ nếp sống và những nét văn hóa truyền thống đặc sắc. Dẫu cuộc sống nơi đây vẫn còn không ít khó khăn, nhất là khi mùa đông vùng cao mang theo những đợt lạnh, bà con vẫn luôn giữ sự chân tình, mộc mạc và tinh thần gắn bó trong cộng đồng.
            </p>
            <p className="text-base text-justify leading-[1.8] text-[#453933]">
              Qua chuyến khảo sát tiền trạm, chúng tôi hiểu hơn những nhu cầu thiết thực của địa phương và mong muốn góp một phần nhỏ để mùa Tết thêm đủ đầy, ấm áp. Điều đọng lại trong mỗi thành viên không chỉ là những điều mắt thấy, tai nghe, mà còn là nụ cười thân thiện, sự hiếu khách và tình cảm cộng đồng được gìn giữ dưới mái Nhà rông. Chính những kết nối chân thành ấy đã thôi thúc hành trình “Chở Xuân về Làng Châu” được tiếp nối bằng những việc làm cụ thể và sẻ chia thiết thực.
            </p>
          </div>
        </div>
      </section>

      {/* Values 01 - 04 */}
      <section className="bg-[#F3ECE1] py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div data-reveal className="max-w-2xl mb-14">
            <p className="text-base md:text-lg tracking-[0.18em] uppercase text-[#7A1622] font-medium mb-3">
              Giá trị nhân văn
            </p>
            <h2 className="font-serif text-3xl md:text-4xl font-semibold text-[#231A17]">
              Bốn điều chúng tôi luôn giữ vững trên mỗi chặng đường
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-14 gap-y-12">
            {ABOUT_VALUES.map((val) => (
              <div data-reveal key={val.index} className="group rounded-2xl border border-[#E7D9C5] border-t-2 border-t-[#CBBBA5] bg-[#FFFDF8] p-6 pt-5 shadow-sm transition-all duration-300 ease-out hover:-translate-y-1 hover:border-[#D9A441] hover:border-t-[#8F1725] hover:bg-white hover:shadow-[0_14px_32px_rgba(82,12,21,0.10)]">
                <p className="font-serif text-sm text-[#7A1622] tracking-widest mb-2 transition-colors duration-300 group-hover:text-[#8F1725]">
                  {val.index}.
                </p>
                <h3 className="font-serif text-2xl font-semibold text-[#231A17] mb-3 transition-colors duration-300 group-hover:text-[#8F1725]">
                  {val.title}
                </h3>
                <p className="text-sm md:text-base leading-relaxed text-justify text-[#4F433D]">
                  {val.description}
                </p>
              </div>
            ))}
          </div>

          <div data-reveal className="mt-16 pt-10 border-t border-[#D7C9B6] flex flex-wrap items-center justify-between gap-6">
            <div>
              <h3 className="font-serif text-2xl text-[#231A17]">
                Sẵn sàng dõi theo tuyến đường đến Làng Châu?
              </h3>
              <p className="text-sm text-[#6A5D56] mt-1">
                Xem bản đồ hành trình và từng điểm dừng chân của đoàn tình nguyện.
              </p>
            </div>
            <button
              type="button"
              onClick={() => go('map')}
              className="btn-primary text-sm"
            >
              Xem bản đồ hành trình
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
