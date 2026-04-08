import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import ProtectedRoute from './components/ProtectedRoute';
import AuthLanding from './pages/AuthLanding';
import Home from './pages/Home';
import Detection from './pages/Detection';
import Reports from './pages/Reports';
import Learning from './pages/Learning';
import Dashboard from './pages/Dashboard';
import Extension from './pages/Extension';
import Settings from './pages/Settings';
import Account from './pages/Account';
import VictimPortal from './pages/VictimPortal';
import LegalChat from './pages/LegalChat';
import CourseDetail from './pages/CourseDetail';
import LessonView from './pages/LessonView';
import CaseStudyView from './pages/CaseStudyView';
import CourseComplete from './pages/CourseComplete';
import { AuthProvider } from './contexts/AuthContext';
import { ThemeProvider } from './contexts/ThemeContext';
import { LanguageProvider } from './contexts/LanguageContext';
import { useAuth } from './contexts/AuthContext';

function AppRoutes() {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return null;
  }

  return (
    <Routes>
      <Route path="/account" element={<Account />} />
      {!user ? (
        <Route path="*" element={<AuthLanding />} />
      ) : (
        <>
          <Route path="/" element={<Home />} />
          <Route path="/detection" element={<Detection />} />
          <Route path="/reports" element={<Reports />} />
          <Route path="/learning" element={<Learning />} />
          <Route path="/course/:courseId" element={<CourseDetail />} />
          <Route path="/lesson/:courseId/:lessonId" element={<LessonView />} />
          <Route path="/case-study/:caseId" element={<CaseStudyView />} />
          <Route path="/course-complete/:courseId" element={<CourseComplete />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/extension" element={<Extension />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/victim-portal" element={<VictimPortal />} />
          <Route path="/legal-chat" element={<LegalChat />} />
        </>
      )}
    </Routes>
  );
}

function App() {
  return (
    <AuthProvider>
      <ThemeProvider>
        <LanguageProvider>
          <Router>
            <div className="min-h-screen bg-gradient-to-br from-blue-50 via-cyan-50 to-teal-50">
              <Header />
              <AppRoutes />
            </div>
          </Router>
        </LanguageProvider>
      </ThemeProvider>
    </AuthProvider>
  );
}

export default App;