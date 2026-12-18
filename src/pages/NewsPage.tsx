import React from 'react';
import { ArrowLeft, Share2 } from 'lucide-react';
import { useCampaign } from '../context/CampaignContext';
import { MEDIA_ASSETS } from '../data/seedData';
import type { NewsArticle } from '../types/campaign';
import { filterByCategory } from '../utils/campaignLogic';
import { PageHeroBanner, SafeImage } from '../components/CampaignVisuals';

const NEWS_CATEGORIES = [
  'Tất cả',
  'Thông báo',
  'Tin tức hoạt động',
  'Câu chuyện thiện nguyện',
  'Dấu mốc',
  'Tri ân',
];

export function NewsPage() {
  const { news, notify } = useCampaign();
  const [selectedCategory, setSelectedCategory] = React.useState('Tất cả');
  const [readingArticle, setReadingArticle] = React.useState<NewsArticle | null>(null);

  const publishedNews = React.useMemo(() => news.filter((n) => n.published), [news]);
  const filtered = filterByCategory(publishedNews, selectedCategory, 'Tất cả');

  const handleShare = async (article: NewsArticle) => {
    const shareText = `${article.title} – Xuân Yêu Thương 2027`;
    const shareUrl = `${window.location.origin}/#news`;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      try {
        await navigator.clipboard.writeText(`${shareText}\n${shareUrl}`);
        notify('Đã sao chép liên kết bài viết để chia sẻ.');
        return;
      } catch {
        // Fallback below
      }
    }
    notify('Đã chuẩn bị thông tin chia sẻ bài viết.');
  };

  if (readingArticle) {
    return (
      <article className="max-w-4xl mx-auto px-6 py-14 md:py-20">
        <button
          type="button"
          onClick={() => setReadingArticle(null)}
          className="inline-flex items-center gap-2 text-sm font-medium text-[#7A1622] hover:text-[#B3262E] mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          Quay lại danh sách tin tức
        </button>

        <header className="space-y-4 mb-10">
          <p className="text-xs tracking-[0.16em] uppercase text-[#7A1622] font-medium">
            {readingArticle.category} · {readingArticle.dateLabel} · {readingArticle.authorName}
          </p>
          <h1 className="font-serif text-3xl md:text-5xl font-semibold text-[#231A17] leading-tight">
            {readingArticle.title}
          </h1>
          <p className="text-lg text-[#5A4E47] leading-relaxed">
            {readingArticle.excerpt}
          </p>
          <div className="pt-2">
            <button
              type="button"
              onClick={() => void handleShare(readingArticle)}
              className="btn-press inline-flex items-center gap-2 px-4 py-2 min-h-[40px] text-xs font-semibold border border-[#E6D7BC] text-[#453933] hover:border-[#8F1725] hover:text-[#8F1725] hover:bg-[#F6ECDA]/60 rounded-[10px]"
            >
              <Share2 className="w-3.5 h-3.5" />
              Sao chép liên kết chia sẻ
            </button>
          </div>
        </header>

        <div className="aspect-[16/9] overflow-hidden rounded-[16px] bg-[#EBE4D7] mb-10 border border-[#E6D7BC]/70 shadow-[0_8px_24px_rgba(36,23,20,0.06)]">
          <SafeImage
            src={readingArticle.imageUrl}
            alt={readingArticle.title}
            loading="eager"
            className="w-full h-full object-cover rounded-[16px]"
          />
        </div>

        <div className="prose-editorial max-w-2xl mx-auto space-y-5 text-base md:text-[17px] leading-[1.9] text-[#3B302B] whitespace-pre-line">
          {readingArticle.content}
        </div>
      </article>
    );
  }

  const [lead, ...rest] = filtered;

  return (
    <div>
      <PageHeroBanner
        kicker="Tin tức – Cập nhật"
        title="Thông báo mới nhất & câu chuyện từ hành trình 2027"
        subtitle="Theo dõi các dấu mốc chuẩn bị, thông tin trao quà, phóng sự ảnh và lời tri ân gửi đến cộng đồng."
        imageUrl={MEDIA_ASSETS.heroSpring}
      />

      <section className="max-w-7xl mx-auto px-6 py-16">
        <div
          className="flex flex-wrap gap-2 border-b border-[#E2D5C3] pb-4 mb-12"
          role="tablist"
          aria-label="Lọc tin tức theo chuyên mục"
        >
          {NEWS_CATEGORIES.map((cat) => {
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

        {filtered.length === 0 ? (
          <div className="py-16 text-center text-[#6A5D56]">
            Chưa có bài viết nào trong chuyên mục này.
          </div>
        ) : (
          <div className="space-y-14">
            {/* Lead editorial story */}
            {lead && (
              <article
                onClick={() => setReadingArticle(lead)}
                className="group card-soft cursor-pointer grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center p-5 md:p-7"
              >
                <div className="lg:col-span-7 overflow-hidden rounded-[12px] aspect-[16/10] bg-[#EBE4D7]">
                  <SafeImage
                    src={lead.imageUrl}
                    alt={lead.title}
                    className="w-full h-full object-cover rounded-[12px] transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="lg:col-span-5 space-y-4">
                  <p className="text-xs text-[#6A5D56]">
                    <span className="text-[#7A1622] font-medium">{lead.category}</span>
                    <span className="mx-2" aria-hidden="true">·</span>
                    <span>{lead.dateLabel}</span>
                    <span className="mx-2" aria-hidden="true">·</span>
                    <span>{lead.authorName}</span>
                  </p>
                  <h2 className="font-serif text-2xl md:text-4xl font-semibold text-[#231A17] group-hover:text-[#7A1622] transition-colors leading-tight">
                    {lead.title}
                  </h2>
                  <p className="text-base leading-relaxed text-[#4F433D]">
                    {lead.excerpt}
                  </p>
                  <span className="inline-block text-sm font-semibold text-[#7A1622] pt-2">
                    Đọc bài viết →
                  </span>
                </div>
              </article>
            )}

            {/* Secondary grid */}
            {rest.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                {rest.map((item) => (
                  <article
                    key={item.id}
                    onClick={() => setReadingArticle(item)}
                    className="group card-soft cursor-pointer flex flex-col p-4"
                  >
                    <div className="aspect-[4/3] overflow-hidden rounded-[10px] bg-[#EBE4D7] mb-4">
                      <SafeImage
                        src={item.imageUrl}
                        alt={item.title}
                        className="w-full h-full object-cover rounded-[10px] transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <p className="text-xs text-[#6A5D56] mb-2">
                      <span className="text-[#7A1622] font-medium">{item.category}</span>
                      <span className="mx-2" aria-hidden="true">·</span>
                      <span>{item.dateLabel}</span>
                    </p>
                    <h3 className="font-serif text-xl font-semibold text-[#231A17] group-hover:text-[#7A1622] transition-colors leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[#4F433D] leading-relaxed mt-2 line-clamp-3">
                      {item.excerpt}
                    </p>
                  </article>
                ))}
              </div>
            )}
          </div>
        )}
      </section>
    </div>
  );
}
