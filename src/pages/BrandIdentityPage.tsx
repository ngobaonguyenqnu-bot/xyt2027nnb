import React from 'react';
import { ArrowDownToLine, Check, Circle, Flower2, Heart, Sparkles, Type } from 'lucide-react';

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
      <style>{`
        @keyframes xyt-orbit-spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        @keyframes xyt-float-a { 0%,100% { transform: translate3d(0,0,0) rotate(-9deg); } 50% { transform: translate3d(0,-15px,0) rotate(-5deg); } }
        @keyframes xyt-float-b { 0%,100% { transform: translate3d(0,0,0) rotate(8deg); } 50% { transform: translate3d(0,13px,0) rotate(12deg); } }
        @keyframes xyt-float-c { 0%,100% { transform: translate3d(0,0,0) rotate(7deg); } 50% { transform: translate3d(0,12px,0) rotate(3deg); } }
        @keyframes xyt-float-d { 0%,100% { transform: translate3d(0,0,0) rotate(-7deg); } 50% { transform: translate3d(0,-13px,0) rotate(-11deg); } }
        @keyframes xyt-core-pulse { 0%,100% { box-shadow: 0 18px 50px rgba(0,0,0,.28), 0 0 0 0 rgba(238,208,142,.18); } 50% { box-shadow: 0 22px 65px rgba(0,0,0,.38), 0 0 0 15px rgba(238,208,142,.08); } }
        @keyframes xyt-glint { 0% { transform: translateX(-160%) rotate(20deg); opacity: 0; } 25% { opacity: .75; } 55%,100% { transform: translateX(240%) rotate(20deg); opacity: 0; } }
        .xyt-orbit { animation: xyt-orbit-spin 26s linear infinite; transform-origin: center; }
        .xyt-card-a { animation: xyt-float-a 4.8s ease-in-out infinite; }
        .xyt-card-b { animation: xyt-float-b 5.4s ease-in-out infinite; }
        .xyt-card-c { animation: xyt-float-c 5.1s ease-in-out infinite; }
        .xyt-card-d { animation: xyt-float-d 4.6s ease-in-out infinite; }
        .xyt-core { animation: xyt-core-pulse 3s ease-in-out infinite; }
        .xyt-glint { animation: xyt-glint 4.2s ease-in-out infinite; }
        @media (prefers-reduced-motion: reduce) { .xyt-orbit,.xyt-card-a,.xyt-card-b,.xyt-card-c,.xyt-card-d,.xyt-core,.xyt-glint { animation: none !important; } }
      `}</style>
      <section className="relative isolate overflow-hidden bg-[#520C15] px-6 pb-20 pt-28 text-[#FFF8EC] md:pb-28 md:pt-36">
        <div className="pointer-events-none absolute -right-24 -top-28 h-[430px] w-[430px] rounded-full border border-[#EED08E]/20" />
        <div className="pointer-events-none absolute -right-12 -top-16 h-[300px] w-[300px] rounded-full border border-[#EED08E]/15" />
        <div className="pointer-events-none absolute bottom-0 left-0 h-1 w-full bg-gradient-to-r from-transparent via-[#EED08E] to-transparent opacity-70" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.1fr_.9fr]">
          <div>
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
          <div className="relative mx-auto flex aspect-square w-full max-w-[540px] items-center justify-center">
            {/* Vòng quỹ đạo trưng bày các ấn phẩm thiết kế */}
            <div className="xyt-orbit pointer-events-none absolute inset-[7%] rounded-full border-[2px] border-dashed border-[#EED08E]/65 shadow-[0_0_22px_rgba(238,208,142,.22)]" />
            <div className="pointer-events-none absolute inset-[17%] rounded-full border-2 border-[#EED08E]/30 shadow-[0_0_30px_rgba(238,208,142,.12)]" />

            {/* Poster chương trình */}
            <article className="xyt-card-a group absolute left-[1%] top-[13%] z-20 w-[112px] rotate-[-9deg] overflow-hidden rounded-[5px] border border-[#EED08E]/65 bg-[#FFF8EC] p-1.5 shadow-[0_14px_34px_rgba(0,0,0,.32)] transition duration-500 hover:z-30 hover:rotate-[-3deg] hover:scale-110 sm:w-[128px]">
              <div className="relative flex aspect-[3/4] flex-col items-center overflow-hidden bg-[radial-gradient(circle_at_50%_28%,#C83B37,#8F1725_55%,#520C15)] px-2 py-3 text-center">
                <span className="text-[6px] font-bold tracking-[.2em] text-[#F7DFA8] sm:text-[7px]">CLB NHỮNG NGƯỜI BẠN</span>
                <img src="/assets/aistudio/LOGO__2__c02c105b.png" alt="" className="mt-2 h-9 w-9 rounded-full border border-[#EED08E] bg-white object-contain p-0.5" />
                <span className="mt-2 font-serif text-[13px] font-black leading-[1.05] text-[#FFF8EC] sm:text-[15px]">XUÂN YÊU THƯƠNG</span>
                <span className="mt-1 text-[9px] font-bold tracking-[.28em] text-[#F2D28B]">2027</span>
                <span className="mt-2 text-[6px] font-semibold uppercase tracking-[.12em] text-[#FFF8EC]/85 sm:text-[7px]">Chở Xuân về Làng Châu</span>
                <div className="absolute -bottom-5 h-16 w-28 rounded-full border border-[#EED08E]/60" />
                <span className="absolute bottom-2 text-[6px] tracking-widest text-[#F7DFA8]">GỬI YÊU THƯƠNG</span>
              </div>
            </article>

            {/* Ấn phẩm mạng xã hội */}
            <article className="xyt-card-b group absolute right-[0%] top-[14%] z-20 w-[112px] rotate-[8deg] overflow-hidden rounded-[5px] border border-[#EED08E]/65 bg-[#FFF8EC] p-1.5 shadow-[0_14px_34px_rgba(0,0,0,.32)] transition duration-500 hover:z-30 hover:rotate-[2deg] hover:scale-110 sm:w-[128px]">
              <div className="relative flex aspect-square flex-col items-center justify-center overflow-hidden bg-[#F4E5C9] p-2 text-center">
                <div className="absolute inset-2 border border-[#A77C38]/55" />
                <span className="relative text-[6px] font-bold tracking-[.18em] text-[#8F1725]">MÙA XUÂN SẺ CHIA</span>
                <span className="relative mt-2 font-serif text-[15px] font-black leading-[1.05] text-[#8F1725] sm:text-[17px]">CHỞ XUÂN<br/>VỀ LÀNG CHÂU</span>
                <span className="relative mt-2 text-[7px] font-bold tracking-[.25em] text-[#8F1725]">2027</span>
                <Flower2 className="relative mt-2 h-5 w-5 text-[#B88738]" />
                <span className="relative mt-1 text-[6px] text-[#6C4C36]">Một hành trình của yêu thương</span>
              </div>
            </article>

            {/* Thư mời / tài liệu đối ngoại */}
            <article className="xyt-card-c group absolute bottom-[12%] left-[0%] z-20 w-[112px] rotate-[7deg] overflow-hidden rounded-[5px] border border-[#EED08E]/65 bg-[#FFF8EC] p-1.5 shadow-[0_14px_34px_rgba(0,0,0,.32)] transition duration-500 hover:z-30 hover:rotate-[1deg] hover:scale-110 sm:w-[128px]">
              <div className="relative flex aspect-[3/4] flex-col items-center overflow-hidden border border-[#D9A441]/55 bg-[#FFFCF5] px-2 py-4 text-center">
                <span className="text-[6px] font-bold uppercase tracking-[.18em] text-[#8F1725]">Trân trọng kính mời</span>
                <div className="my-3 h-px w-9 bg-[#D9A441]" />
                <span className="font-serif text-[12px] font-bold leading-tight text-[#6F1720]">XUÂN YÊU THƯƠNG</span>
                <span className="mt-1 text-[8px] font-bold tracking-[.25em] text-[#A77C38]">2027</span>
                <span className="mt-3 text-[7px] leading-relaxed text-[#6C5547]">Chở Xuân về<br/>Làng Châu</span>
                <div className="mt-3 flex h-7 w-7 items-center justify-center rounded-full border border-[#D9A441]">
                  <Flower2 className="h-4 w-4 text-[#A77C38]" />
                </div>
                <span className="mt-auto text-[6px] tracking-widest text-[#A77C38]">THƯ MỜI</span>
              </div>
            </article>

            {/* Banner / backdrop sự kiện */}
            <article className="xyt-card-d group absolute bottom-[13%] right-[0%] z-20 w-[112px] rotate-[-7deg] overflow-hidden rounded-[5px] border border-[#EED08E]/65 bg-[#FFF8EC] p-1.5 shadow-[0_14px_34px_rgba(0,0,0,.32)] transition duration-500 hover:z-30 hover:rotate-[-1deg] hover:scale-110 sm:w-[128px]">
              <div className="relative flex aspect-square flex-col items-center justify-center overflow-hidden bg-[linear-gradient(145deg,#520C15,#8F1725_58%,#B47A35)] p-2 text-center">
                <span className="text-[6px] font-semibold tracking-[.18em] text-[#F3D99D]">CHƯƠNG TRÌNH THIỆN NGUYỆN</span>
                <span className="mt-2 font-serif text-[13px] font-black leading-[1.05] text-[#FFF8EC]">XUÂN YÊU THƯƠNG</span>
                <span className="mt-1 text-[9px] font-bold tracking-[.25em] text-[#F3D99D]">2027</span>
                <span className="mt-2 text-[7px] font-semibold text-[#FFF8EC]/85">CHỞ XUÂN VỀ LÀNG CHÂU</span>
                <div className="absolute inset-2 rounded-full border border-[#F3D99D]/40" />
              </div>
            </article>

            {/* Tâm điểm nhận diện */}
            <div className="xyt-core relative z-10 flex aspect-square w-[66%] flex-col items-center justify-center rounded-full border border-[#EED08E]/45 bg-[radial-gradient(circle,#A62632_0%,#741321_58%,#520C15_100%)] p-7 text-center shadow-[0_25px_80px_rgba(0,0,0,.34)] ring-[7px] ring-[#EED08E]/[.06] sm:w-[68%]">
              <div className="xyt-orbit pointer-events-none absolute inset-3 rounded-full border-2 border-dashed border-[#EED08E]/50" />
              <div className="pointer-events-none absolute inset-6 rounded-full border border-[#EED08E]/20" />
              <img src="/assets/aistudio/LOGO__2__c02c105b.png" alt="Logo CLB Tình nguyện Những Người Bạn" className="mb-3 h-20 w-20 rounded-full bg-white object-contain p-1 shadow-xl sm:mb-4 sm:h-24 sm:w-24" />
              <span className="relative overflow-hidden font-serif text-[clamp(1rem,2.5vw,1.55rem)] font-bold tracking-wide text-[#FFF8EC]">XUÂN YÊU THƯƠNG<span className="xyt-glint pointer-events-none absolute inset-y-[-30%] left-0 w-8 bg-gradient-to-r from-transparent via-[#FFF8EC]/80 to-transparent" /></span>
              <span className="mt-1.5 text-[10px] font-semibold tracking-[.3em] text-[#EED08E] sm:text-xs">2027</span>
              <span className="mt-3 text-[8px] uppercase tracking-[.13em] text-[#FFF8EC]/75 sm:text-[9px]">Chở Xuân về Làng Châu</span>
              <span className="mt-3 text-[6px] font-semibold uppercase tracking-[.18em] text-[#EED08E]/65">Kết nối · Trái tim · Thiện nguyện</span>
            </div>
            <Flower2 className="pointer-events-none absolute right-[20%] top-[28%] z-20 h-6 w-6 text-[#EED08E]/70" />
            <Sparkles className="pointer-events-none absolute bottom-[26%] left-[20%] z-20 h-5 w-5 text-[#EED08E]/70" />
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
          <div className="mt-12">
            <div className="mb-6">
              <p className="text-[10px] font-bold uppercase tracking-[.24em] text-[#A77C38]">Ấn phẩm thực tế · 2027</p>
              <h3 className="mt-3 text-2xl font-extrabold uppercase tracking-[-.04em] text-[#520C15] md:text-3xl">Tác phẩm nhận diện chương trình</h3>
              <p className="mt-3 max-w-2xl text-sm leading-7 text-[#695A52]">Các thiết kế truyền thông chính thức được sử dụng trong hành trình Xuân Yêu Thương 2027 – Chở Xuân về Làng Châu.</p>
            </div>
            <div className="grid items-start gap-7 lg:grid-cols-[1.35fr_.65fr]">
              <figure className="overflow-hidden rounded-2xl border border-[#E2D5C1] bg-white p-2 shadow-[0_16px_45px_rgba(64,35,25,.10)]">
                <img src="/images/xyt-keyvisual-2027.webp" alt="Key visual Xuân Yêu Thương 2027 – Chở Xuân về Làng Châu" className="w-full rounded-xl object-cover" />
                <figcaption className="px-3 py-4">
                  <h4 className="font-bold text-[#520C15]">Key Visual Xuân Yêu Thương 2027</h4>
                  <p className="mt-1 text-xs leading-6 text-[#78675D]">Ấn phẩm chủ đạo, thể hiện tên chương trình, thông điệp và thời gian tổ chức.</p>
                </figcaption>
              </figure>
              <figure className="mx-auto w-full max-w-[390px] overflow-hidden rounded-2xl border border-[#E2D5C1] bg-white p-2 shadow-[0_16px_45px_rgba(64,35,25,.10)]">
                <img src="/images/cao-my-duyen.webp" alt="Poster giới thiệu tình nguyện viên Cao Mỹ Duyên" className="w-full rounded-xl object-cover" />
                <figcaption className="px-3 py-4">
                  <h4 className="font-bold text-[#520C15]">Cao Mỹ Duyên</h4>
                  <p className="mt-1 text-xs leading-6 text-[#78675D]">Poster giới thiệu gương mặt tình nguyện viên Xuân Yêu Thương 2027.</p>
                </figcaption>
              </figure>
            </div>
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
