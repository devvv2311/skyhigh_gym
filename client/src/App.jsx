import { Routes, Route, useLocation } from "react-router-dom";
import Layout from "./components/Layout";
import PageTransition from "./components/PageTransition";
import HomePage from "./pages/HomePage";
import PlansPage from "./pages/PlansPage";
import TrainersPage from "./pages/TrainersPage";
import ContactPage from "./pages/ContactPage";
import CustomizePage from "./pages/CustomizePage";
import AIAdvisorPage from "./pages/AIAdvisorPage";
import AdminPage from "./pages/AdminPage";
import LoginPage from "./pages/LoginPage";
import SignupPage from "./pages/SignupPage";
import AdminLoginPage from "./pages/AdminLoginPage";
import DashboardPage from "./pages/DashboardPage";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  const location = useLocation();

  return (
    <Layout>
      <PageTransition location={location}>
        <Routes location={location}>
          <Route path="/" element={<HomePage />} />
          <Route path="/plans" element={<PlansPage />} />
          <Route path="/trainers" element={<TrainersPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route
            path="/customize"
            element={
              <ProtectedRoute roles={["user"]}>
                <CustomizePage />
              </ProtectedRoute>
            }
          />
          <Route path="/ai-advisor" element={<AIAdvisorPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />
          <Route path="/admin/login" element={<AdminLoginPage />} />
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute roles={["user"]}>
                <DashboardPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin"
            element={
              <ProtectedRoute roles={["admin"]}>
                <AdminPage />
              </ProtectedRoute>
            }
          />
        </Routes>
      </PageTransition>
    </Layout>
  );
}

export default App;
