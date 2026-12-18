import React from 'react';
import { Menu, X } from 'lucide-react';
import type { PageRoute } from '../types/campaign';

interface HeaderProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute) => void;
}

export const NAV_ITEMS: Array<{ id: PageRoute; label: string }> = [
  { id: 'home', label: 'Trang chủ' },
  { id: 'about', label: 'Giới thiệu' },
  { id: 'activities', label: 'Hoạt động' },
  { id: 'volunteers', label: 'Tình nguyện viên' },
  { id: 'partners', label: 'Đồng hành' },
  { id: 'map', label: 'Hành trình' },
  { id: 'gallery', label: 'Thư viện' },
  { id: 'reflections', label: 'Cảm nghĩ' },
  { id: 'news', label: 'Tin tức' },
  { id: 'brand', label: 'Nhận diện' },
];

export function Header({ currentPage, onNavigate }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);

  const isHomeHero = currentPage === 'home' && !scrolled && !mobileOpen;

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNav = (page: PageRoute) => {
    onNavigate(page);
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header
      className={`${
        currentPage === 'home' ? 'fixed top-0 inset-x-0' : 'sticky top-0'
      } z-40 transition-all duration-300 ${
        isHomeHero
          ? 'bg-gradient-to-b from-[#6B0F1A]/90 via-[#8F1725]/70 to-transparent border-b border-transparent'
          : 'bg-[#8F1725]/98 backdrop-blur-md border-b border-[#D9A441]/30 shadow-[0_4px_20px_rgba(82,12,21,0.24)]'
      }`}
    >
      <div
        className={`max-w-[1600px] mx-auto px-4 lg:px-8 xl:px-10 flex items-center justify-between gap-4 transition-all duration-300 ${
          scrolled ? 'h-[60px]' : 'h-[72px]'
        }`}
      >
        {/* Zone 1: Brand lockup with exact uploaded circular logo & two-line title */}
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="flex items-center gap-2.5 text-left whitespace-nowrap shrink-0 group"
          aria-label="Trang chủ Xuân Yêu Thương 2027 – CLB Tình nguyện Những Người Bạn"
        >
          <img
            src="/assets/aistudio/LOGO__2__c02c105b.png"
            alt="Logo CLB Tình nguyện Những Người Bạn"
            className="w-9 h-9 rounded-full object-contain shrink-0 bg-white ring-1 ring-[#EED08E]/65 transition-transform duration-200 group-hover:scale-105"
          />
          <span className="flex flex-col leading-tight">
            <span className="font-serif text-[16px] xl:text-[16.5px] font-semibold tracking-tight whitespace-nowrap text-[#FFFFFF]">
              Xuân Yêu Thương 2027
            </span>
            <span className="text-[10px] xl:text-[10.5px] font-medium whitespace-nowrap tracking-wide text-[#EED08E]">
              CLB Tình nguyện Những Người Bạn
            </span>
          </span>
        </button>

        {/* Zone 2: All 9 navigation tabs spread evenly toward the left for balanced spacing */}
        <nav
          aria-label="Điều hướng chính"
          className="hidden lg:flex flex-1 items-center justify-between lg:ml-10 xl:ml-14 gap-3 xl:gap-5"
        >
          {NAV_ITEMS.map((item) => {
            const active = currentPage === item.id;
            const isPartnerCta = item.id === 'partners';

            if (isPartnerCta) {
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNav(item.id)}
                  className={`btn-press px-3.5 xl:px-4.5 py-2 text-[12px] xl:text-[13px] font-semibold whitespace-nowrap shrink-0 rounded-[10px] ${
                    active
                      ? 'bg-[#EED08E] text-[#3B0910] shadow-sm'
                      : 'bg-[#D9A441] text-[#3B0910] hover:bg-[#EED08E] shadow-sm'
                  }`}
                  aria-current={active ? 'page' : undefined}
                >
                  {item.label}
                </button>
              );
            }

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`relative py-1 text-[12px] xl:text-[13px] font-medium whitespace-nowrap shrink-0 transition-colors ${
                  active
                    ? 'text-[#EED08E]'
                    : 'text-[#FFFFFF]/92 hover:text-[#EED08E]'
                }`}
                aria-current={active ? 'page' : undefined}
              >
                {item.label}
                <span
                  className={`absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[#EED08E] transition-transform duration-200 origin-left ${
                    active ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* Mobile menu toggle only (Admin button stays hidden) */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="btn-press lg:hidden p-2 -mr-1 min-h-[44px] min-w-[44px] flex items-center justify-center shrink-0 rounded-[10px] text-[#FFFFFF] hover:text-[#EED08E] hover:bg-[#FFFFFF]/10"
          aria-label={mobileOpen ? 'Đóng menu điều hướng' : 'Mở menu điều hướng'}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile / Tablet Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Menu điều hướng trên di động"
          className="lg:hidden bg-[#7A1320] border-t border-[#D9A441]/30 px-5 py-4 shadow-lg"
        >
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5">
            {NAV_ITEMS.map((item) => {
              const active = currentPage === item.id;
              const isPartnerCta = item.id === 'partners';
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNav(item.id)}
                  className={`btn-press text-left px-3.5 py-2.5 text-sm font-semibold rounded-[10px] ${
                    active
                      ? 'bg-[#D9A441] text-[#3B0910]'
                      : isPartnerCta
                        ? 'bg-[#D9A441]/25 text-[#EED08E] hover:bg-[#D9A441]/40'
                        : 'text-[#FFFFFF] hover:bg-[#FFFFFF]/10'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}
