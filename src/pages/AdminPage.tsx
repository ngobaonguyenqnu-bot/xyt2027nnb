import React from 'react';
import { Check, LogOut, Plus, RefreshCw, Trash2, X } from 'lucide-react';
import { useCampaign } from '../context/CampaignContext';
import { ADMIN_EMAIL } from '../firebase';
import { GALLERY_CATEGORIES, MEDIA_ASSETS } from '../data/seedData';
import type {
  CampaignSettings,
  GalleryMedia,
  NewsArticle,
  NewsCategory,
  ProgramActivity,
  SponsorPartner,
  SponsorTier,
} from '../types/campaign';
import { SPONSOR_TIER_LABELS, validateCampaignStats } from '../utils/campaignLogic';

type AdminTab = 'overview' | 'news' | 'activities' | 'sponsors' | 'gallery' | 'reflections';

const IMAGE_PRESETS = [
  { label: 'Ảnh bìa chính thức (Xuân Yêu Thương 2027)', url: MEDIA_ASSETS.officialCover },
  { label: 'Núi rừng & Hoa mai Làng Châu', url: MEDIA_ASSETS.heroSpring },
  { label: 'Chở quà Tết lên non', url: MEDIA_ASSETS.giftConvoy },
  { label: 'Trẻ em & Đèn lồng đỏ', url: MEDIA_ASSETS.childrenSmiles },
  { label: 'Đêm hội Lửa thiêng', url: MEDIA_ASSETS.culturalBonfire },
  { label: 'Nhà rông xã Chư Krey', url: MEDIA_ASSETS.chuKreyLandscape },
  { label: 'Gói bánh chưng xanh', url: MEDIA_ASSETS.banhChung },
];

export function AdminPage() {
  const {
    settings,
    news,
    activities,
    sponsors,
    gallery,
    reflections,
    user,
    isAdmin,
    signInWithGoogle,
    logout,
    saveSettings,
    saveNews,
    deleteNews,
    saveActivity,
    deleteActivity,
    saveSponsor,
    deleteSponsor,
    saveGalleryItem,
    deleteGalleryItem,
    moderateReflection,
    deleteReflection,
    seedCloudDatabase,
  } = useCampaign();

  const [activeTab, setActiveTab] = React.useState<AdminTab>('overview');
  const [formSettings, setFormSettings] = React.useState<CampaignSettings>(settings);
  const [statsError, setStatsError] = React.useState<string | null>(null);
  const [seeding, setSeeding] = React.useState(false);

  // News form
  const [newsDraft, setNewsDraft] = React.useState<Partial<NewsArticle>>({
    category: 'Thông báo',
    imageUrl: MEDIA_ASSETS.heroSpring,
    published: true,
    featured: false,
    dateLabel: '20/01/2026',
    authorName: 'Ban Truyền thông',
  });

  // Activity form
  const [actDraft, setActDraft] = React.useState<Partial<ProgramActivity>>({
    category: 'Trao quà Tết',
    imageUrl: MEDIA_ASSETS.giftConvoy,
    sortOrder: activities.length + 1,
  });

  // Sponsor form
  const [spDraft, setSpDraft] = React.useState<Partial<SponsorPartner>>({
    tier: 'vang',
    sortOrder: sponsors.length + 1,
  });

  // Gallery form
  const [galDraft, setGalDraft] = React.useState<Partial<GalleryMedia>>({
    category: GALLERY_CATEGORIES[1],
    type: 'image',
    aspect: 'wide',
    url: MEDIA_ASSETS.heroSpring,
    thumbnailUrl: MEDIA_ASSETS.heroSpring,
    dateLabel: 'Tháng 01/2027',
  });

  React.useEffect(() => {
    setFormSettings(settings);
  }, [settings]);

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateCampaignStats(formSettings);
    if (!validation.valid) {
      setStatsError(Object.values(validation.errors)[0]);
      return;
    }
    setStatsError(null);
    await saveSettings(formSettings);
  };

  const handleAddNews = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsDraft.title || !newsDraft.excerpt || !newsDraft.content) return;
    await saveNews({
      id: newsDraft.id || '',
      title: newsDraft.title,
      category: (newsDraft.category || 'Thông báo') as NewsCategory,
      excerpt: newsDraft.excerpt,
      content: newsDraft.content,
      dateLabel: newsDraft.dateLabel || '20/01/2026',
      authorName: newsDraft.authorName || 'Ban Truyền thông',
      imageUrl: newsDraft.imageUrl || MEDIA_ASSETS.heroSpring,
      featured: Boolean(newsDraft.featured),
      published: newsDraft.published !== false,
      createdAt: newsDraft.createdAt,
    });
    setNewsDraft({
      category: 'Thông báo',
      imageUrl: MEDIA_ASSETS.heroSpring,
      published: true,
      featured: false,
      dateLabel: '20/01/2026',
      authorName: 'Ban Truyền thông',
    });
  };

  const handleAddActivity = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!actDraft.title || !actDraft.schedule || !actDraft.location || !actDraft.description) return;
    await saveActivity({
      id: actDraft.id || '',
      title: actDraft.title,
      category: actDraft.category || 'Trao quà Tết',
      schedule: actDraft.schedule,
      location: actDraft.location,
      description: actDraft.description,
      imageUrl: actDraft.imageUrl || MEDIA_ASSETS.giftConvoy,
      sortOrder: Number(actDraft.sortOrder) || activities.length + 1,
    });
    setActDraft({
      category: 'Trao quà Tết',
      imageUrl: MEDIA_ASSETS.giftConvoy,
      sortOrder: activities.length + 2,
    });
  };

  const handleAddSponsor = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!spDraft.name || !spDraft.contribution || !spDraft.monogram) return;
    await saveSponsor({
      id: spDraft.id || '',
      name: spDraft.name,
      tier: (spDraft.tier || 'vang') as SponsorTier,
      contribution: spDraft.contribution,
      monogram: spDraft.monogram,
      website: spDraft.website || '',
      sortOrder: Number(spDraft.sortOrder) || sponsors.length + 1,
    });
    setSpDraft({
      tier: 'vang',
      sortOrder: sponsors.length + 2,
    });
  };

  const handleAddGallery = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!galDraft.title || !galDraft.url || !galDraft.caption) return;
    await saveGalleryItem({
      id: galDraft.id || '',
      title: galDraft.title,
      category: galDraft.category || GALLERY_CATEGORIES[1],
      type: galDraft.type === 'video' ? 'video' : 'image',
      url: galDraft.url,
      thumbnailUrl: galDraft.thumbnailUrl || galDraft.url,
      caption: galDraft.caption,
      locationLabel: galDraft.locationLabel || 'Làng Châu, Gia Lai',
      dateLabel: galDraft.dateLabel || 'Tháng 01/2027',
      aspect: galDraft.aspect || 'wide',
    });
    setGalDraft({
      category: GALLERY_CATEGORIES[1],
      type: 'image',
      aspect: 'wide',
      url: MEDIA_ASSETS.heroSpring,
      thumbnailUrl: MEDIA_ASSETS.heroSpring,
      dateLabel: 'Tháng 01/2027',
    });
  };

  const handleSeed = async () => {
    setSeeding(true);
    try {
      await seedCloudDatabase();
    } finally {
      setSeeding(false);
    }
  };

  const pendingCount = reflections.filter((r) => r.status === 'pending').length;

  const tabs: Array<{ id: AdminTab; label: string }> = [
    { id: 'overview', label: 'Banner & Số liệu' },
    { id: 'news', label: `Tin tức (${news.length})` },
    { id: 'activities', label: `Hoạt động (${activities.length})` },
    { id: 'sponsors', label: `Nhà tài trợ (${sponsors.length})` },
    { id: 'gallery', label: `Thư viện (${gallery.length})` },
    { id: 'reflections', label: `Duyệt cảm nghĩ (${pendingCount} chờ)` },
  ];

  return (
    <div className="max-w-7xl mx-auto px-6 py-14 space-y-10">
      {/* Header & Auth strip */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#E2D5C3]">
        <div>
          <p className="text-xs tracking-[0.18em] uppercase text-[#7A1622] font-medium mb-2">
            Hệ thống quản trị nội dung (Admin CMS)
          </p>
          <h1 className="font-serif text-3xl md:text-4xl font-semibold text-[#231A17]">
            Quản lý Xuân Yêu Thương 2027
          </h1>
          <p className="text-sm text-[#6A5D56] mt-2">
            {isAdmin
              ? `Đang đăng nhập với quyền Quản trị viên (${user?.email}). Mọi thay đổi được lưu trực tiếp lên Firestore.`
              : user
                ? `Bạn đang đăng nhập tài khoản ${user.email}. Quyền lưu đám mây chỉ mở cho Quản trị viên (${ADMIN_EMAIL}).`
                : 'Đăng nhập bằng tài khoản Quản trị viên Google để đồng bộ trực tiếp lên cơ sở dữ liệu Firestore.'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {isAdmin && (
            <button
              type="button"
              disabled={seeding}
              onClick={() => void handleSeed()}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold border border-[#244F38]/40 text-[#244F38] hover:bg-[#244F38] hover:text-[#FBF8F3] rounded-[10px] transition-colors disabled:opacity-60"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${seeding ? 'animate-spin' : ''}`} />
              Đồng bộ dữ liệu mẫu lên Firestore
            </button>
          )}
          {user ? (
            <button
              type="button"
              onClick={() => void logout()}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold border border-[#D7C9B6] text-[#453933] hover:border-[#7A1622] rounded-[10px]"
            >
              <LogOut className="w-3.5 h-3.5" />
              Đăng xuất
            </button>
          ) : (
            <button
              type="button"
              onClick={() => void signInWithGoogle()}
              className="px-5 py-2.5 text-xs font-semibold bg-[#7A1622] hover:bg-[#520D16] text-[#FBF8F3] rounded-[10px] transition-colors"
            >
              Đăng nhập Google (Quản trị)
            </button>
          )}
        </div>
      </div>

      {/* CMS Tab Navigation */}
      <div className="flex flex-wrap gap-2 border-b border-[#E2D5C3] pb-3" role="tablist">
        {tabs.map((tab) => {
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 text-xs md:text-sm font-medium rounded-[10px] whitespace-nowrap transition-colors ${
                active
                  ? 'bg-[#7A1622] text-[#FBF8F3]'
                  : 'text-[#4F433D] hover:bg-[#F3ECE1]'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* TAB 1: OVERVIEW & STATS */}
      {activeTab === 'overview' && (
        <form onSubmit={handleSaveSettings} className="max-w-4xl space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label htmlFor="cms-prog" className="block text-xs font-semibold text-[#453933] mb-1.5">
                Tên chương trình
              </label>
              <input
                id="cms-prog"
                type="text"
                value={formSettings.programName}
                onChange={(e) => setFormSettings({ ...formSettings, programName: e.target.value })}
                className="w-full px-3.5 py-2 text-sm bg-white border border-[#D7C9B6] rounded-[10px]"
              />
            </div>
            <div>
              <label htmlFor="cms-theme" className="block text-xs font-semibold text-[#453933] mb-1.5">
                Chủ đề chương trình
              </label>
              <input
                id="cms-theme"
                type="text"
                value={formSettings.themeTitle}
                onChange={(e) => setFormSettings({ ...formSettings, themeTitle: e.target.value })}
                className="w-full px-3.5 py-2 text-sm bg-white border border-[#D7C9B6] rounded-[10px]"
              />
            </div>
          </div>

          <div>
            <label htmlFor="cms-tagline" className="block text-xs font-semibold text-[#453933] mb-1.5">
              Thông điệp Hero Banner
            </label>
            <input
              id="cms-tagline"
              type="text"
              value={formSettings.heroTagline}
              onChange={(e) => setFormSettings({ ...formSettings, heroTagline: e.target.value })}
              className="w-full px-3.5 py-2 text-sm bg-white border border-[#D7C9B6] rounded-[10px]"
            />
          </div>

          <div>
            <label htmlFor="cms-banner" className="block text-xs font-semibold text-[#453933] mb-1.5">
              Ảnh nền Hero Banner
            </label>
            <div className="flex flex-col sm:flex-row gap-3">
              <input
                id="cms-banner"
                type="text"
                value={formSettings.heroImageUrl}
                onChange={(e) => setFormSettings({ ...formSettings, heroImageUrl: e.target.value })}
                className="flex-1 px-3.5 py-2 text-sm bg-white border border-[#D7C9B6] rounded-[10px]"
              />
              <select
                aria-label="Chọn nhanh ảnh mẫu"
                onChange={(e) => {
                  if (e.target.value) setFormSettings({ ...formSettings, heroImageUrl: e.target.value });
                }}
                value=""
                className="px-3 py-2 text-xs bg-white border border-[#D7C9B6] rounded-[10px]"
              >
                <option value="">Chọn ảnh có sẵn...</option>
                {IMAGE_PRESETS.map((p) => (
                  <option key={p.url} value={p.url}>
                    {p.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="cms-intro" className="block text-xs font-semibold text-[#453933] mb-1.5">
              Đoạn giới thiệu ngắn trang chủ
            </label>
            <textarea
              id="cms-intro"
              rows={3}
              value={formSettings.heroIntro}
              onChange={(e) => setFormSettings({ ...formSettings, heroIntro: e.target.value })}
              className="w-full px-3.5 py-2 text-sm bg-white border border-[#D7C9B6] rounded-[10px]"
            />
          </div>

          <div className="pt-4 border-t border-[#E2D5C3]">
            <p className="text-xs tracking-[0.16em] uppercase text-[#7A1622] font-semibold mb-4">
              Những con số yêu thương
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div>
                <label htmlFor="st-vol" className="block text-xs font-medium text-[#453933] mb-1">
                  Tình nguyện viên
                </label>
                <input
                  id="st-vol"
                  type="number"
                  min={0}
                  value={formSettings.volunteersCount}
                  onChange={(e) =>
                    setFormSettings({ ...formSettings, volunteersCount: Number(e.target.value) })
                  }
                  className="w-full px-3 py-2 text-sm bg-white border border-[#D7C9B6] rounded-[10px] tabular-nums"
                />
              </div>
              <div>
                <label htmlFor="st-house" className="block text-xs font-medium text-[#453933] mb-1">
                  Hộ dân hỗ trợ
                </label>
                <input
                  id="st-house"
                  type="number"
                  min={0}
                  value={formSettings.householdsCount}
                  onChange={(e) =>
                    setFormSettings({ ...formSettings, householdsCount: Number(e.target.value) })
                  }
                  className="w-full px-3 py-2 text-sm bg-white border border-[#D7C9B6] rounded-[10px] tabular-nums"
                />
              </div>
              <div>
                <label htmlFor="st-gifts" className="block text-xs font-medium text-[#453933] mb-1">
                  Phần quà trao tặng
                </label>
                <input
                  id="st-gifts"
                  type="number"
                  min={0}
                  value={formSettings.giftPackagesCount}
                  onChange={(e) =>
                    setFormSettings({ ...formSettings, giftPackagesCount: Number(e.target.value) })
                  }
                  className="w-full px-3 py-2 text-sm bg-white border border-[#D7C9B6] rounded-[10px] tabular-nums"
                />
              </div>
              <div>
                <label htmlFor="st-act" className="block text-xs font-medium text-[#453933] mb-1">
                  Số hoạt động
                </label>
                <input
                  id="st-act"
                  type="number"
                  min={0}
                  value={formSettings.activitiesCount}
                  onChange={(e) =>
                    setFormSettings({ ...formSettings, activitiesCount: Number(e.target.value) })
                  }
                  className="w-full px-3 py-2 text-sm bg-white border border-[#D7C9B6] rounded-[10px] tabular-nums"
                />
              </div>
            </div>
          </div>

          {statsError && <p className="text-xs text-[#B3262E]">{statsError}</p>}

          <button
            type="submit"
            className="px-6 py-2.5 text-sm font-semibold bg-[#7A1622] hover:bg-[#520D16] text-[#FBF8F3] rounded-[10px] transition-colors"
          >
            Lưu thay đổi trang chủ
          </button>
        </form>
      )}

      {/* TAB 2: NEWS CRUD */}
      {activeTab === 'news' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <form onSubmit={handleAddNews} className="lg:col-span-5 space-y-4 bg-[#F3ECE1]/60 p-6 rounded-[14px] border border-[#E2D5C3] h-fit">
            <h2 className="font-serif text-xl font-semibold text-[#231A17]">
              Thêm / cập nhật bài viết
            </h2>
            <input
              type="text"
              placeholder="Tiêu đề bài viết *"
              value={newsDraft.title || ''}
              onChange={(e) => setNewsDraft({ ...newsDraft, title: e.target.value })}
              required
              className="w-full px-3 py-2 text-sm bg-white border border-[#D7C9B6] rounded-[10px]"
            />
            <div className="grid grid-cols-2 gap-3">
              <select
                value={newsDraft.category || 'Thông báo'}
                onChange={(e) =>
                  setNewsDraft({ ...newsDraft, category: e.target.value as NewsCategory })
                }
                className="px-3 py-2 text-sm bg-white border border-[#D7C9B6] rounded-[10px]"
              >
                <option value="Thông báo">Thông báo</option>
                <option value="Tin tức hoạt động">Tin tức hoạt động</option>
                <option value="Câu chuyện thiện nguyện">Câu chuyện thiện nguyện</option>
                <option value="Dấu mốc">Dấu mốc</option>
                <option value="Tri ân">Tri ân</option>
              </select>
              <input
                type="text"
                placeholder="Ngày đăng (vd: 20/01/2026)"
                value={newsDraft.dateLabel || ''}
                onChange={(e) => setNewsDraft({ ...newsDraft, dateLabel: e.target.value })}
                className="px-3 py-2 text-sm bg-white border border-[#D7C9B6] rounded-[10px]"
              />
            </div>
            <input
              type="text"
              placeholder="Mô tả ngắn (excerpt) *"
              value={newsDraft.excerpt || ''}
              onChange={(e) => setNewsDraft({ ...newsDraft, excerpt: e.target.value })}
              required
              className="w-full px-3 py-2 text-sm bg-white border border-[#D7C9B6] rounded-[10px]"
            />
            <textarea
              rows={4}
              placeholder="Nội dung chi tiết *"
              value={newsDraft.content || ''}
              onChange={(e) => setNewsDraft({ ...newsDraft, content: e.target.value })}
              required
              className="w-full px-3 py-2 text-sm bg-white border border-[#D7C9B6] rounded-[10px]"
            />
            <select
              value={newsDraft.imageUrl || MEDIA_ASSETS.heroSpring}
              onChange={(e) => setNewsDraft({ ...newsDraft, imageUrl: e.target.value })}
              className="w-full px-3 py-2 text-xs bg-white border border-[#D7C9B6] rounded-[10px]"
            >
              {IMAGE_PRESETS.map((p) => (
                <option key={p.url} value={p.url}>
                  Ảnh: {p.label}
                </option>
              ))}
            </select>
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 text-xs font-semibold bg-[#7A1622] text-[#FBF8F3] rounded-[10px] hover:bg-[#520D16]"
            >
              <Plus className="w-3.5 h-3.5" />
              {newsDraft.id ? 'Cập nhật bài viết' : 'Đăng bài viết'}
            </button>
          </form>

          <div className="lg:col-span-7 divide-y divide-[#E2D5C3] border-t border-[#E2D5C3]">
            {news.map((item) => (
              <div key={item.id} className="py-4 flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs text-[#6A5D56]">
                    {item.category} · {item.dateLabel} · {item.published ? 'Đã đăng' : 'Nháp'}
                  </p>
                  <p className="font-serif text-lg font-medium text-[#231A17] mt-0.5">
                    {item.title}
                  </p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => setNewsDraft(item)}
                    className="px-3 py-1.5 text-xs border border-[#D7C9B6] hover:border-[#7A1622] rounded-[10px]"
                  >
                    Sửa
                  </button>
                  <button
                    type="button"
                    onClick={() => void deleteNews(item.id)}
                    aria-label={`Xóa bài viết ${item.title}`}
                    className="p-1.5 text-[#B3262E] hover:bg-[#F3ECE1] rounded-[10px]"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: ACTIVITIES CRUD */}
      {activeTab === 'activities' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <form onSubmit={handleAddActivity} className="lg:col-span-5 space-y-4 bg-[#F3ECE1]/60 p-6 rounded-[14px] border border-[#E2D5C3] h-fit">
            <h2 className="font-serif text-xl font-semibold text-[#231A17]">
              Thêm / sửa hoạt động
            </h2>
            <input
              type="text"
              placeholder="Tên hoạt động *"
              value={actDraft.title || ''}
              onChange={(e) => setActDraft({ ...actDraft, title: e.target.value })}
              required
              className="w-full px-3 py-2 text-sm bg-white border border-[#D7C9B6] rounded-[10px]"
            />
            <input
              type="text"
              placeholder="Nhóm hoạt động (vd: Trao quà Tết)"
              value={actDraft.category || ''}
              onChange={(e) => setActDraft({ ...actDraft, category: e.target.value })}
              required
              className="w-full px-3 py-2 text-sm bg-white border border-[#D7C9B6] rounded-[10px]"
            />
            <input
              type="text"
              placeholder="Thời gian *"
              value={actDraft.schedule || ''}
              onChange={(e) => setActDraft({ ...actDraft, schedule: e.target.value })}
              required
              className="w-full px-3 py-2 text-sm bg-white border border-[#D7C9B6] rounded-[10px]"
            />
            <input
              type="text"
              placeholder="Địa điểm *"
              value={actDraft.location || ''}
              onChange={(e) => setActDraft({ ...actDraft, location: e.target.value })}
              required
              className="w-full px-3 py-2 text-sm bg-white border border-[#D7C9B6] rounded-[10px]"
            />
            <textarea
              rows={3}
              placeholder="Mô tả chi tiết *"
              value={actDraft.description || ''}
              onChange={(e) => setActDraft({ ...actDraft, description: e.target.value })}
              required
              className="w-full px-3 py-2 text-sm bg-white border border-[#D7C9B6] rounded-[10px]"
            />
            <select
              value={actDraft.imageUrl || MEDIA_ASSETS.giftConvoy}
              onChange={(e) => setActDraft({ ...actDraft, imageUrl: e.target.value })}
              className="w-full px-3 py-2 text-xs bg-white border border-[#D7C9B6] rounded-[10px]"
            >
              {IMAGE_PRESETS.map((p) => (
                <option key={p.url} value={p.url}>
                  Ảnh: {p.label}
                </option>
              ))}
            </select>
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 text-xs font-semibold bg-[#7A1622] text-[#FBF8F3] rounded-[10px] hover:bg-[#520D16]"
            >
              <Plus className="w-3.5 h-3.5" />
              Lưu hoạt động
            </button>
          </form>

          <div className="lg:col-span-7 divide-y divide-[#E2D5C3] border-t border-[#E2D5C3]">
            {activities.map((item) => (
              <div key={item.id} className="py-4 flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs text-[#6A5D56]">
                    {item.category} · {item.schedule}
                  </p>
                  <p className="font-serif text-lg font-medium text-[#231A17] mt-0.5">
                    {item.title}
                  </p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => setActDraft(item)}
                    className="px-3 py-1.5 text-xs border border-[#D7C9B6] hover:border-[#7A1622] rounded-[10px]"
                  >
                    Sửa
                  </button>
                  <button
                    type="button"
                    onClick={() => void deleteActivity(item.id)}
                    aria-label={`Xóa hoạt động ${item.title}`}
                    className="p-1.5 text-[#B3262E] hover:bg-[#F3ECE1] rounded-[10px]"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 4: SPONSORS CRUD */}
      {activeTab === 'sponsors' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <form onSubmit={handleAddSponsor} className="lg:col-span-5 space-y-4 bg-[#F3ECE1]/60 p-6 rounded-[14px] border border-[#E2D5C3] h-fit">
            <h2 className="font-serif text-xl font-semibold text-[#231A17]">
              Thêm đơn vị đồng hành
            </h2>
            <input
              type="text"
              placeholder="Tên đơn vị / nhà tài trợ *"
              value={spDraft.name || ''}
              onChange={(e) => setSpDraft({ ...spDraft, name: e.target.value })}
              required
              className="w-full px-3 py-2 text-sm bg-white border border-[#D7C9B6] rounded-[10px]"
            />
            <div className="grid grid-cols-2 gap-3">
              <select
                value={spDraft.tier || 'vang'}
                onChange={(e) => setSpDraft({ ...spDraft, tier: e.target.value as SponsorTier })}
                className="px-3 py-2 text-sm bg-white border border-[#D7C9B6] rounded-[10px]"
              >
                {(Object.keys(SPONSOR_TIER_LABELS) as SponsorTier[]).map((t) => (
                  <option key={t} value={t}>
                    {SPONSOR_TIER_LABELS[t].label}
                  </option>
                ))}
              </select>
              <input
                type="text"
                maxLength={6}
                placeholder="Ký hiệu logo (vd: TNX) *"
                value={spDraft.monogram || ''}
                onChange={(e) => setSpDraft({ ...spDraft, monogram: e.target.value })}
                required
                className="px-3 py-2 text-sm bg-white border border-[#D7C9B6] rounded-[10px] uppercase"
              />
            </div>
            <input
              type="text"
              placeholder="Nội dung đồng hành / đóng góp *"
              value={spDraft.contribution || ''}
              onChange={(e) => setSpDraft({ ...spDraft, contribution: e.target.value })}
              required
              className="w-full px-3 py-2 text-sm bg-white border border-[#D7C9B6] rounded-[10px]"
            />
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 text-xs font-semibold bg-[#7A1622] text-[#FBF8F3] rounded-[10px] hover:bg-[#520D16]"
            >
              <Plus className="w-3.5 h-3.5" />
              Lưu đơn vị
            </button>
          </form>

          <div className="lg:col-span-7 divide-y divide-[#E2D5C3] border-t border-[#E2D5C3]">
            {sponsors.map((sp) => (
              <div key={sp.id} className="py-4 flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs text-[#7A1622] font-medium">
                    {SPONSOR_TIER_LABELS[sp.tier].label} · {sp.monogram}
                  </p>
                  <p className="font-serif text-lg font-medium text-[#231A17]">{sp.name}</p>
                  <p className="text-xs text-[#6A5D56]">{sp.contribution}</p>
                </div>
                <button
                  type="button"
                  onClick={() => void deleteSponsor(sp.id)}
                  aria-label={`Xóa đơn vị ${sp.name}`}
                  className="p-1.5 text-[#B3262E] hover:bg-[#F3ECE1] rounded-[10px] shrink-0"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 5: GALLERY CRUD */}
      {activeTab === 'gallery' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <form onSubmit={handleAddGallery} className="lg:col-span-5 space-y-4 bg-[#F3ECE1]/60 p-6 rounded-[14px] border border-[#E2D5C3] h-fit">
            <h2 className="font-serif text-xl font-semibold text-[#231A17]">
              Thêm hình ảnh / video
            </h2>
            <input
              type="text"
              placeholder="Tiêu đề khoảnh khắc *"
              value={galDraft.title || ''}
              onChange={(e) => setGalDraft({ ...galDraft, title: e.target.value })}
              required
              className="w-full px-3 py-2 text-sm bg-white border border-[#D7C9B6] rounded-[10px]"
            />
            <div className="grid grid-cols-2 gap-3">
              <select
                value={galDraft.category || GALLERY_CATEGORIES[1]}
                onChange={(e) => setGalDraft({ ...galDraft, category: e.target.value })}
                className="px-3 py-2 text-xs bg-white border border-[#D7C9B6] rounded-[10px]"
              >
                {GALLERY_CATEGORIES.slice(1).map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
              <select
                value={galDraft.type || 'image'}
                onChange={(e) =>
                  setGalDraft({ ...galDraft, type: e.target.value as 'image' | 'video' })
                }
                className="px-3 py-2 text-xs bg-white border border-[#D7C9B6] rounded-[10px]"
              >
                <option value="image">Hình ảnh</option>
                <option value="video">Video</option>
              </select>
            </div>
            <input
              type="text"
              placeholder="Đường dẫn ảnh / video *"
              value={galDraft.url || ''}
              onChange={(e) =>
                setGalDraft({ ...galDraft, url: e.target.value, thumbnailUrl: e.target.value })
              }
              required
              className="w-full px-3 py-2 text-sm bg-white border border-[#D7C9B6] rounded-[10px]"
            />
            <textarea
              rows={2}
              placeholder="Chú thích ảnh *"
              value={galDraft.caption || ''}
              onChange={(e) => setGalDraft({ ...galDraft, caption: e.target.value })}
              required
              className="w-full px-3 py-2 text-sm bg-white border border-[#D7C9B6] rounded-[10px]"
            />
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 text-xs font-semibold bg-[#7A1622] text-[#FBF8F3] rounded-[10px] hover:bg-[#520D16]"
            >
              <Plus className="w-3.5 h-3.5" />
              Thêm vào thư viện
            </button>
          </form>

          <div className="lg:col-span-7 divide-y divide-[#E2D5C3] border-t border-[#E2D5C3]">
            {gallery.map((item) => (
              <div key={item.id} className="py-4 flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs text-[#6A5D56]">
                    {item.category} · {item.type === 'video' ? 'Video' : 'Ảnh'}
                  </p>
                  <p className="font-serif text-lg font-medium text-[#231A17]">{item.title}</p>
                </div>
                <button
                  type="button"
                  onClick={() => void deleteGalleryItem(item.id)}
                  aria-label={`Xóa tư liệu ${item.title}`}
                  className="p-1.5 text-[#B3262E] hover:bg-[#F3ECE1] rounded-[10px] shrink-0"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 6: REFLECTIONS MODERATION */}
      {activeTab === 'reflections' && (
        <div className="space-y-6">
          <p className="text-sm text-[#5A4E47]">
            Duyệt các cảm nghĩ do tình nguyện viên gửi lên trước khi công khai trên trang <strong>Những trái tim kể chuyện</strong>.
          </p>
          <div className="divide-y divide-[#E2D5C3] border-t border-[#E2D5C3]">
            {reflections.map((r) => (
              <article key={r.id} className="py-6 flex flex-col md:flex-row md:items-start justify-between gap-6">
                <div className="space-y-2 max-w-3xl">
                  <p className="text-xs font-medium">
                    <span
                      className={
                        r.status === 'approved'
                          ? 'text-[#244F38]'
                          : r.status === 'pending'
                            ? 'text-[#9A6E14]'
                            : 'text-[#B3262E]'
                      }
                    >
                      {r.status === 'approved'
                        ? 'Đã công khai'
                        : r.status === 'pending'
                          ? 'Chờ duyệt'
                          : 'Đã từ chối'}
                    </span>
                    <span className="mx-2 text-[#CBBBA5]">·</span>
                    <span className="text-[#6A5D56]">
                      {r.authorName} · {r.teamName}
                    </span>
                  </p>
                  <h3 className="font-serif text-xl font-semibold text-[#231A17]">{r.title}</h3>
                  <p className="font-serif italic text-sm text-[#7A1622]">“{r.quote}”</p>
                  <p className="text-sm text-[#4F433D] leading-relaxed">{r.content}</p>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  {r.status !== 'approved' && (
                    <button
                      type="button"
                      onClick={() => void moderateReflection(r.id, 'approved')}
                      className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold bg-[#244F38] text-[#FBF8F3] rounded-[10px] hover:opacity-90"
                    >
                      <Check className="w-3.5 h-3.5" />
                      Duyệt
                    </button>
                  )}
                  {r.status !== 'rejected' && (
                    <button
                      type="button"
                      onClick={() => void moderateReflection(r.id, 'rejected')}
                      className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium border border-[#D7C9B6] text-[#453933] hover:border-[#B3262E] rounded-[10px]"
                    >
                      <X className="w-3.5 h-3.5" />
                      Từ chối
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => void deleteReflection(r.id)}
                    aria-label={`Xóa cảm nghĩ ${r.title}`}
                    className="p-1.5 text-[#B3262E] hover:bg-[#F3ECE1] rounded-[10px]"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
