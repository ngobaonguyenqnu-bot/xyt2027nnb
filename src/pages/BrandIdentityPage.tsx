import React from 'react';
import { ArrowDownToLine, Flower2, Sparkles } from 'lucide-react';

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

    </div>
  );
}
