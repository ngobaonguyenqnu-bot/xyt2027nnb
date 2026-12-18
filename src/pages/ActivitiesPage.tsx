import React from 'react';
import { Calendar, MapPin } from 'lucide-react';
import { useCampaign } from '../context/CampaignContext';
import { MEDIA_ASSETS } from '../data/seedData';
import { filterByCategory } from '../utils/campaignLogic';
import { PageHeroBanner, SafeImage } from '../components/CampaignVisuals';

export function ActivitiesPage() {
  const { activities } = useCampaign();
  const [selectedCategory, setSelectedCategory] = React.useState('Tất cả');

  const categories = React.useMemo(() => {
    const unique = Array.from(new Set(activities.map((a) => a.category)));
    return ['Tất cả', ...unique];
  }, [activities]);

  const filtered = filterByCategory(activities, selectedCategory, 'Tất cả');

  return (
    <div>
      <PageHeroBanner
        kicker="Chương trình & hoạt động"
        title="Từ những phần quà Tết đến những khoảnh khắc sẻ chia"
        subtitle="Từ trao gửi quà Tết, mang niềm vui đến trẻ em đến những buổi giao lưu văn nghệ và sinh hoạt cộng đồng, mỗi hoạt động đều hướng đến sự sẻ chia chân thành và những giá trị thiết thực tại Làng Châu."
        imageUrl={MEDIA_ASSETS.childrenSmiles}
        centered
      />

      <section className="max-w-6xl mx-auto px-6 py-16">
        {/* Category filter tabs */}
        <div
          className="flex flex-wrap items-center gap-2 border-b border-[#E2D5C3] pb-4 mb-14"
          role="tablist"
          aria-label="Lọc theo nhóm hoạt động"
        >
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(cat)}
                className={`btn-press px-4 py-2 min-h-[40px] text-xs md:text-sm font-semibold whitespace-nowrap rounded-[10px] ${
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

        {/* Alternating editorial activity rows */}
        {filtered.length === 0 ? (
          <div className="py-16 text-center text-[#6A5D56]">
            Chưa có hoạt động nào trong nhóm này.
          </div>
        ) : (
          <div className="space-y-20">
            {filtered.map((activity, idx) => {
              const reverse = idx % 2 === 1;
              return (
                <article
                  key={activity.id}
                  className="group card-soft grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center p-5 md:p-7"
                >
                  <div className={`lg:col-span-6 ${reverse ? 'lg:order-2' : ''}`}>
                    <div className="aspect-[4/3] overflow-hidden rounded-[12px] bg-[#EBE4D7]">
                      <SafeImage
                        src={activity.imageUrl}
                        alt={activity.title}
                        className="w-full h-full object-cover rounded-[12px] transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                  </div>
                  <div className={`lg:col-span-6 space-y-4 ${reverse ? 'lg:order-1' : ''}`}>
                    <p className="text-xs tracking-[0.16em] uppercase text-[#7A1622] font-medium">
                      0{idx + 1} · {activity.category}
                    </p>
                    <h2 className="font-serif text-2xl md:text-3xl font-semibold text-[#231A17] leading-snug">
                      {activity.title}
                    </h2>
                    <div className="flex flex-col sm:flex-row sm:flex-wrap gap-x-6 gap-y-2 text-xs text-[#6A5D56] pt-1">
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-[#7A1622]" />
                        {activity.schedule}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-[#244F38]" />
                        {activity.location}
                      </span>
                    </div>
                    <p className="text-base leading-[1.8] text-[#453933] pt-2">
                      {activity.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
