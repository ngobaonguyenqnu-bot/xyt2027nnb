import React from 'react';
import { ChevronLeft, ChevronRight, Play, X } from 'lucide-react';
import { useCampaign } from '../context/CampaignContext';
import { GALLERY_CATEGORIES, MEDIA_ASSETS } from '../data/seedData';
import type { GalleryMedia } from '../types/campaign';
import { filterByCategory } from '../utils/campaignLogic';
import { PageHeroBanner, SafeImage } from '../components/CampaignVisuals';

export function GalleryPage() {
  const { gallery } = useCampaign();
  const [selectedCategory, setSelectedCategory] = React.useState('Tất cả');
  const [lightboxIndex, setLightboxIndex] = React.useState<number | null>(null);

  const filtered = React.useMemo(
    () => filterByCategory(gallery, selectedCategory, 'Tất cả'),
    [gallery, selectedCategory],
  );

  const activeItem: GalleryMedia | null =
    lightboxIndex !== null && filtered[lightboxIndex] ? filtered[lightboxIndex] : null;

  React.useEffect(() => {
    if (lightboxIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % filtered.length));
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + filtered.length) % filtered.length,
        );
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIndex, filtered.length]);

  const aspectClass = (aspect: GalleryMedia['aspect']) =>
    aspect === 'tall' ? 'aspect-[4/5]' : aspect === 'square' ? 'aspect-square' : 'aspect-[16/10]';

  return (
    <div>
      <PageHeroBanner
        kicker="Thư viện ký ức"
        title="Lưu giữ từng ánh mắt, nụ cười và khoảnh khắc mùa xuân"
        subtitle="Kho hình ảnh và tư liệu video chân thực ghi lại hành trình chuẩn bị, vượt đèo và sum vầy cùng người dân Làng Châu."
        imageUrl={MEDIA_ASSETS.culturalBonfire}
      />

      <section className="max-w-7xl mx-auto px-6 py-16">
        {/* Category filter bar */}
        <div
          className="flex flex-wrap items-center gap-x-2 gap-y-2 border-b border-[#E2D5C3] pb-4 mb-12"
          role="tablist"
          aria-label="Lọc thư viện hình ảnh theo danh mục"
        >
          {GALLERY_CATEGORIES.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setSelectedCategory(cat);
                  setLightboxIndex(null);
                }}
                className={`btn-press px-4 py-2 min-h-[40px] text-xs font-semibold whitespace-nowrap rounded-[10px] ${
                  active
                    ? 'bg-[#8F1725] text-[#FFF8EC] shadow-sm'
                    : 'text-[#4F433D] hover:bg-[#F6ECDA] hover:text-[#8F1725]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Masonry Gallery using balanced CSS columns */}
        {filtered.length === 0 ? (
          <div className="py-20 text-center text-[#6A5D56]">
            Chưa có hình ảnh hoặc video nào trong danh mục này.
          </div>
        ) : (
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
            {filtered.map((item, idx) => (
              <figure key={item.id} className="break-inside-avoid group card-soft p-3 bg-[#FFFFFF]">
                <button
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  aria-label={`Xem toàn màn hình: ${item.title}`}
                  className="block w-full text-left relative overflow-hidden rounded-[12px] bg-[#EBE4D7]"
                >
                  <div className={aspectClass(item.aspect)}>
                    <SafeImage
                      src={item.thumbnailUrl}
                      alt={item.title}
                      className="w-full h-full object-cover rounded-[12px] transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  {item.type === 'video' && (
                    <span className="absolute inset-0 flex items-center justify-center bg-black/30 group-hover:bg-black/40 transition-colors">
                      <span className="w-12 h-12 rounded-[12px] bg-[#FFF8EC]/95 text-[#8F1725] flex items-center justify-center shadow-sm">
                        <Play className="w-5 h-5 ml-0.5 fill-current" />
                      </span>
                    </span>
                  )}
                </button>
                <figcaption className="pt-3 px-1 pb-1">
                  <p className="text-xs text-[#6A5D56]">
                    <span>{item.category}</span>
                    {item.dateLabel && (
                      <>
                        <span className="mx-1.5" aria-hidden="true">·</span>
                        <span>{item.dateLabel}</span>
                      </>
                    )}
                    {item.type === 'video' && (
                      <>
                        <span className="mx-1.5" aria-hidden="true">·</span>
                        <span className="text-[#7A1622] font-medium">Video tư liệu</span>
                      </>
                    )}
                  </p>
                  <h3 className="font-serif text-lg font-medium text-[#231A17] mt-1">
                    {item.title}
                  </h3>
                </figcaption>
              </figure>
            ))}
          </div>
        )}
      </section>

      {/* Fullscreen Lightbox */}
      {activeItem && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          className="fixed inset-0 z-50 bg-[#1B1210]/95 text-[#FBF8F3] flex flex-col justify-between p-4 md:p-8"
        >
          <div className="flex items-center justify-between gap-4">
            <p className="text-xs tracking-[0.14em] uppercase text-[#E5C773]">
              {lightboxIndex + 1} / {filtered.length} · {activeItem.category}
            </p>
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="Đóng trình xem ảnh"
              className="btn-press p-2 rounded-[10px] text-[#FBF8F3] hover:text-[#E5C773] hover:bg-white/10"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <div className="relative flex-1 flex items-center justify-center my-4 min-h-0">
            <button
              type="button"
              onClick={() =>
                setLightboxIndex((lightboxIndex - 1 + filtered.length) % filtered.length)
              }
              aria-label="Ảnh trước"
              className="btn-press hidden sm:flex items-center justify-center w-11 h-11 rounded-[10px] bg-black/45 hover:bg-[#8F1725] text-[#FBF8F3] mr-4 shrink-0"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <div className="max-h-full max-w-5xl w-full flex flex-col items-center">
              <div className="relative w-full max-h-[68vh] overflow-hidden rounded-[12px] flex items-center justify-center">
                {activeItem.type === 'video' && activeItem.url.endsWith('.mp4') ? (
                  <video
                    src={activeItem.url}
                    controls
                    className="max-h-[68vh] w-auto rounded-[12px]"
                    poster={activeItem.thumbnailUrl}
                  />
                ) : (
                  <SafeImage
                    src={activeItem.url}
                    alt={activeItem.title}
                    className="max-h-[68vh] w-auto object-contain rounded-[12px]"
                  />
                )}
              </div>
              {activeItem.type === 'video' && !activeItem.url.endsWith('.mp4') && (
                <p className="mt-2 text-xs text-[#E5C773]">
                  Khung hình đại diện phim ngắn tư liệu (liên kết video gốc có thể cập nhật trong trang Quản trị).
                </p>
              )}
            </div>

            <button
              type="button"
              onClick={() => setLightboxIndex((lightboxIndex + 1) % filtered.length)}
              aria-label="Ảnh tiếp theo"
              className="btn-press hidden sm:flex items-center justify-center w-11 h-11 rounded-[10px] bg-black/45 hover:bg-[#8F1725] text-[#FBF8F3] ml-4 shrink-0"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>

          <div className="max-w-3xl mx-auto text-center space-y-1.5">
            <h2 className="font-serif text-xl md:text-2xl font-medium">{activeItem.title}</h2>
            <p className="text-sm text-[#F3ECE1]/80 leading-relaxed">{activeItem.caption}</p>
            {(activeItem.locationLabel || activeItem.dateLabel) && (
              <p className="text-xs text-[#E5C773]/80 pt-1">
                {activeItem.locationLabel}
                {activeItem.locationLabel && activeItem.dateLabel ? ' · ' : ''}
                {activeItem.dateLabel}
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
