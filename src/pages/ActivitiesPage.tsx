import React from 'react';
import { Calendar, MapPin } from 'lucide-react';
import { useCampaign } from '../context/CampaignContext';
import { MEDIA_ASSETS } from '../data/seedData';
import { PageHeroBanner, SafeImage } from '../components/CampaignVisuals';

export function ActivitiesPage() {
  const { activities } = useCampaign();
  const categories = [
    'Chuẩn bị & vận chuyển quà',
    'Trao quà Tết',
    'Chăm lo cho trẻ em',
    'Hỗ trợ người dân địa phương',
    'Giao lưu văn nghệ',
    'Vui chơi & sinh hoạt cộng đồng',
  ];

  const groupedActivities = categories.map((category) => ({
    category,
    items: activities.filter((activity) => activity.category === category),
  })).filter((group) => group.items.length > 0);

  return (
    <div>
      <PageHeroBanner
        kicker="Chương trình & hoạt động"
        title="Từ những phần quà Tết đến những khoảnh khắc sẻ chia"
        subtitle="Từ trao gửi quà Tết, mang niềm vui đến trẻ em đến những buổi giao lưu văn nghệ và sinh hoạt cộng đồng, mỗi hoạt động đều hướng đến sự sẻ chia chân thành và những giá trị thiết thực tại Làng Châu."
        imageUrl={MEDIA_ASSETS.childrenSmiles}
        centered
      />

      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Mục lục cố định bên trái */}
          <aside className="lg:col-span-3">
            <nav
              className="rounded-2xl border border-[#E7D9C5] bg-[#FFFDF8] p-5 lg:sticky lg:top-28"
              aria-label="Mục lục chương trình và hoạt động"
            >
              <p className="mb-5 text-xs font-semibold uppercase tracking-[0.18em] text-[#8F1725]">
                Mục lục hoạt động
              </p>
              <div className="flex flex-col gap-1.5">
                <a
                  href="#tat-ca-hoat-dong"
                  className="rounded-lg bg-[#F5EBDD] px-3 py-2.5 text-sm font-semibold text-[#8F1725] transition-colors hover:bg-[#EEDFC9]"
                >
                  Tất cả hoạt động
                </a>
                {categories.map((category, index) => (
                  <a
                    key={category}
                    href={`#hoat-dong-${index + 1}`}
                    className="rounded-lg px-3 py-2.5 text-sm leading-relaxed text-[#4F433D] transition-colors hover:bg-[#F5EBDD] hover:text-[#8F1725]"
                  >
                    {category}
                  </a>
                ))}
              </div>
            </nav>
          </aside>

          <div id="tat-ca-hoat-dong" className="space-y-20 scroll-mt-28 lg:col-span-9">
          {groupedActivities.map((group, groupIndex) => (
            <section
              key={group.category}
              id={`hoat-dong-${categories.indexOf(group.category) + 1}`}
              className="scroll-mt-28"
            >
              <div className="mb-8 border-b border-[#E2D5C3] pb-4">
                <p className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#8F1725]">
                  Nhóm hoạt động {String(groupIndex + 1).padStart(2, '0')}
                </p>
                <h2 className="font-serif text-2xl font-semibold text-[#231A17] md:text-3xl">
                  {group.category}
                </h2>
              </div>
              <div className="space-y-10">
                {group.items.map((activity, idx) => {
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
                        <h3 className="font-serif text-2xl md:text-3xl font-semibold text-[#231A17] leading-snug">
                          {activity.title}
                        </h3>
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
            </section>
          ))}
          </div>
        </div>
      </section>
    </div>
  );
}
