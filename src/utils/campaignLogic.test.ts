import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeRouteDistanceKm,
  filterByCategory,
  formatNumberVN,
  groupSponsorsByTier,
  sanitizeExternalUrl,
  slugifyTitle,
  validateCampaignStats,
  validateReflectionInput,
} from './campaignLogic';

test('formatNumberVN formats integers using Vietnamese locale separators', () => {
  assert.equal(formatNumberVN(320), '320');
  assert.equal(formatNumberVN(1250), '1.250');
  assert.equal(formatNumberVN(0), '0');
});

test('filterByCategory returns all items for default label and filters accurately otherwise', () => {
  const items = [
    { id: '1', category: 'Quà Tết' },
    { id: '2', category: 'Trẻ em' },
    { id: '3', category: 'Quà Tết' },
  ];
  assert.equal(filterByCategory(items, 'Tất cả').length, 3);
  assert.deepEqual(
    filterByCategory(items, 'Quà Tết').map((x) => x.id),
    ['1', '3'],
  );
});

test('groupSponsorsByTier groups and sorts by sortOrder', () => {
  const grouped = groupSponsorsByTier([
    { id: '2', name: 'B', tier: 'vang', contribution: 'Quà', monogram: 'B', sortOrder: 2 },
    { id: '1', name: 'A', tier: 'vang', contribution: 'Quà', monogram: 'A', sortOrder: 1 },
    { id: '3', name: 'C', tier: 'kim_cuong', contribution: 'Kinh phí', monogram: 'C', sortOrder: 1 },
  ]);
  assert.equal(grouped.kim_cuong.length, 1);
  assert.deepEqual(
    grouped.vang.map((s) => s.name),
    ['A', 'B'],
  );
  assert.equal(grouped.bac.length, 0);
});

test('validateReflectionInput rejects short inputs and accepts valid Vietnamese submissions', () => {
  const invalid = validateReflectionInput({
    authorName: 'A',
    teamName: '',
    title: 'Hi',
    quote: 'Ngắn',
    content: 'Chưa đủ dài',
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.authorName);
  assert.ok(invalid.errors.teamName);
  assert.ok(invalid.errors.title);
  assert.ok(invalid.errors.quote);
  assert.ok(invalid.errors.content);

  const valid = validateReflectionInput({
    authorName: 'Nguyễn Minh Anh',
    teamName: 'Ban Truyền thông',
    title: 'Ánh mắt sáng trong buổi sớm Làng Châu',
    quote: 'Mùa xuân đẹp nhất là mùa xuân được trao đi bằng tất cả sự chân thành.',
    content: 'Đêm giao lưu bên nhà rông Làng Châu khiến tôi hiểu thế nào là hơi ấm cộng đồng.',
  });
  assert.equal(valid.valid, true);
  assert.equal(Object.keys(valid.errors).length, 0);
});

test('validateCampaignStats enforces non-negative integer ranges', () => {
  assert.equal(
    validateCampaignStats({
      volunteersCount: 68,
      householdsCount: 150,
      giftPackagesCount: 320,
      activitiesCount: 12,
    }).valid,
    true,
  );
  assert.equal(
    validateCampaignStats({
      volunteersCount: -1,
      householdsCount: 150,
      giftPackagesCount: 320.5,
      activitiesCount: 12,
    }).valid,
    false,
  );
});

test('slugifyTitle strips Vietnamese diacritics safely', () => {
  assert.equal(slugifyTitle('Chở Xuân về Làng Châu 2027!'), 'cho-xuan-ve-lang-chau-2027');
  assert.equal(slugifyTitle('Đoàn Tình Nguyện'), 'doan-tinh-nguyen');
});

test('sanitizeExternalUrl blocks dangerous protocols', () => {
  assert.equal(sanitizeExternalUrl('javascript:alert(1)'), '#');
  assert.equal(sanitizeExternalUrl('data:text/html,hi'), '#');
  assert.equal(
    sanitizeExternalUrl('https://xuanyeuthuong2027.clbnhunguoiban.io.vn'),
    'https://xuanyeuthuong2027.clbnhunguoiban.io.vn/',
  );
  assert.equal(sanitizeExternalUrl('/tin-tuc'), '/tin-tuc');
});

test('computeRouteDistanceKm calculates realistic distance across Gia Lai checkpoints', () => {
  const km = computeRouteDistanceKm([
    { lat: 13.7829, lng: 109.2197 }, // Quy Nhơn
    { lat: 13.9562, lng: 108.6594 }, // Kông Chro
    { lat: 13.8645, lng: 108.6025 }, // Chư Krey - Làng Châu
  ]);
  assert.ok(km > 55 && km < 90, `Expected 55-90km straight-line sum, got ${km}`);
});
