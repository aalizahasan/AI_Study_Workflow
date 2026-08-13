import React from 'react';
import { BrowserRouter, Routes, Route, Navigate, Outlet } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { WorkspaceProvider } from './context/WorkspaceContext';
import { ThemeProvider } from './context/ThemeContext';
import { ToastProvider } from './context/ToastContext';

import { Header } from './components/common/Header';
import { Sidebar } from './components/common/Sidebar';
import { GlobalSearchModal } from './components/common/GlobalSearchModal';
import { FloatingAIAssistant } from './components/common/FloatingAIAssistant';
import { ProtectedRoute } from './components/common/ProtectedRoute';
import { ToastContainer } from './components/common/ToastContainer';

import { LandingPage } from './pages/LandingPage';
import { LoginPage } from './pages/auth/LoginPage';
import { RegisterPage } from './pages/auth/RegisterPage';
import { OnboardingPage } from './pages/auth/OnboardingPage';
import { ForgotPasswordPage } from './pages/auth/ForgotPasswordPage';
import { ResetPasswordPage } from './pages/auth/ResetPasswordPage';
import { NotFoundPage } from './pages/NotFoundPage';

import { DashboardPage } from './pages/dashboard/DashboardPage';
import { DocumentLibraryPage } from './pages/documents/DocumentLibraryPage';
import { DocumentViewerPage } from './pages/documents/DocumentViewerPage';
import { AITutorPage } from './pages/tutor/AITutorPage';
import { SummaryGeneratorPage } from './pages/summaries/SummaryGeneratorPage';
import { QuizGeneratorPage } from './pages/quizzes/QuizGeneratorPage';
import { FlashcardPage } from './pages/flashcards/FlashcardPage';
import { NotesPage } from './pages/notes/NotesPage';
import { PlannerPage } from './pages/planner/PlannerPage';
import { AnalyticsPage } from './pages/analytics/AnalyticsPage';
import { SettingsPage } from './pages/settings/SettingsPage';
import { ShowcasePage } from './pages/showcase/ShowcasePage';

// Layout wrapper for authenticated dashboard routes
const DashboardLayout: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <Header />
        <main className="flex-1 overflow-y-auto">
          <Outlet />
        </main>
      </div>
      <GlobalSearchModal />
      <FloatingAIAssistant />
      <ToastContainer />
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <ThemeProvider>
      <ToastProvider>
        <AuthProvider>
          <WorkspaceProvider>
            <BrowserRouter>
              <Routes>
                {/* Public Routes */}
                <Route path="/" element={<LandingPage />} />
                <Route path="/showcase" element={<ShowcasePage />} />
                <Route path="/auth/login" element={<LoginPage />} />
                <Route path="/auth/register" element={<RegisterPage />} />
                <Route path="/auth/onboarding" element={<OnboardingPage />} />
                <Route path="/auth/forgot-password" element={<ForgotPasswordPage />} />
                <Route path="/auth/reset-password" element={<ResetPasswordPage />} />

                {/* Protected App Workspace Routes */}
                <Route path="/app" element={<ProtectedRoute />}>
                  <Route element={<DashboardLayout />}>
                    <Route index element={<Navigate to="/app/dashboard" replace />} />
                    <Route path="dashboard" element={<DashboardPage />} />
                    <Route path="documents" element={<DocumentLibraryPage />} />
                    <Route path="documents/:id" element={<DocumentViewerPage />} />
                    <Route path="tutor" element={<AITutorPage />} />
                    <Route path="summaries" element={<SummaryGeneratorPage />} />
                    <Route path="quizzes" element={<QuizGeneratorPage />} />
                    <Route path="flashcards" element={<FlashcardPage />} />
                    <Route path="notes" element={<NotesPage />} />
                    <Route path="planner" element={<PlannerPage />} />
                    <Route path="analytics" element={<AnalyticsPage />} />
                    <Route path="settings" element={<SettingsPage />} />
                  </Route>
                </Route>

                {/* Custom 404 Route */}
                <Route path="/404" element={<NotFoundPage />} />
                <Route path="*" element={<NotFoundPage />} />
              </Routes>
            </BrowserRouter>
          </WorkspaceProvider>
        </AuthProvider>
      </ToastProvider>
    </ThemeProvider>
  );
};

export default App;
