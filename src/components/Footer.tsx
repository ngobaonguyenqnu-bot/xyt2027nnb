import type { PageRoute } from '../types/campaign';
import { useCampaign } from '../context/CampaignContext';
import { BrocadeDivider } from './CampaignVisuals';

interface FooterProps {
  onNavigate: (page: PageRoute) => void;
  flushTop?: boolean;
}

export function Footer({ onNavigate, flushTop = false }: FooterProps) {
  const { sponsors, dataSyncedFromCloud } = useCampaign();
  const topSponsors = dataSyncedFromCloud ? sponsors.slice(0, 4) : [];

  const go = (page: PageRoute) => {
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className={`bg-[#520C15] text-[#F6ECDA] ${flushTop ? 'mt-0 border-t border-[#EED08E]/20' : 'mt-20'}`}>
      <div className="max-w-7xl mx-auto px-6 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12">
          {/* Brand column */}
          <div className="md:col-span-4 space-y-4">
            <div className="flex items-center gap-2.5">
              <img
                src="/assets/aistudio/LOGO__2__c02c105b.png"
                alt="Logo CLB Tình nguyện Những Người Bạn"
                className="w-10 h-10 rounded-full object-contain shrink-0 bg-white ring-1 ring-[#FBF8F3]/25"
              />
              <div>
                <p className="font-serif text-xl font-semibold text-[#FBF8F3]">
                  Xuân Yêu Thương 2027
                </p>
                <p className="text-xs tracking-[0.16em] uppercase text-[#E5C773]">
                  Chở Xuân về Làng Châu
                </p>
              </div>
            </div>
            <p className="text-sm text-[#F3ECE1]/80 leading-relaxed max-w-sm">
              Chương trình thiện nguyện thường niên do Câu lạc bộ Tình nguyện Những Người Bạn tổ chức, mang hơi ấm Tết cổ truyền đến người dân và trẻ em tại Làng Châu, xã Chư Krey, tỉnh Gia Lai.
            </p>
          </div>

          {/* Quick links */}
          <div className="md:col-span-3 space-y-3">
            <h2 className="font-serif text-base font-medium text-[#E5C773]">
              Khám phá chương trình
            </h2>
            <ul className="flex flex-col items-start gap-y-2 text-sm text-[#F3ECE1]/80">
              <li>
                <button type="button" onClick={() => go('about')} className="hover:text-[#FBF8F3] transition-colors">
                  Giới thiệu
                </button>
              </li>
              <li>
                <button type="button" onClick={() => go('activities')} className="hover:text-[#FBF8F3] transition-colors">
                  Hoạt động
                </button>
              </li>
              <li>
                <button type="button" onClick={() => go('volunteers')} className="hover:text-[#FBF8F3] transition-colors">
                  Tình nguyện viên
                </button>
              </li>
              <li>
                <button type="button" onClick={() => go('partners')} className="hover:text-[#FBF8F3] transition-colors">
                  Đồng hành
                </button>
              </li>
              <li>
                <button type="button" onClick={() => go('map')} className="hover:text-[#FBF8F3] transition-colors">
                  Hành trình
                </button>
              </li>
              <li>
                <button type="button" onClick={() => go('gallery')} className="hover:text-[#FBF8F3] transition-colors">
                  Thư viện
                </button>
              </li>
              <li>
                <button type="button" onClick={() => go('reflections')} className="hover:text-[#FBF8F3] transition-colors">
                  Cảm nghĩ
                </button>
              </li>
              <li>
                <button type="button" onClick={() => go('news')} className="hover:text-[#FBF8F3] transition-colors">
                  Tin tức
                </button>
              </li>
              <li>
                <button type="button" onClick={() => go('brand')} className="hover:text-[#FBF8F3] transition-colors">
                  Bộ nhận diện thương hiệu
                </button>
              </li>

            </ul>
          </div>

          {/* Contact & Social */}
          <div className="md:col-span-5 space-y-3">
            <h2 className="font-serif text-base font-medium text-[#E5C773]">
              Thông tin liên hệ &amp; kết nối
            </h2>
            <div className="space-y-1.5 text-sm text-[#F3ECE1]/85 leading-relaxed">
              <p>Đơn vị tổ chức: CLB Tình nguyện Những Người Bạn</p>
              <p>Địa điểm thực hiện: Làng Châu, xã Chư Krey, tỉnh Gia Lai</p>
              <p>
                Email:{' '}
                <a
                  href="mailto:xuanyeuthuong@clbnhunguoiban.io.vn"
                  className="underline decoration-[#E5C773]/60 hover:text-[#E5C773]"
                >
                  xuanyeuthuong@clbnhunguoiban.io.vn
                </a>
              </p>
              <p>
                Website:{' '}
                <a
                  href="https://xuanyeuthuong2027.clbnhunguoiban.io.vn"
                  target="_blank"
                  rel="noreferrer"
                  className="underline decoration-[#E5C773]/60 hover:text-[#E5C773]"
                >
                  xuanyeuthuong2027.clbnhunguoiban.io.vn
                </a>
              </p>
            </div>
            <div className="pt-2 flex flex-wrap gap-x-5 gap-y-2 text-xs text-[#E5C773]">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                className="hover:underline"
              >
                Fanpage Những Người Bạn
              </a>
              <span aria-hidden="true" className="text-[#E5C773]/40">·</span>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                className="hover:underline"
              >
                YouTube Tư liệu
              </a>
              <span aria-hidden="true" className="text-[#E5C773]/40">·</span>
              <a
                href="https://tiktok.com"
                target="_blank"
                rel="noreferrer"
                className="hover:underline"
              >
                TikTok Hành trình
              </a>
            </div>
          </div>
        </div>

        {/* Highlighted partners strip */}
        {topSponsors.length > 0 && (
          <div className="border-t border-[#F3ECE1]/15 py-6 flex flex-col md:flex-row md:items-center gap-4 md:gap-8">
            <span className="text-xs tracking-[0.16em] uppercase text-[#E5C773] shrink-0">
              Đơn vị đồng hành tiêu biểu
            </span>
            <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs text-[#F3ECE1]/80">
              {topSponsors.map((sp) => (
                <span key={sp.id}>{sp.name}</span>
              ))}
            </div>
          </div>
        )}

        <BrocadeDivider tone="dark" className="my-4" />

        <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#F3ECE1]/65">
          <p>© 2027 Xuân Yêu Thương – CLB Tình nguyện Những Người Bạn. Mọi quyền được bảo lưu.</p>
          <p>Làng Châu · Xã Chư Krey · Gia Lai</p>
        </div>
      </div>
    </footer>
  );
}
