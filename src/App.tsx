/**
 * Top-level route table for the portfolio SPA.
 * Each section is a real URL so refresh, back/forward, and sharing work without global JS handlers.
 */
import { Route, Routes } from 'react-router-dom';
import { SiteLayout } from './components/SiteLayout';
import { useDocumentTitle } from './hooks/useDocumentTitle';
import { AboutPage } from './pages/AboutPage';
import { CodePage } from './pages/CodePage';
import { CvPage } from './pages/CvPage';
import { HomePage } from './pages/HomePage';
import { ImagesPage } from './pages/ImagesPage';
import { ThemePreviewPage } from './pages/ThemePreviewPage';

export default function App() {
  useDocumentTitle();

  return (
    <Routes>
      <Route path="/themes" element={<ThemePreviewPage />} />
      <Route element={<SiteLayout />}>
        <Route index element={<HomePage />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="images" element={<ImagesPage />} />
        <Route path="code" element={<CodePage />} />
        <Route path="cv" element={<CvPage />} />
      </Route>
    </Routes>
  );
}