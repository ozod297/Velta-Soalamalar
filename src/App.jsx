import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  useLocation,
} from "react-router-dom";
import { AppProvider } from "./context/AppContext";
import { AdminProvider } from "./context/AdminContext";
import { useAdmin } from "./context/AdminContext";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import HomePage from "./pages/HomePage";
import DrugsPage from "./pages/DrugsPage";
import DrugDetailPage from "./pages/DrugDetailPage";
import CompanyPage from "./pages/CompanyPage";
import NewsPage from "./pages/NewsPage";
import PartnersPage from "./pages/PartnersPage";
import ContactPage from "./pages/ContactPage";
import AdminLoginPage from "./pages/AdminLoginPage";
import AdminDashboardPage from "./pages/AdminDashboardPage";
import PageNotFaund from "./pages/PageNotFaund";
import "./index.css";

function ProtectedRoute({ children }) {
  const { isLoggedIn } = useAdmin();
  return isLoggedIn ? children : <Navigate to="/admin" replace />;
}

function Layout({ children }) {
  const location = useLocation();
  return (
    <div
      style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}
    >
      <Navbar />
      <main key={location.pathname} style={{ flex: 1 }}>
        {children}
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AdminProvider>
        <BrowserRouter>
          <Routes>
            {/* Admin routes — Navbar/Footer yo'q */}
            <Route path="/admin" element={<AdminLoginPage />} />
            <Route
              path="/admin/dashboard"
              element={
                <ProtectedRoute>
                  <AdminDashboardPage />
                </ProtectedRoute>
              }
            />

            {/* Public routes */}
            <Route
              path="/*"
              element={
                <Layout>
                  <Routes>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/drugs" element={<DrugsPage />} />
                    <Route path="/drugs/:slug" element={<DrugDetailPage />} />
                    <Route path="/company" element={<CompanyPage />} />
                    <Route path="/news" element={<NewsPage />} />
                    <Route path="/partners" element={<PartnersPage />} />
                    <Route path="/contact" element={<ContactPage />} />
                  </Routes>
                </Layout>
              }
            />
            <Route path="*" element={<PageNotFaund />} />
          </Routes>
        </BrowserRouter>
      </AdminProvider>
    </AppProvider>
  );
}
