import React from 'react';
import { Send } from 'lucide-react';
import { useCampaign } from '../context/CampaignContext';
import { MEDIA_ASSETS, VOLUNTEER_TEAMS } from '../data/seedData';
import { validateReflectionInput } from '../utils/campaignLogic';
import { BrocadeDivider, PageHeroBanner, SafeImage } from '../components/CampaignVisuals';

export function ReflectionsPage() {
  const { reflections, submitReflection, user, signInWithGoogle } = useCampaign();
  const approved = reflections.filter((r) => r.status === 'approved');
  const myPending = user
    ? reflections.filter((r) => r.status === 'pending' && r.authorUid === user.uid)
    : reflections.filter((r) => r.status === 'pending' && r.authorUid === 'guest-local');

  const [authorName, setAuthorName] = React.useState('');
  const [teamName, setTeamName] = React.useState(VOLUNTEER_TEAMS[0].name);
  const [roleTitle, setRoleTitle] = React.useState('');
  const [title, setTitle] = React.useState('');
  const [quote, setQuote] = React.useState('');
  const [content, setContent] = React.useState('');
  const [errors, setErrors] = React.useState<Record<string, string>>({});
  const [submitting, setSubmitting] = React.useState(false);
  const [submittedNotice, setSubmittedNotice] = React.useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmittedNotice(null);

    const validation = validateReflectionInput({
      authorName,
      teamName,
      roleTitle,
      title,
      quote,
      content,
    });
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    setSubmitting(true);
    try {
      const mode = await submitReflection({
        authorName,
        teamName,
        roleTitle,
        title,
        quote,
        content,
        imageUrl: '',
      });
      setAuthorName('');
      setRoleTitle('');
      setTitle('');
      setQuote('');
      setContent('');
      setSubmittedNotice(
        mode === 'cloud'
          ? 'Cảm nghĩ của bạn đã được lưu lên hệ thống và đang chờ Ban Biên tập duyệt hiển thị công khai.'
          : 'Cảm nghĩ của bạn đã được ghi nhận ở chế độ xem trước trên thiết bị này. Đăng nhập Google nếu muốn gửi trực tiếp lên máy chủ duyệt.',
      );
    } catch {
      setErrors({ form: 'Không thể gửi cảm nghĩ lúc này. Vui lòng kiểm tra kết nối và thử lại.' });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <PageHeroBanner
        kicker="Cảm nghĩ tình nguyện viên"
        title="Những trái tim kể chuyện"
        subtitle="Mỗi hành trình đi qua đều để lại những dấu ấn. Mỗi trái tim trao đi yêu thương đều mang về những ký ức không thể nào quên."
        imageUrl={MEDIA_ASSETS.banhChung}
      />

      {/* Story cards */}
      <section className="max-w-6xl mx-auto px-6 py-20 space-y-20">
        {approved.map((story, idx) => {
          const reverse = idx % 2 === 1;
          return (
            <article
              key={story.id}
              className="group card-soft grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start p-6 md:p-8"
            >
              {story.imageUrl && (
                <div className={`lg:col-span-5 ${reverse ? 'lg:order-2' : ''}`}>
                  <div className="aspect-[4/3] overflow-hidden rounded-[12px] bg-[#EBE4D7]">
                    <SafeImage
                      src={story.imageUrl}
                      alt={story.title}
                      className="w-full h-full object-cover rounded-[12px] transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                </div>
              )}

              <div
                className={`${story.imageUrl ? 'lg:col-span-7' : 'lg:col-span-12 max-w-3xl'} ${
                  reverse ? 'lg:order-1' : ''
                } space-y-5`}
              >
                <p className="text-xs tracking-[0.16em] uppercase text-[#7A1622] font-medium">
                  {story.teamName}
                  {story.roleTitle ? ` · ${story.roleTitle}` : ''}
                </p>
                <h2 className="font-serif text-2xl md:text-3xl font-semibold text-[#231A17] leading-snug">
                  {story.title}
                </h2>
                <blockquote className="font-serif italic text-xl leading-relaxed text-[#7A1622] py-3 border-y border-[#E2D5C3]">
                  “{story.quote}”
                </blockquote>
                <p className="text-base leading-[1.85] text-[#453933] whitespace-pre-line">
                  {story.content}
                </p>
                <p className="text-sm font-semibold text-[#231A17] pt-1">
                  — {story.authorName}
                </p>
              </div>
            </article>
          );
        })}

        {myPending.length > 0 && (
          <div className="bg-[#FAF5EA] rounded-[14px] border border-[#E2D5C3] p-6 space-y-3">
            <p className="text-xs tracking-[0.16em] uppercase text-[#7A1622] font-semibold">
              Bài chia sẻ của bạn đang chờ duyệt ({myPending.length})
            </p>
            <ul className="space-y-2 text-sm text-[#453933]">
              {myPending.map((item) => (
                <li key={item.id} className="border-t border-[#E2D5C3] pt-2">
                  <strong>{item.title}</strong> · {item.authorName} ({item.teamName})
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>

      <div className="max-w-6xl mx-auto px-6">
        <BrocadeDivider />
      </div>

      {/* Submission form */}
      <section className="max-w-3xl mx-auto px-6 py-20">
        <div className="mb-10 space-y-3">
          <p className="text-xs tracking-[0.18em] uppercase text-[#7A1622] font-medium">
            Gửi câu chuyện của bạn
          </p>
          <h2 className="font-serif text-3xl font-semibold text-[#231A17]">
            Chia sẻ kỷ niệm sau hành trình Làng Châu
          </h2>
          <p className="text-sm text-[#5A4E47] leading-relaxed">
            Mọi chia sẻ gửi về sẽ được Ban Biên tập duyệt trong mục Quản trị trước khi hiển thị công khai trên website.
          </p>
          {!user && (
            <div className="pt-2 flex flex-wrap items-center gap-3 text-xs text-[#6A5D56]">
              <span>Bạn có thể gửi bản xem trước ngay, hoặc</span>
              <button
                type="button"
                onClick={() => void signInWithGoogle()}
                className="font-semibold text-[#7A1622] underline hover:text-[#B3262E]"
              >
                đăng nhập Google để lưu trực tiếp lên hệ thống
              </button>
            </div>
          )}
        </div>

        <form onSubmit={handleSubmit} className="space-y-6" noValidate>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label htmlFor="ref-name" className="block text-sm font-medium text-[#231A17] mb-1.5">
                Họ và tên tình nguyện viên *
              </label>
              <input
                id="ref-name"
                type="text"
                value={authorName}
                onChange={(e) => setAuthorName(e.target.value)}
                placeholder="Ví dụ: Nguyễn Minh Anh"
                className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D7C9B6] rounded-[10px] focus:border-[#8F1725]"
              />
              {errors.authorName && (
                <p className="mt-1 text-xs text-[#B3262E]">{errors.authorName}</p>
              )}
            </div>

            <div>
              <label htmlFor="ref-team" className="block text-sm font-medium text-[#231A17] mb-1.5">
                Ban / Đội hình hoạt động *
              </label>
              <select
                id="ref-team"
                value={teamName}
                onChange={(e) => setTeamName(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D7C9B6] rounded-[10px] focus:border-[#8F1725]"
              >
                {VOLUNTEER_TEAMS.map((t) => (
                  <option key={t.name} value={t.name}>
                    {t.name}
                  </option>
                ))}
              </select>
              {errors.teamName && (
                <p className="mt-1 text-xs text-[#B3262E]">{errors.teamName}</p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label htmlFor="ref-role" className="block text-sm font-medium text-[#231A17] mb-1.5">
                Vai trò / Khóa (không bắt buộc)
              </label>
              <input
                id="ref-role"
                type="text"
                value={roleTitle}
                onChange={(e) => setRoleTitle(e.target.value)}
                placeholder="Ví dụ: Tình nguyện viên năm nhất"
                className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D7C9B6] rounded-[10px] focus:border-[#8F1725]"
              />
            </div>

            <div>
              <label htmlFor="ref-title" className="block text-sm font-medium text-[#231A17] mb-1.5">
                Tiêu đề bài chia sẻ *
              </label>
              <input
                id="ref-title"
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Một dòng đặt tên cho ký ức của bạn"
                className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D7C9B6] rounded-[10px] focus:border-[#8F1725]"
              />
              {errors.title && <p className="mt-1 text-xs text-[#B3262E]">{errors.title}</p>}
            </div>
          </div>

          <div>
            <label htmlFor="ref-quote" className="block text-sm font-medium text-[#231A17] mb-1.5">
              Câu trích dẫn ngắn nổi bật *
            </label>
            <input
              id="ref-quote"
              type="text"
              value={quote}
              onChange={(e) => setQuote(e.target.value)}
              placeholder="Câu nói gói gọn cảm xúc của bạn sau chuyến đi..."
              className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D7C9B6] rounded-[10px] focus:border-[#8F1725]"
            />
            {errors.quote && <p className="mt-1 text-xs text-[#B3262E]">{errors.quote}</p>}
          </div>

          <div>
            <label htmlFor="ref-content" className="block text-sm font-medium text-[#231A17] mb-1.5">
              Nội dung cảm nghĩ *
            </label>
            <textarea
              id="ref-content"
              rows={5}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Chia sẻ những kỷ niệm đáng nhớ nhất tại Làng Châu, điều bạn học được hoặc lời nhắn gửi đến các bạn tình nguyện viên thế hệ tiếp theo..."
              className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D7C9B6] rounded-[10px] focus:border-[#8F1725] leading-relaxed"
            />
            {errors.content && <p className="mt-1 text-xs text-[#B3262E]">{errors.content}</p>}
          </div>

          {errors.form && <p className="text-sm text-[#B3262E]">{errors.form}</p>}

          {submittedNotice && (
            <div
              role="status"
              className="p-4 rounded-[12px] bg-[#EEF5F0] border border-[#244F38]/30 text-sm text-[#244F38]"
            >
              {submittedNotice}
            </div>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="btn-primary text-sm disabled:opacity-60"
          >
            <Send className="w-4 h-4" />
            {submitting ? 'Đang gửi...' : 'Gửi cảm nghĩ'}
          </button>
        </form>
      </section>
    </div>
  );
}
