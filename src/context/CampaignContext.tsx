import React from 'react';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  setDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
import { onAuthStateChanged, signInWithPopup, signOut, type User } from 'firebase/auth';
import {
  ADMIN_EMAIL,
  auth,
  db,
  googleProvider,
  handleFirestoreError,
  OperationType,
  testConnection,
} from '../firebase';
import {
  INITIAL_SETTINGS,
  SEED_ACTIVITIES,
  SEED_GALLERY,
  SEED_NEWS,
  SEED_REFLECTIONS,
  SEED_SPONSORS,
} from '../data/seedData';
import type {
  CampaignSettings,
  GalleryMedia,
  NewsArticle,
  ProgramActivity,
  ReflectionStatus,
  SponsorPartner,
  VolunteerReflection,
} from '../types/campaign';

interface CampaignContextValue {
  settings: CampaignSettings;
  news: NewsArticle[];
  activities: ProgramActivity[];
  sponsors: SponsorPartner[];
  gallery: GalleryMedia[];
  reflections: VolunteerReflection[];
  user: User | null;
  authReady: boolean;
  isAdmin: boolean;
  dataSyncedFromCloud: boolean;
  toastMessage: string | null;
  notify: (msg: string) => void;
  signInWithGoogle: () => Promise<void>;
  logout: () => Promise<void>;
  refreshPublicData: () => Promise<void>;
  saveSettings: (next: CampaignSettings) => Promise<void>;
  saveNews: (item: NewsArticle) => Promise<void>;
  deleteNews: (id: string) => Promise<void>;
  saveActivity: (item: ProgramActivity) => Promise<void>;
  deleteActivity: (id: string) => Promise<void>;
  saveSponsor: (item: SponsorPartner) => Promise<void>;
  deleteSponsor: (id: string) => Promise<void>;
  saveGalleryItem: (item: GalleryMedia) => Promise<void>;
  deleteGalleryItem: (id: string) => Promise<void>;
  submitReflection: (
    item: Omit<VolunteerReflection, 'id' | 'status' | 'authorUid' | 'submittedAt' | 'updatedAt'>,
  ) => Promise<'cloud' | 'local'>;
  moderateReflection: (id: string, status: ReflectionStatus) => Promise<void>;
  deleteReflection: (id: string) => Promise<void>;
  seedCloudDatabase: () => Promise<void>;
}

const CampaignContext = React.createContext<CampaignContextValue | null>(null);

const nowIso = () => new Date().toISOString();

const makeSafeId = (prefix: string) =>
  `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;

export function CampaignProvider({ children }: { children: React.ReactNode }) {
  const [settings, setSettings] = React.useState<CampaignSettings>(INITIAL_SETTINGS);
  const [news, setNews] = React.useState<NewsArticle[]>(SEED_NEWS);
  const [activities, setActivities] = React.useState<ProgramActivity[]>(SEED_ACTIVITIES);
  const [sponsors, setSponsors] = React.useState<SponsorPartner[]>(SEED_SPONSORS);
  const [gallery, setGallery] = React.useState<GalleryMedia[]>(SEED_GALLERY);
  const [reflections, setReflections] = React.useState<VolunteerReflection[]>(SEED_REFLECTIONS);

  const [user, setUser] = React.useState<User | null>(null);
  const [authReady, setAuthReady] = React.useState(false);
  const [isAdmin, setIsAdmin] = React.useState(false);
  const [dataSyncedFromCloud, setDataSyncedFromCloud] = React.useState(false);
  const [toastMessage, setToastMessage] = React.useState<string | null>(null);

  const notify = React.useCallback((msg: string) => {
    setToastMessage(msg);
  }, []);

  React.useEffect(() => {
    if (!toastMessage) return;
    const t = window.setTimeout(() => setToastMessage(null), 4000);
    return () => window.clearTimeout(t);
  }, [toastMessage]);

  React.useEffect(() => {
    void testConnection();
    const unsub = onAuthStateChanged(auth, async (u) => {
      setUser(u);
      if (u && u.emailVerified) {
        if (u.email === ADMIN_EMAIL) {
          setIsAdmin(true);
        } else {
          try {
            const adminDoc = await getDoc(doc(db, 'admins', u.uid));
            setIsAdmin(adminDoc.exists());
          } catch {
            setIsAdmin(false);
          }
        }
      } else {
        setIsAdmin(false);
      }
      setAuthReady(true);
    });
    return unsub;
  }, []);

  const refreshPublicData = React.useCallback(async () => {
    let anyLoaded = false;
    try {
      const settingsSnap = await getDoc(doc(db, 'settings', 'campaign'));
      if (settingsSnap.exists()) {
        setSettings(settingsSnap.data() as CampaignSettings);
        anyLoaded = true;
      }
    } catch {
      // Keep seed data seamlessly if rules/offline deny
    }

    try {
      const newsQuery = isAdmin
        ? query(collection(db, 'news'), limit(50))
        : query(collection(db, 'news'), where('published', '==', true), limit(50));
      const snap = await getDocs(newsQuery);
      if (!snap.empty) {
        setNews(
          snap.docs
            .map((d) => ({ ...(d.data() as Omit<NewsArticle, 'id'>), id: d.id }))
            .sort((a, b) => (b.createdAt || '').localeCompare(a.createdAt || '')),
        );
        anyLoaded = true;
      }
    } catch {
      // Fallback to seed news
    }

    try {
      const snap = await getDocs(query(collection(db, 'activities'), limit(50)));
      if (!snap.empty) {
        setActivities(
          snap.docs
            .map((d) => ({ ...(d.data() as Omit<ProgramActivity, 'id'>), id: d.id }))
            .sort((a, b) => a.sortOrder - b.sortOrder),
        );
        anyLoaded = true;
      }
    } catch {
      // Fallback
    }

    try {
      const snap = await getDocs(query(collection(db, 'sponsors'), limit(60)));
      if (!snap.empty) {
        setSponsors(
          snap.docs
            .map((d) => ({ ...(d.data() as Omit<SponsorPartner, 'id'>), id: d.id }))
            .sort((a, b) => a.sortOrder - b.sortOrder),
        );
        anyLoaded = true;
      }
    } catch {
      // Fallback
    }

    try {
      const snap = await getDocs(query(collection(db, 'gallery'), limit(60)));
      if (!snap.empty) {
        setGallery(snap.docs.map((d) => ({ ...(d.data() as Omit<GalleryMedia, 'id'>), id: d.id })));
        anyLoaded = true;
      }
    } catch {
      // Fallback
    }

    try {
      const refQuery = isAdmin
        ? query(collection(db, 'reflections'), limit(60))
        : query(collection(db, 'reflections'), where('status', '==', 'approved'), limit(60));
      const snap = await getDocs(refQuery);
      if (!snap.empty) {
        setReflections(
          snap.docs
            .map((d) => ({ ...(d.data() as Omit<VolunteerReflection, 'id'>), id: d.id }))
            .sort((a, b) => (b.submittedAt || '').localeCompare(a.submittedAt || '')),
        );
        anyLoaded = true;
      }
    } catch {
      // Fallback
    }

    setDataSyncedFromCloud(anyLoaded);
  }, [isAdmin]);

  React.useEffect(() => {
    if (authReady) {
      void refreshPublicData();
    }
  }, [authReady, refreshPublicData]);

  const signInWithGoogle = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
      notify('Đăng nhập tài khoản Google thành công.');
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Không thể đăng nhập lúc này.';
      notify(message.includes('popup-closed') ? 'Đã hủy cửa sổ đăng nhập.' : 'Đăng nhập chưa hoàn tất, vui lòng thử lại.');
    }
  };

  const logout = async () => {
    await signOut(auth);
    notify('Đã đăng xuất tài khoản.');
  };

  const saveSettings = async (next: CampaignSettings) => {
    const payload: CampaignSettings = {
      ...next,
      volunteersCount: Math.round(next.volunteersCount),
      householdsCount: Math.round(next.householdsCount),
      giftPackagesCount: Math.round(next.giftPackagesCount),
      activitiesCount: Math.round(next.activitiesCount),
      updatedAt: nowIso(),
      updatedBy: user?.uid || 'local-admin',
    };
    setSettings(payload);
    if (isAdmin && user) {
      try {
        await setDoc(doc(db, 'settings', 'campaign'), payload);
        setDataSyncedFromCloud(true);
        notify('Đã cập nhật thông tin và số liệu chương trình lên Firestore.');
        return;
      } catch (error) {
        handleFirestoreError(error, OperationType.WRITE, 'settings/campaign');
      }
    }
    notify('Đã cập nhật giao diện cục bộ (đăng nhập Admin để lưu đồng bộ đám mây).');
  };

  const saveNews = async (item: NewsArticle) => {
    const id = item.id || makeSafeId('news');
    const createdAt = item.createdAt || nowIso();
    const updatedAt = nowIso();
    const docData = {
      title: item.title.trim(),
      category: item.category,
      excerpt: item.excerpt.trim(),
      content: item.content.trim(),
      dateLabel: item.dateLabel.trim(),
      authorName: item.authorName.trim(),
      imageUrl: item.imageUrl.trim(),
      featured: Boolean(item.featured),
      published: Boolean(item.published),
      createdAt,
      updatedAt,
    };
    setNews((prev) => {
      const exists = prev.some((x) => x.id === id);
      const next = { ...docData, id };
      return exists ? prev.map((x) => (x.id === id ? next : x)) : [next, ...prev];
    });
    if (isAdmin && user) {
      try {
        await setDoc(doc(db, 'news', id), docData);
        notify('Đã lưu bài viết lên hệ thống.');
        return;
      } catch (error) {
        handleFirestoreError(error, OperationType.WRITE, `news/${id}`);
      }
    }
    notify('Đã lưu bài viết vào phiên làm việc hiện tại.');
  };

  const deleteNews = async (id: string) => {
    setNews((prev) => prev.filter((x) => x.id !== id));
    if (isAdmin && user) {
      try {
        await deleteDoc(doc(db, 'news', id));
        notify('Đã xóa bài viết.');
        return;
      } catch (error) {
        handleFirestoreError(error, OperationType.DELETE, `news/${id}`);
      }
    }
    notify('Đã xóa bài viết khỏi phiên làm việc.');
  };

  const saveActivity = async (item: ProgramActivity) => {
    const id = item.id || makeSafeId('act');
    const docData = {
      title: item.title.trim(),
      category: item.category.trim(),
      schedule: item.schedule.trim(),
      location: item.location.trim(),
      description: item.description.trim(),
      imageUrl: item.imageUrl.trim(),
      sortOrder: Math.round(item.sortOrder),
      updatedAt: nowIso(),
    };
    setActivities((prev) => {
      const exists = prev.some((x) => x.id === id);
      const next = { ...docData, id };
      const arr = exists ? prev.map((x) => (x.id === id ? next : x)) : [...prev, next];
      return arr.sort((a, b) => a.sortOrder - b.sortOrder);
    });
    if (isAdmin && user) {
      try {
        await setDoc(doc(db, 'activities', id), docData);
        notify('Đã lưu hoạt động lên hệ thống.');
        return;
      } catch (error) {
        handleFirestoreError(error, OperationType.WRITE, `activities/${id}`);
      }
    }
    notify('Đã lưu hoạt động trong phiên hiện tại.');
  };

  const deleteActivity = async (id: string) => {
    setActivities((prev) => prev.filter((x) => x.id !== id));
    if (isAdmin && user) {
      try {
        await deleteDoc(doc(db, 'activities', id));
        notify('Đã xóa hoạt động.');
        return;
      } catch (error) {
        handleFirestoreError(error, OperationType.DELETE, `activities/${id}`);
      }
    }
    notify('Đã xóa hoạt động.');
  };

  const saveSponsor = async (item: SponsorPartner) => {
    const id = item.id || makeSafeId('sp');
    const docData: Omit<SponsorPartner, 'id'> = {
      name: item.name.trim(),
      tier: item.tier,
      contribution: item.contribution.trim(),
      monogram: item.monogram.trim().toUpperCase().slice(0, 8),
      website: (item.website || '').trim(),
      sortOrder: Math.round(item.sortOrder),
      updatedAt: nowIso(),
    };
    setSponsors((prev) => {
      const exists = prev.some((x) => x.id === id);
      const next = { ...docData, id };
      const arr = exists ? prev.map((x) => (x.id === id ? next : x)) : [...prev, next];
      return arr.sort((a, b) => a.sortOrder - b.sortOrder);
    });
    if (isAdmin && user) {
      try {
        await setDoc(doc(db, 'sponsors', id), docData);
        notify('Đã lưu đơn vị đồng hành.');
        return;
      } catch (error) {
        handleFirestoreError(error, OperationType.WRITE, `sponsors/${id}`);
      }
    }
    notify('Đã lưu đơn vị đồng hành trong phiên hiện tại.');
  };

  const deleteSponsor = async (id: string) => {
    setSponsors((prev) => prev.filter((x) => x.id !== id));
    if (isAdmin && user) {
      try {
        await deleteDoc(doc(db, 'sponsors', id));
        notify('Đã xóa đơn vị đồng hành.');
        return;
      } catch (error) {
        handleFirestoreError(error, OperationType.DELETE, `sponsors/${id}`);
      }
    }
    notify('Đã xóa đơn vị đồng hành.');
  };

  const saveGalleryItem = async (item: GalleryMedia) => {
    const id = item.id || makeSafeId('gal');
    const docData: Omit<GalleryMedia, 'id'> = {
      title: item.title.trim(),
      category: item.category.trim(),
      type: item.type,
      url: item.url.trim(),
      thumbnailUrl: (item.thumbnailUrl || item.url).trim(),
      caption: item.caption.trim(),
      locationLabel: (item.locationLabel || '').trim(),
      dateLabel: (item.dateLabel || '').trim(),
      aspect: item.aspect,
      updatedAt: nowIso(),
    };
    setGallery((prev) => {
      const exists = prev.some((x) => x.id === id);
      const next = { ...docData, id };
      return exists ? prev.map((x) => (x.id === id ? next : x)) : [next, ...prev];
    });
    if (isAdmin && user) {
      try {
        await setDoc(doc(db, 'gallery', id), docData);
        notify('Đã lưu tư liệu vào thư viện.');
        return;
      } catch (error) {
        handleFirestoreError(error, OperationType.WRITE, `gallery/${id}`);
      }
    }
    notify('Đã lưu tư liệu vào phiên hiện tại.');
  };

  const deleteGalleryItem = async (id: string) => {
    setGallery((prev) => prev.filter((x) => x.id !== id));
    if (isAdmin && user) {
      try {
        await deleteDoc(doc(db, 'gallery', id));
        notify('Đã xóa tư liệu.');
        return;
      } catch (error) {
        handleFirestoreError(error, OperationType.DELETE, `gallery/${id}`);
      }
    }
    notify('Đã xóa tư liệu.');
  };

  const submitReflection = async (
    item: Omit<VolunteerReflection, 'id' | 'status' | 'authorUid' | 'submittedAt' | 'updatedAt'>,
  ): Promise<'cloud' | 'local'> => {
    const id = makeSafeId('ref');
    const stamp = nowIso();
    const record: VolunteerReflection = {
      ...item,
      id,
      status: 'pending',
      authorUid: user?.uid || 'guest-local',
      submittedAt: stamp,
      updatedAt: stamp,
    };
    setReflections((prev) => [record, ...prev]);

    if (user && user.emailVerified) {
      const firestorePayload = {
        authorName: item.authorName.trim(),
        teamName: item.teamName.trim(),
        roleTitle: (item.roleTitle || '').trim(),
        title: item.title.trim(),
        quote: item.quote.trim(),
        content: item.content.trim(),
        imageUrl: (item.imageUrl || '').trim(),
        status: 'pending',
        authorUid: user.uid,
        submittedAt: stamp,
        updatedAt: stamp,
      };
      try {
        await setDoc(doc(db, 'reflections', id), firestorePayload);
        notify('Đã gửi cảm nghĩ thành công. Ban Biên tập sẽ duyệt trước khi hiển thị công khai.');
        return 'cloud';
      } catch (error) {
        handleFirestoreError(error, OperationType.CREATE, `reflections/${id}`);
      }
    }
    notify('Đã ghi nhận cảm nghĩ ở chế độ xem trước. Đăng nhập Google để gửi trực tiếp vào hệ thống duyệt.');
    return 'local';
  };

  const moderateReflection = async (id: string, status: ReflectionStatus) => {
    const target = reflections.find((r) => r.id === id);
    if (!target) return;
    const updatedAt = nowIso();
    setReflections((prev) =>
      prev.map((r) => (r.id === id ? { ...r, status, updatedAt } : r)),
    );
    if (isAdmin && user) {
      try {
        await setDoc(doc(db, 'reflections', id), {
          authorName: target.authorName,
          teamName: target.teamName,
          roleTitle: target.roleTitle || '',
          title: target.title,
          quote: target.quote,
          content: target.content,
          imageUrl: target.imageUrl || '',
          status,
          authorUid: target.authorUid,
          submittedAt: target.submittedAt,
          updatedAt,
        });
        notify(
          status === 'approved'
            ? 'Đã duyệt và công khai cảm nghĩ.'
            : status === 'rejected'
              ? 'Đã chuyển cảm nghĩ sang trạng thái từ chối.'
              : 'Đã chuyển về hàng chờ duyệt.',
        );
        return;
      } catch (error) {
        handleFirestoreError(error, OperationType.UPDATE, `reflections/${id}`);
      }
    }
    notify('Đã cập nhật trạng thái duyệt cục bộ.');
  };

  const deleteReflection = async (id: string) => {
    setReflections((prev) => prev.filter((r) => r.id !== id));
    if (isAdmin && user) {
      try {
        await deleteDoc(doc(db, 'reflections', id));
        notify('Đã xóa cảm nghĩ.');
        return;
      } catch (error) {
        handleFirestoreError(error, OperationType.DELETE, `reflections/${id}`);
      }
    }
    notify('Đã xóa cảm nghĩ.');
  };

  const seedCloudDatabase = async () => {
    if (!isAdmin || !user) {
      notify('Vui lòng đăng nhập bằng tài khoản Quản trị viên để đồng bộ dữ liệu mẫu.');
      return;
    }
    try {
      const batch = writeBatch(db);
      const stamp = nowIso();

      batch.set(doc(db, 'settings', 'campaign'), {
        ...INITIAL_SETTINGS,
        updatedAt: stamp,
        updatedBy: user.uid,
      });

      for (const item of SEED_NEWS.slice(0, 5)) {
        const { id, ...rest } = item;
        batch.set(doc(db, 'news', id), { ...rest, createdAt: stamp, updatedAt: stamp });
      }
      for (const item of SEED_ACTIVITIES.slice(0, 6)) {
        const { id, ...rest } = item;
        batch.set(doc(db, 'activities', id), { ...rest, updatedAt: stamp });
      }
      for (const item of SEED_SPONSORS.slice(0, 10)) {
        const { id, ...rest } = item;
        batch.set(doc(db, 'sponsors', id), { ...rest, updatedAt: stamp });
      }
      for (const item of SEED_GALLERY.slice(0, 8)) {
        const { id, ...rest } = item;
        batch.set(doc(db, 'gallery', id), { ...rest, updatedAt: stamp });
      }
      for (const item of SEED_REFLECTIONS.slice(0, 4)) {
        const { id, ...rest } = item;
        batch.set(doc(db, 'reflections', id), {
          ...rest,
          authorUid: user.uid,
          updatedAt: stamp,
        });
      }

      await batch.commit();
      setDataSyncedFromCloud(true);
      notify('Đã đồng bộ toàn bộ dữ liệu mẫu Xuân Yêu Thương 2027 lên Firestore.');
      await refreshPublicData();
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, 'batch_seed');
    }
  };

  return (
    <CampaignContext.Provider
      value={{
        settings,
        news,
        activities,
        sponsors,
        gallery,
        reflections,
        user,
        authReady,
        isAdmin,
        dataSyncedFromCloud,
        toastMessage,
        notify,
        signInWithGoogle,
        logout,
        refreshPublicData,
        saveSettings,
        saveNews,
        deleteNews,
        saveActivity,
        deleteActivity,
        saveSponsor,
        deleteSponsor,
        saveGalleryItem,
        deleteGalleryItem,
        submitReflection,
        moderateReflection,
        deleteReflection,
        seedCloudDatabase,
      }}
    >
      {children}
    </CampaignContext.Provider>
  );
}

export function useCampaign() {
  const ctx = React.useContext(CampaignContext);
  if (!ctx) {
    throw new Error('useCampaign must be used inside CampaignProvider');
  }
  return ctx;
}
