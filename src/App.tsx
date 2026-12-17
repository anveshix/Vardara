import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Loader2 } from 'lucide-react';
import Shell from './components/Shell';
import ErrorBoundary from './components/ui/ErrorBoundary';
import { ToastProvider } from './components/ui/ToastProvider';
import { AuthProvider } from './contexts/AuthContext';

const LandingPage = lazy(() => import('./pages/LandingPage'));
const CreatePage = lazy(() => import('./pages/CreatePage'));
const LearnPage = lazy(() => import('./pages/LearnPage'));
const SoftSkillsCatalog = lazy(() => import('./pages/SoftSkillsCatalog'));
const CourseDetail = lazy(() => import('./pages/CourseDetail'));
const VerifyCertificatePage = lazy(() => import('./pages/VerifyCertificatePage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));

function PageLoader() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center gap-2 text-pine font-nunito">
      <Loader2 size={28} className="animate-spin text-moss" />
      <span className="text-xs font-bold tracking-wide text-pine/70">Loading Verdara workspace...</span>
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <ToastProvider>
        <AuthProvider>
          <BrowserRouter basename={import.meta.env.BASE_URL}>
            <Shell>
              <Suspense fallback={<PageLoader />}>
                <Routes>
                  <Route path="/" element={<LandingPage />} />
                  <Route path="/create" element={<CreatePage />} />
                  <Route path="/learn" element={<LearnPage />} />
                  <Route path="/soft-skills" element={<SoftSkillsCatalog />} />
                  <Route path="/soft-skills/:slug" element={<CourseDetail />} />
                  <Route path="/verify/:certId" element={<VerifyCertificatePage />} />
                  <Route path="*" element={<NotFoundPage />} />
                </Routes>
              </Suspense>
            </Shell>
          </BrowserRouter>
        </AuthProvider>
      </ToastProvider>
    </ErrorBoundary>
  );
}