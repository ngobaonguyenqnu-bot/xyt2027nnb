import type {
  CampaignSettings,
  JourneyStop,
  SponsorPartner,
  SponsorTier,
  ValidationResult,
} from '../types/campaign';

export function formatNumberVN(value: number): string {
  if (!Number.isFinite(value)) return '0';
  return new Intl.NumberFormat('vi-VN').format(Math.round(value));
}

export function filterByCategory<T extends { category: string }>(
  items: T[],
  category: string,
  allLabel = 'Tất cả',
): T[] {
  if (!category || category === allLabel) return items;
  return items.filter((item) => item.category === category);
}

export function groupSponsorsByTier(
  sponsors: SponsorPartner[],
): Record<SponsorTier, SponsorPartner[]> {
  const grouped: Record<SponsorTier, SponsorPartner[]> = {
    kim_cuong: [],
    vang: [],
    bac: [],
    dong: [],
    bao_tro: [],
  };
  for (const sponsor of sponsors) {
    if (grouped[sponsor.tier]) {
      grouped[sponsor.tier].push(sponsor);
    }
  }
  for (const key of Object.keys(grouped) as SponsorTier[]) {
    grouped[key].sort((a, b) => a.sortOrder - b.sortOrder);
  }
  return grouped;
}

export const REFLECTION_BOUNDS = {
  authorName: { min: 2, max: 100 },
  teamName: { min: 2, max: 100 },
  roleTitle: { min: 0, max: 100 },
  title: { min: 4, max: 160 },
  quote: { min: 10, max: 360 },
  content: { min: 20, max: 3000 },
} as const;

export function validateReflectionInput(input: {
  authorName: string;
  teamName: string;
  roleTitle?: string;
  title: string;
  quote: string;
  content: string;
}): ValidationResult {
  const errors: Record<string, string> = {};
  const name = input.authorName.trim();
  const team = input.teamName.trim();
  const title = input.title.trim();
  const quote = input.quote.trim();
  const content = input.content.trim();

  if (name.length < REFLECTION_BOUNDS.authorName.min) {
    errors.authorName = 'Vui lòng nhập họ và tên (tối thiểu 2 ký tự).';
  } else if (name.length > REFLECTION_BOUNDS.authorName.max) {
    errors.authorName = 'Họ và tên không vượt quá 100 ký tự.';
  }

  if (team.length < REFLECTION_BOUNDS.teamName.min) {
    errors.teamName = 'Vui lòng chọn hoặc nhập ban/đội hình hoạt động.';
  } else if (team.length > REFLECTION_BOUNDS.teamName.max) {
    errors.teamName = 'Tên ban không vượt quá 100 ký tự.';
  }

  if (title.length < REFLECTION_BOUNDS.title.min) {
    errors.title = 'Tiêu đề cảm nghĩ cần ít nhất 4 ký tự.';
  } else if (title.length > REFLECTION_BOUNDS.title.max) {
    errors.title = 'Tiêu đề không vượt quá 160 ký tự.';
  }

  if (quote.length < REFLECTION_BOUNDS.quote.min) {
    errors.quote = 'Câu trích dẫn ngắn cần ít nhất 10 ký tự.';
  } else if (quote.length > REFLECTION_BOUNDS.quote.max) {
    errors.quote = 'Câu trích dẫn không vượt quá 360 ký tự.';
  }

  if (content.length < REFLECTION_BOUNDS.content.min) {
    errors.content = 'Nội dung chia sẻ cần tối thiểu 20 ký tự.';
  } else if (content.length > REFLECTION_BOUNDS.content.max) {
    errors.content = 'Nội dung chia sẻ không vượt quá 3.000 ký tự.';
  }

  return { valid: Object.keys(errors).length === 0, errors };
}

export function validateCampaignStats(
  stats: Pick<
    CampaignSettings,
    'volunteersCount' | 'householdsCount' | 'giftPackagesCount' | 'activitiesCount'
  >,
): ValidationResult {
  const errors: Record<string, string> = {};
  const fields: Array<[keyof typeof stats, string, number]> = [
    ['volunteersCount', 'Số tình nguyện viên', 100000],
    ['householdsCount', 'Số hộ dân được hỗ trợ', 100000],
    ['giftPackagesCount', 'Số phần quà trao tặng', 500000],
    ['activitiesCount', 'Số hoạt động triển khai', 1000],
  ];
  for (const [key, label, max] of fields) {
    const val = stats[key];
    if (!Number.isInteger(val) || val < 0 || val > max) {
      errors[key] = `${label} phải là số nguyên từ 0 đến ${formatNumberVN(max)}.`;
    }
  }
  return { valid: Object.keys(errors).length === 0, errors };
}

export function slugifyTitle(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 64);
}

export function sanitizeExternalUrl(url: string): string {
  const trimmed = url.trim();
  if (!trimmed) return '#';
  if (trimmed.startsWith('/')) return trimmed;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
    return '#';
  } catch {
    return '#';
  }
}

export function computeRouteDistanceKm(stops: Pick<JourneyStop, 'lat' | 'lng'>[]): number {
  if (stops.length < 2) return 0;
  const R = 6371;
  let total = 0;
  for (let i = 1; i < stops.length; i++) {
    const a = stops[i - 1];
    const b = stops[i];
    const dLat = ((b.lat - a.lat) * Math.PI) / 180;
    const dLng = ((b.lng - a.lng) * Math.PI) / 180;
    const lat1 = (a.lat * Math.PI) / 180;
    const lat2 = (b.lat * Math.PI) / 180;
    const sinLat = Math.sin(dLat / 2);
    const sinLng = Math.sin(dLng / 2);
    const h = sinLat * sinLat + Math.cos(lat1) * Math.cos(lat2) * sinLng * sinLng;
    const c = 2 * Math.atan2(Math.sqrt(h), Math.sqrt(1 - h));
    total += R * c;
  }
  return Math.round(total * 10) / 10;
}

export const SPONSOR_TIER_LABELS: Record<SponsorTier, { label: string; subtitle: string }> = {
  kim_cuong: {
    label: 'Nhà tài trợ Kim cương',
    subtitle: 'Đơn vị đồng hành chiến lược cùng toàn bộ hành trình',
  },
  vang: {
    label: 'Nhà tài trợ Vàng',
    subtitle: 'Đóng góp nguồn lực trọng điểm cho các phần quà Tết',
  },
  bac: {
    label: 'Nhà tài trợ Bạc',
    subtitle: 'Hỗ trợ nhu yếu phẩm và học bổng cho trẻ em Làng Châu',
  },
  dong: {
    label: 'Nhà tài trợ Đồng',
    subtitle: 'Chung tay gửi trao hơi ấm mùa xuân đến từng hộ dân',
  },
  bao_tro: {
    label: 'Đơn vị bảo trợ & hỗ trợ truyền thông',
    subtitle: 'Lan tỏa tinh thần tương thân tương ái đến cộng đồng',
  },
};
