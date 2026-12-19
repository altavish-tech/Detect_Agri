import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { AppLayout } from './components/layout/AppLayout';

// Farmer Pages
import { WelcomePage } from './pages/farmer/WelcomePage';
import { AuthPage } from './pages/auth/AuthPage';
import { OAuthCallbackPage } from './pages/auth/OAuthCallbackPage';
import { FarmerHomePage } from './pages/farmer/FarmerHomePage';
import { ReportProblemStep1Page } from './pages/farmer/ReportProblemStep1Page';
import { CropPhotoCapturePage } from './pages/farmer/CropPhotoCapturePage';
import { AiAnalysisProgressPage } from './pages/farmer/AiAnalysisProgressPage';
import { AiDiagnosisResultPage } from './pages/farmer/AiDiagnosisResultPage';
import { UncertainDiagnosisPage } from './pages/farmer/UncertainDiagnosisPage';
import { RiskAnalysisSummaryPage } from './pages/farmer/RiskAnalysisSummaryPage';
import { FarmerAdvisoryGuidePage } from './pages/farmer/FarmerAdvisoryGuidePage';
import { CropHealthProgressPage } from './pages/farmer/CropHealthProgressPage';
import { WeatherForecastPage } from './pages/farmer/WeatherForecastPage';
import { MyReportsPage } from './pages/farmer/MyReportsPage';
import { ReportDetailPage } from './pages/farmer/ReportDetailPage';

// Expert Pages
import { ExpertDashboardPage } from './pages/expert/ExpertDashboardPage';
import { ExpertDashboardPageEnhanced } from './pages/expert/ExpertDashboardPageEnhanced';
import { ExpertCaseAnalysisPage } from './pages/expert/ExpertCaseAnalysisPage';

// DAO Pages
import { OfficerMonitoringPage } from './pages/dao/OfficerMonitoringPage';
import { OfficerMonitoringPageEnhanced } from './pages/dao/OfficerMonitoringPageEnhanced';
import { RegionalAnalyticsPage } from './pages/dao/RegionalAnalyticsPage';
import { EarlyWarningCenterPage } from './pages/dao/EarlyWarningCenterPage';
import { VillageDetailPage } from './pages/dao/VillageDetailPage';

// Student Pages
import { StudentDashboardPage } from './pages/student/StudentDashboardPage';
import { QuizPage } from './pages/student/QuizPage';

// Admin Pages
import { AdminDashboardPage } from './pages/admin/AdminDashboardPage';
import { VideoUploadPage } from './pages/admin/VideoUploadPage';

export const App: React.FC = () => {
  return (
    <AppProvider>
      <BrowserRouter>
        <Routes>
          {/* Welcome Screen */}
          <Route path="/" element={<WelcomePage />} />
          <Route path="/welcome" element={<WelcomePage />} />
          <Route path="/auth" element={<AuthPage />} />
          <Route path="/auth/callback" element={<OAuthCallbackPage />} />

          {/* Main App Layout containing TopAppBar, NavigationDrawer, and BottomNavBar */}
          <Route element={<AppLayout />}>
            {/* Farmer Routes */}
            <Route path="/farmer/home" element={<FarmerHomePage />} />
            <Route path="/farmer/report" element={<ReportProblemStep1Page />} />
            <Route path="/farmer/photo-capture" element={<CropPhotoCapturePage />} />
            <Route path="/farmer/analyzing" element={<AiAnalysisProgressPage />} />
            <Route path="/farmer/diagnosis" element={<AiDiagnosisResultPage />} />
            <Route path="/farmer/uncertain" element={<UncertainDiagnosisPage />} />
            <Route path="/farmer/risk-analysis" element={<RiskAnalysisSummaryPage />} />
            <Route path="/farmer/advisory" element={<FarmerAdvisoryGuidePage />} />
            <Route path="/farmer/progress" element={<CropHealthProgressPage />} />
            <Route path="/farmer/weather" element={<WeatherForecastPage />} />
            <Route path="/farmer/my-reports" element={<MyReportsPage />} />
            <Route path="/farmer/report-detail/:reportId" element={<ReportDetailPage />} />

            {/* Expert Routes */}
            <Route path="/expert/dashboard" element={<ExpertDashboardPage />} />
            <Route path="/expert/dashboard-enhanced" element={<ExpertDashboardPageEnhanced />} />
            <Route path="/expert/case/:caseId" element={<ExpertCaseAnalysisPage />} />

            {/* DAO Officer Routes */}
            <Route path="/dao/monitoring" element={<OfficerMonitoringPage />} />
            <Route path="/dao/monitoring-enhanced" element={<OfficerMonitoringPageEnhanced />} />
            <Route path="/dao/analytics" element={<RegionalAnalyticsPage />} />
            <Route path="/dao/early-warnings" element={<EarlyWarningCenterPage />} />
            <Route path="/dao/village/:villageName" element={<VillageDetailPage />} />

            {/* Student Routes */}
            <Route path="/student/dashboard" element={<StudentDashboardPage />} />
            <Route path="/student/quiz/:topicId" element={<QuizPage />} />

            {/* Admin Routes */}
            <Route path="/admin/dashboard" element={<AdminDashboardPage />} />
            <Route path="/admin/video-upload" element={<VideoUploadPage />} />
            <Route path="/admin/video-management" element={<AdminDashboardPage />} />
          </Route>

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AppProvider>
  );
};

export default App;
