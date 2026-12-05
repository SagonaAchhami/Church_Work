
import { Navigate, Route, Routes } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import About from "./pages/About";
import Programs from "./pages/Programs";
import ProgramDetails from "./pages/ProgramDetails";
import StudentLife from "./pages/StudentLife";
import Contact from "./pages/Contact";
import AdminLogin from "./pages/AdminLogin";

import Dashboard from "./admin/Dashboard";
import AdminLayout from "./admin/AdminLayout";
import ProtectedAdminRoute from "./admin/ProtectedAdminRoute";
import { AdminAuthProvider } from "./admin/AdminAuthContext";
import ManagePrograms from "./admin/ManagePrograms";
import ManagePages from "./admin/ManagePages";
import ManageSettings from "./admin/ManageSettings";

function NotFound() {
  return (
    <main className="not-found-page">
      <h1>404</h1>
      <h2>Page not found</h2>
      <p>The page you are looking for does not exist.</p>
      <a href="/">Return to Home</a>
    </main>
  );
}

function PublicLayout({ children }) {
  return (
    <>
      <Navbar />
      {children}
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <AdminAuthProvider>
      <Routes>
        <Route
          path="/"
          element={<PublicLayout><Home /></PublicLayout>}
        />
        <Route
          path="/about"
          element={<PublicLayout><About /></PublicLayout>}
        />
        <Route
          path="/programs"
          element={<PublicLayout><Programs /></PublicLayout>}
        />
        <Route
          path="/programs/:id"
          element={<PublicLayout><ProgramDetails /></PublicLayout>}
        />
        <Route
          path="/student-life"
          element={<PublicLayout><StudentLife /></PublicLayout>}
        />
        <Route
          path="/contact"
          element={<PublicLayout><Contact /></PublicLayout>}
        />

        <Route path="/admin/login" element={<AdminLogin />} />

        <Route element={<ProtectedAdminRoute />}>
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<Dashboard />} />
            <Route path="programs" element={<ManagePrograms />} />
            <Route path="pages" element={<ManagePages />} />
            <Route path="settings" element={<ManageSettings />} />
          </Route>
        </Route>

        <Route path="*" element={<NotFound />} />
      </Routes>
    </AdminAuthProvider>
  );
}
