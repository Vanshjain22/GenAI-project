import { createBrowserRouter } from "react-router-dom";

// Auth
import Login from "./features/auth/pages/Login";
import Register from "./features/auth/pages/Register";
import Home from "./features/auth/pages/Home";
import Protected from "./features/auth/components/protected";

// Layout
import { AppLayout } from "./components/Layout/AppLayout";

// Dashboard
import DashboardPage from "./features/dashboard/DashboardPage";
import ProfilePage from "./features/dashboard/ProfilePage";

// Resume
import ResumeListPage from "./features/resume/pages/ResumeListPage";
import ResumeBuilderPage from "./features/resume/pages/ResumeBuilderPage";
import ResumeDetailPage from "./features/resume/pages/ResumeDetailPage";

// Interview
import InterviewGenerator from "./features/ai/InterviewGenerator";
import ReportPage from "./features/ai/ReportPage";
import InterviewListPage from "./features/ai/pages/InterviewListPage";
import InterviewDetailPage from "./features/ai/pages/InterviewDetailPage";

// Cover Letter
import CoverLetterListPage from "./features/cover-letter/pages/CoverLetterListPage";
import CoverLetterGeneratePage from "./features/cover-letter/pages/CoverLetterGeneratePage";
import CoverLetterDetailPage from "./features/cover-letter/pages/CoverLetterDetailPage";

// Career Roadmap
import RoadmapListPage from "./features/career-roadmap/pages/RoadmapListPage";
import RoadmapGeneratePage from "./features/career-roadmap/pages/RoadmapGeneratePage";
import RoadmapDetailPage from "./features/career-roadmap/pages/RoadmapDetailPage";

// Job Match
import JobMatchListPage from "./features/job-match/pages/JobMatchListPage";
import JobMatchAnalyzePage from "./features/job-match/pages/JobMatchAnalyzePage";
import JobMatchDetailPage from "./features/job-match/pages/JobMatchDetailPage";

export const router = createBrowserRouter([
  // Public routes
  {
    path: "/",
    element: <Home />,
  },
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/register",
    element: <Register />,
  },

  // Protected routes — wrapped in AppLayout (sidebar shell)
  {
    element: (
      <Protected>
        <AppLayout />
      </Protected>
    ),
    children: [
      // Dashboard
      { path: "/dashboard", element: <DashboardPage /> },
      { path: "/profile", element: <ProfilePage /> },

      // Resume
      { path: "/resume", element: <ResumeListPage /> },
      { path: "/resume/new", element: <ResumeBuilderPage /> },
      { path: "/resume/:id/edit", element: <ResumeBuilderPage /> },
      { path: "/resume/:id", element: <ResumeDetailPage /> },

      // Interview Prep
      { path: "/interview", element: <InterviewListPage /> },
      { path: "/interview/new", element: <InterviewGenerator /> },
      { path: "/interview/:id", element: <ReportPage /> },
      { path: "/report", element: <ReportPage /> },

      // Legacy route kept for backward compat
      { path: "/interview-generator", element: <InterviewGenerator /> },

      // Cover Letter
      { path: "/cover-letter", element: <CoverLetterListPage /> },
      { path: "/cover-letter/new", element: <CoverLetterGeneratePage /> },
      { path: "/cover-letter/:id", element: <CoverLetterDetailPage /> },

      // Career Roadmap
      { path: "/career-roadmap", element: <RoadmapListPage /> },
      { path: "/career-roadmap/new", element: <RoadmapGeneratePage /> },
      { path: "/career-roadmap/:id", element: <RoadmapDetailPage /> },

      // Job Match
      { path: "/job-match", element: <JobMatchListPage /> },
      { path: "/job-match/new", element: <JobMatchAnalyzePage /> },
      { path: "/job-match/:id", element: <JobMatchDetailPage /> },
    ],
  },
]);