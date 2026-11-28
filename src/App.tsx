import { useEffect } from 'react';
import { ConfigProvider } from 'antd';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { landingTheme } from './theme';
import { pageForPath } from './siteMeta';
import { COPY, LocaleContext, LOCALES, localePath, parsePath, persistLocale } from './i18n';
import SiteHeader from './components/SiteHeader';
import SiteFooter from './components/SiteFooter';
import HomePage from './pages/HomePage';
import FeaturesPage from './pages/FeaturesPage';
import NeighboursPage from './pages/NeighboursPage';
import ManifestoPage from './pages/ManifestoPage';
import LegalPage from './pages/LegalPage';
import NotFoundPage from './pages/NotFoundPage';
// Brand fonts, self-hosted (no Google Fonts requests), then the site's styles.
import '@fontsource/plus-jakarta-sans/600.css';
import '@fontsource/plus-jakarta-sans/700.css';
import '@fontsource/plus-jakarta-sans/800.css';
import '@fontsource/inter/400.css';
import '@fontsource/inter/500.css';
import '@fontsource/inter/600.css';
import './styles.css';

/** Keeps title/description/lang in sync on client-side navigation (prerendered
 *  pages already ship the correct head; this covers SPA transitions). */
function HeadSync() {
  const { pathname } = useLocation();
  useEffect(() => {
    const meta = pageForPath(pathname);
    document.title = meta.title;
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute('content', meta.description);
    document.documentElement.lang = meta.locale;
    // Seed the *.condoclar.eu language cookie with the language the visitor is
    // actually reading, so the app opens in it after sign-up. Implicit — an
    // existing cookie (their choice, here or in the app) is never overwritten.
    persistLocale(meta.locale);
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  const { pathname } = useLocation();
  const { locale } = parsePath(pathname);

  return (
    <LocaleContext.Provider value={locale}>
      <ConfigProvider theme={landingTheme}>
        <HeadSync />
        <SiteHeader />
        <Routes>
          {LOCALES.map((code) => (
            <Route key={code} path={localePath(code, '/')}>
              <Route index element={<HomePage />} />
              {/* The site speaks to management companies throughout now; the old page leads home. */}
              <Route path="management-companies" element={<Navigate to={localePath(code, '/')} replace />} />
              <Route path="features" element={<FeaturesPage />} />
              <Route path="neighbours" element={<NeighboursPage />} />
              <Route path="manifesto" element={<ManifestoPage />} />
              {COPY[code].legal && <Route path="privacy" element={<LegalPage doc="privacy" />} />}
              {COPY[code].legal && <Route path="terms" element={<LegalPage doc="terms" />} />}
            </Route>
          ))}
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
        <SiteFooter />
      </ConfigProvider>
    </LocaleContext.Provider>
  );
}
