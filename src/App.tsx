import React from 'react';
import { MotionConfig } from 'framer-motion';
import { CampaignProvider, useCampaign } from './context/CampaignContext';
import type { PageRoute } from './types/campaign';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { LoadingCurtain } from './components/SpringMotion';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ActivitiesPage } from './pages/ActivitiesPage';
import { VolunteersPage } from './pages/VolunteersPage';
import { PartnersPage } from './pages/PartnersPage';
import { MapJourneyPage } from './pages/MapJourneyPage';
import { GalleryPage } from './pages/GalleryPage';
import { ReflectionsPage } from './pages/ReflectionsPage';
import { NewsPage } from './pages/NewsPage';
import { BrandIdentityPage } from './pages/BrandIdentityPage';
import { AdminPage } from './pages/AdminPage';

const VALID_ROUTES: PageRoute[] = [
  'home',
  'about',
  'activities',
  'volunteers',
  'partners',
  'map',
  'gallery',
  'reflections',
  'news',
  'brand',
  'admin',
];

function readRouteFromPath(): PageRoute {
  const path = window.location.pathname.replace(/^\/+|\/+$/g, '').trim();
  if (path === 'GioiThieu' || path.toLowerCase() === 'about') return 'about';
  if (path === 'HoatDong' || path.toLowerCase() === 'activities') return 'activities';
  return VALID_ROUTES.includes(path as PageRoute) ? (path as PageRoute) : 'home';
}

function getPathForRoute(page: PageRoute): string {
  if (page === 'home') return '/';
  if (page === 'about') return '/GioiThieu';
  if (page === 'activities') return '/HoatDong';
  return `/${page}`;
}

function AppShell() {
  const [currentPage, setCurrentPage] = React.useState<PageRoute>(() => readRouteFromPath());
  const { toastMessage } = useCampaign();

  React.useEffect(() => {
    // Chuẩn hóa các đường dẫn cũ và liên kết hash về URL chính thức.
    const legacyHash = window.location.hash.replace(/^#\/?/, '').trim() as PageRoute;
    if (VALID_ROUTES.includes(legacyHash)) {
      const nextPath = getPathForRoute(legacyHash);
      window.history.replaceState({}, '', nextPath);
      setCurrentPage(legacyHash);
    } else if (window.location.pathname.replace(/^\/+|\/+$/g, '').toLowerCase() === 'about') {
      window.history.replaceState({}, '', '/GioiThieu');
    }

    const onPopState = () => setCurrentPage(readRouteFromPath());
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = (page: PageRoute) => {
    const nextPath = getPathForRoute(page);
    if (window.location.pathname !== nextPath || window.location.hash) {
      window.history.pushState({}, '', nextPath);
    }
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#FFF8EC] text-[#241714]">
        <LoadingCurtain />
        <Header currentPage={currentPage} onNavigate={navigate} />

        <main className="flex-1">
        {currentPage === 'home' && <HomePage onNavigate={navigate} />}
        {currentPage === 'about' && <AboutPage onNavigate={navigate} />}
        {currentPage === 'activities' && <ActivitiesPage />}
        {currentPage === 'volunteers' && <VolunteersPage />}
        {currentPage === 'partners' && <PartnersPage />}
        {currentPage === 'map' && <MapJourneyPage />}
        {currentPage === 'gallery' && <GalleryPage />}
        {currentPage === 'reflections' && <ReflectionsPage />}
        {currentPage === 'news' && <NewsPage />}
        {currentPage === 'brand' && <BrandIdentityPage />}
        {currentPage === 'admin' && <AdminPage />}
      </main>

        <Footer onNavigate={navigate} flushTop={currentPage === 'home'} />

        {toastMessage && (
          <div
            role="status"
            aria-live="polite"
            className="fixed bottom-5 right-5 z-50 max-w-sm bg-[#241714] text-[#FFF8EC] px-5 py-3.5 text-sm rounded-[12px] shadow-lg border border-[#EED08E]/40"
          >
            {toastMessage}
          </div>
        )}
      </div>
    </MotionConfig>
  );
}

class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-[#FBF8F3] text-[#231A17] p-8 text-center">
          <div className="max-w-md space-y-4">
            <h1 className="font-serif text-3xl text-[#7A1622]">Đã xảy ra sự cố hiển thị</h1>
            <p className="text-sm text-[#5A4E47]">
              Vui lòng tải lại trang để tiếp tục khám phá chương trình Xuân Yêu Thương 2027.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="btn-primary text-sm"
            >
              Tải lại trang
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

export default function App() {
  return (
    <ErrorBoundary>
      <CampaignProvider>
        <AppShell />
      </CampaignProvider>
    </ErrorBoundary>
  );
}
