# Security Specification – Xuân Yêu Thương 2027 (Firestore Rules)

## 1. Data Invariants

1. **Global Default-Deny**: Any path not explicitly matched is denied for both read and write.
2. **Admin Privilege Integrity**:
   - Administrative writes (`settings`, `news`, `activities`, `sponsors`, `gallery`, moderation of `reflections`) require `request.auth != null`, `request.auth.token.email_verified == true`, AND either bootstrap email match (`ngobaonguyen.qnu@gmail.com`) or existence in `/admins/{uid}`.
   - Client applications cannot write to `/admins/{uid}`.
3. **Volunteer Reflection Lifecycle**:
   - Unauthenticated visitors and standard users can list/read ONLY `status == 'approved'` reflections.
   - Verified signed-in authors can read their own submitted reflections and create a new reflection strictly with `status == 'pending'`, `authorUid == request.auth.uid`, and valid length bounds.
   - Non-admin users cannot approve, reject, or spoof another user's `authorUid`.
   - Terminal status (`approved`/`rejected`) can only be transitioned by an Admin.
4. **Published News Isolation**:
   - Public users may read/list only `published == true` news articles. Drafts are restricted to Admins.
5. **Path & Size Hardening**:
   - Every single-document ID (`newsId`, `activityId`, `sponsorId`, `itemId`, `reflectionId`, `docId`) validates `isValidId(id)` (`^[a-zA-Z0-9_\-]+$`, max 128 chars).
   - Every string field enforces strict `min`/`max` `.size()` matching `firebase-blueprint.json`.

## 2. The "Dirty Dozen" Adversarial Payloads

1. **Anonymous Admin Spoof**: Write to `/settings/campaign` without auth -> `PERMISSION_DENIED`.
2. **Unverified Admin Email Spoof**: Write to `/news/n1` with `email: 'ngobaonguyen.qnu@gmail.com'` and `email_verified: false` -> `PERMISSION_DENIED`.
3. **Self-Approved Reflection**: Create `/reflections/r1` as regular user with `status: 'approved'` -> `PERMISSION_DENIED`.
4. **Author UID Spoofing**: Create `/reflections/r2` with `authorUid: 'other-user-uid'` -> `PERMISSION_DENIED`.
5. **Shadow Field Injection**: Create `/reflections/r3` with extra field `isAdmin: true` -> `PERMISSION_DENIED`.
6. **Admin List Scraping of Drafts**: Public list query on `/news` without `where('published', '==', true)` -> `PERMISSION_DENIED`.
7. **Unapproved Reflection Scraping**: Public list query on `/reflections` without `where('status', '==', 'approved')` -> `PERMISSION_DENIED`.
8. **Invalid Document ID Poisoning**: Create `/activities/bad$id!!` or >128 char ID -> `PERMISSION_DENIED`.
9. **Oversized Content DoW**: Create `/reflections/r4` with `content` > 3000 chars -> `PERMISSION_DENIED`.
10. **Negative Impact Metric**: Update `/settings/campaign` with `giftPackagesCount: -5` -> `PERMISSION_DENIED`.
11. **Privilege Escalation on `/admins`**: Authenticated user attempts `setDoc('/admins/' + uid, { role: 'admin' })` -> `PERMISSION_DENIED`.
12. **Type Poisoning on Update**: Update `/sponsors/s1` setting `tier: 'ultra_vip'` (outside enum) -> `PERMISSION_DENIED`.
