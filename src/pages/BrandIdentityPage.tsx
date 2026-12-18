import React from 'react';
import { ArrowDownToLine, Check, Circle, Flower2, Heart, Palette, Sparkles, Type } from 'lucide-react';

const COLORS = [
  { name: 'Đỏ son chủ đạo', hex: '#8F1725', use: 'Màu nhận diện chính, tiêu đề nổi bật, nền nhấn.' },
  { name: 'Đỏ trầm', hex: '#520C15', use: 'Nền sâu, tạo chiều sâu và cảm giác trang trọng.' },
  { name: 'Vàng champagne', hex: '#EED08E', use: 'Điểm nhấn, đường viền, chi tiết trang trí.' },
  { name: 'Vàng đất', hex: '#D9A441', use: 'Màu bổ trợ cho biểu tượng và điểm nhấn.' },
  { name: 'Kem ấm', hex: '#FFF8EC', use: 'Nền sáng chủ đạo, tạo cảm giác gần gũi.' },
  { name: 'Nâu chữ', hex: '#241714', use: 'Màu văn bản chính trên nền sáng.' },
];

const PRINCIPLES = [
  { number: '01', title: 'Ấm áp', description: 'Gợi không khí Tết, sự sum vầy và tình người qua sắc đỏ, vàng và nền kem.' },
  { number: '02', title: 'Gắn kết', description: 'Kết nối tinh thần sẻ chia của tình nguyện viên với cộng đồng Làng Châu.' },
  { number: '03', title: 'Tôn trọng bản sắc', description: 'Chắt lọc cảm hứng văn hóa Tây Nguyên bằng họa tiết tinh tế, không lạm dụng trang trí.' },
];

const applications = [
  { title: 'Ấn phẩm truyền thông', detail: 'Poster, thư mời, bài đăng mạng xã hội và khung ảnh chương trình.', style: 'bg-[#8F1725] text-[#FFF8EC]' },
  { title: 'Tài liệu đối ngoại', detail: 'Thư ngỏ, hồ sơ tài trợ, giấy chứng nhận và văn bản chương trình.', style: 'bg-[#FFF8EC] text-[#241714] border border-[#E8DCC8]' },
  { title: 'Không gian sự kiện', detail: 'Backdrop, bảng tên, khu vực check-in và vật phẩm nhận diện.', style: 'bg-[#520C15] text-[#EED08E]' },
];

export function BrandIdentityPage() {
  return (
    <div className="min-h-screen bg-[#FFF8EC] text-[#241714]">
      <section className="relative isolate overflow-hidden bg-[#520C15] px-6 pb-20 pt-28 text-[#FFF8EC] md:pb-28 md:pt-36">
        <div className="pointer-events-none absolute -right-24 -top-28 h-[430px] w-[430px] rounded-full border border-[#EED08E]/20" />
        <div className="pointer-events-none absolute -right-12 -top-16 h-[300px] w-[300px] rounded-full border border-[#EED08E]/15" />
        <div className="pointer-events-none absolute bottom-0 left-0 h-1 w-full bg-gradient-to-r from-transparent via-[#EED08E] to-transparent opacity-70" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.1fr_.9fr]">
          <div>
            <p className="mb-5 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[.28em] text-[#EED08E]">
              <span className="h-px w-8 bg-[#EED08E]" /> Brand guidelines · 2027
            </p>
            <h1 className="max-w-3xl font-sans text-4xl font-extrabold uppercase leading-[1.08] tracking-[-.045em] md:text-6xl">
              Bộ nhận diện
              <span className="mt-2 block text-[#EED08E]">thương hiệu</span>
            </h1>
            <p className="mt-7 max-w-xl text-sm leading-8 text-[#FFF8EC]/75 md:text-base">
              Hệ thống quy chuẩn hình ảnh và ngôn ngữ thị giác của chương trình
              <strong className="text-[#FFF8EC]"> Xuân Yêu Thương 2027</strong> – Chở Xuân về Làng Châu.
              Cùng lan tỏa một tinh thần ấm áp, chân thành và giàu bản sắc.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href="#he-mau" className="inline-flex items-center gap-2 rounded-full bg-[#EED08E] px-5 py-3 text-xs font-bold uppercase tracking-wider text-[#3B0910] transition hover:bg-[#FFF1C9]">
                Khám phá hệ nhận diện <ArrowDownToLine className="h-4 w-4" />
              </a>
              <span className="inline-flex items-center rounded-full border border-[#EED08E]/35 px-5 py-3 text-xs tracking-wider text-[#EED08E]">XUÂN YÊU THƯƠNG 2027</span>
            </div>
          </div>
          <div className="relative mx-auto flex aspect-square w-full max-w-[390px] items-center justify-center rounded-full border border-[#EED08E]/35 bg-[radial-gradient(circle,#8F1725_0%,#64101B_58%,#520C15_100%)] p-10 shadow-[0_25px_80px_rgba(0,0,0,.25)]">
            <div className="absolute inset-5 rounded-full border border-dashed border-[#EED08E]/30" />
            <div className="absolute inset-10 rounded-full border border-[#EED08E]/20" />
            <div className="relative flex flex-col items-center text-center">
              <img src="/assets/aistudio/LOGO__2__c02c105b.png" alt="Logo CLB Tình nguyện Những Người Bạn" className="mb-5 h-24 w-24 rounded-full bg-white object-contain p-1 shadow-xl md:h-28 md:w-28" />
              <span className="font-serif text-2xl font-bold tracking-wide text-[#FFF8EC] md:text-3xl">XUÂN YÊU THƯƠNG</span>
              <span className="mt-2 text-xs font-semibold tracking-[.3em] text-[#EED08E]">2027</span>
              <span className="mt-5 text-[10px] uppercase tracking-[.2em] text-[#FFF8EC]/65">Chở Xuân về Làng Châu</span>
            </div>
            <Flower2 className="absolute right-12 top-12 h-7 w-7 text-[#EED08E]/65" />
            <Sparkles className="absolute bottom-14 left-12 h-6 w-6 text-[#EED08E]/65" />
          </div>
        </div>
      </section>

      <section className="px-6 py-20 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[.7fr_1.3fr]">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[.24em] text-[#A77C38]">01 / Tinh thần thương hiệu</p>
            <h2 className="mt-4 font-sans text-3xl font-extrabold uppercase leading-tight tracking-[-.04em] text-[#520C15] md:text-4xl">Một mùa xuân<br />trao yêu thương</h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            {PRINCIPLES.map((item) => (
              <article key={item.number} className="border-t-2 border-[#D9A441] bg-white/65 p-5">
                <span className="font-serif text-3xl text-[#D9A441]">{item.number}</span>
                <h3 className="mt-5 text-lg font-bold text-[#8F1725]">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-[#695A52]">{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="he-mau" className="bg-[#F3EBDD] px-6 py-20 md:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[.24em] text-[#A77C38]">02 / Color system</p>
              <h2 className="mt-3 text-3xl font-extrabold uppercase tracking-[-.04em] text-[#520C15] md:text-4xl">Hệ màu thương hiệu</h2>
            </div>
            <p className="max-w-md text-sm leading-7 text-[#695A52]">Bảng màu lấy cảm hứng từ sắc đỏ ngày Tết, ánh vàng ấm và chất liệu tự nhiên của vùng đất đại ngàn.</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {COLORS.map((color, index) => (
              <article key={color.hex} className="overflow-hidden rounded-2xl border border-[#E2D5C1] bg-[#FFFDF8] shadow-[0_8px_24px_rgba(64,35,25,.04)]">
                <div className="h-28 md:h-36" style={{ backgroundColor: color.hex }} />
                <div className="p-5">
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="font-bold text-[#35241F]">{color.name}</h3>
                    <code className="rounded bg-[#F3EBDD] px-2 py-1 text-xs font-semibold text-[#6B4D35]">{color.hex}</code>
                  </div>
                  <p className="mt-2 text-xs leading-6 text-[#78675D]">{color.use}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-20 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[.24em] text-[#A77C38]">03 / Typography</p>
            <h2 className="mt-3 text-3xl font-extrabold uppercase tracking-[-.04em] text-[#520C15] md:text-4xl">Ngôn ngữ chữ</h2>
            <p className="mt-4 max-w-lg text-sm leading-7 text-[#695A52]">Ưu tiên kiểu chữ sans-serif rõ ràng, hiện đại cho tiêu đề và nội dung; có thể phối serif ở các trích dẫn hoặc chi tiết mang tính cảm xúc.</p>
          </div>
          <div className="space-y-4">
            <div className="rounded-2xl bg-[#520C15] p-7 text-[#FFF8EC] md:p-9">
              <div className="mb-6 flex items-center gap-2 text-[10px] uppercase tracking-[.2em] text-[#EED08E]"><Type className="h-4 w-4" /> Display / Heading</div>
              <p className="text-3xl font-extrabold uppercase leading-tight tracking-[-.04em] md:text-5xl">Chở Xuân<br /><span className="text-[#EED08E]">về Làng Châu</span></p>
              <p className="mt-5 text-xs text-[#FFF8EC]/55">Sans-serif · ExtraBold · Uppercase / Tight tracking</p>
            </div>
            <div className="rounded-2xl border border-[#E8DCC8] bg-white p-7">
              <p className="font-serif text-2xl italic leading-relaxed text-[#695A52]">“Mỗi sẻ chia nhỏ bé đều có thể làm nên một mùa xuân ấm áp.”</p>
              <p className="mt-4 text-[10px] uppercase tracking-[.2em] text-[#A77C38]">Serif · Quote / Editorial accent</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#520C15] px-6 py-20 text-[#FFF8EC] md:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10">
            <p className="text-[10px] font-bold uppercase tracking-[.24em] text-[#EED08E]">04 / Graphic elements</p>
            <h2 className="mt-3 text-3xl font-extrabold uppercase tracking-[-.04em] md:text-4xl">Họa tiết & ngôn ngữ đồ họa</h2>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-[#FFF8EC]/65">Sử dụng đường viền mảnh, vòng tròn đồng tâm, ánh vàng và họa tiết gợi nhắc văn hóa bản địa ở mức tiết chế để giữ sự trang trọng.</p>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            <div className="relative flex min-h-48 items-center justify-center overflow-hidden rounded-2xl border border-[#EED08E]/30 bg-[#8F1725]">
              <div className="absolute h-36 w-36 rounded-full border border-[#EED08E]/70" /><div className="absolute h-28 w-28 rounded-full border border-dashed border-[#EED08E]/55" /><Circle className="h-12 w-12 text-[#EED08E]" />
              <span className="absolute bottom-4 text-[10px] uppercase tracking-[.2em] text-[#FFF8EC]/75">Vòng tròn kết nối</span>
            </div>
            <div className="relative flex min-h-48 items-center justify-center overflow-hidden rounded-2xl border border-[#EED08E]/30 bg-[#FFF8EC]">
              <div className="absolute inset-4 border border-[#D9A441]/70" /><div className="absolute inset-7 border border-dashed border-[#D9A441]/50" /><Flower2 className="h-12 w-12 text-[#8F1725]" />
              <span className="absolute bottom-4 text-[10px] uppercase tracking-[.2em] text-[#8F1725]">Khung viền mùa xuân</span>
            </div>
            <div className="relative flex min-h-48 items-center justify-center overflow-hidden rounded-2xl border border-[#EED08E]/30 bg-[#6B111D]">
              <div className="absolute -left-8 -top-8 h-36 w-36 rounded-full border border-[#EED08E]/50" /><div className="absolute -bottom-12 -right-5 h-40 w-40 rounded-full border border-[#EED08E]/40" /><Sparkles className="h-12 w-12 text-[#EED08E]" />
              <span className="absolute bottom-4 text-[10px] uppercase tracking-[.2em] text-[#FFF8EC]/75">Ánh sáng & hy vọng</span>
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 py-20 md:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10">
            <p className="text-[10px] font-bold uppercase tracking-[.24em] text-[#A77C38]">05 / Brand applications</p>
            <h2 className="mt-3 text-3xl font-extrabold uppercase tracking-[-.04em] text-[#520C15] md:text-4xl">Ứng dụng nhận diện</h2>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {applications.map((item, index) => (
              <article key={item.title} className={`relative flex min-h-64 flex-col justify-between overflow-hidden rounded-2xl p-7 ${item.style}`}>
                <span className="text-[10px] font-semibold uppercase tracking-[.22em] opacity-65">Application / 0{index + 1}</span>
                <div>
                  <Heart className="mb-5 h-7 w-7 text-[#D9A441]" />
                  <h3 className="text-xl font-bold">{item.title}</h3>
                  <p className="mt-3 text-sm leading-7 opacity-75">{item.detail}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-[#E8DCC8] bg-[#F3EBDD] px-6 py-14">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-5 md:flex-row md:items-center">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[.22em] text-[#A77C38]">A consistent identity</p>
            <h2 className="mt-2 text-2xl font-extrabold uppercase text-[#520C15]">Cùng giữ trọn sắc xuân yêu thương</h2>
            <p className="mt-2 text-sm text-[#695A52]">Mọi ấn phẩm cần thống nhất màu sắc, kiểu chữ, logo và tinh thần truyền thông.</p>
          </div>
          <div className="flex items-center gap-2 rounded-full border border-[#D9A441]/60 px-5 py-3 text-xs font-semibold uppercase tracking-wider text-[#8F1725]">
            <Check className="h-4 w-4" /> Quy chuẩn nhận diện 2027
          </div>
        </div>
      </section>
    </div>
  );
}
