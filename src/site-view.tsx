'use client';
import { StrictMode } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import './index.css';
import HomePage from './views/HomePage';
import ProvidersPage from './views/ProvidersPage';
import LifeSciencesPage from './views/LifeSciencesPage';
import CustomersPage from './views/CustomersPage';
import ClinicalResearchPage from './views/ClinicalResearchPage';
import ResourcesPage from './views/ResourcesPage';
import AboutPage from './views/AboutPage';
import ContactPage from './views/ContactPage';
import LoginPage from './views/LoginPage';
import AdminDashboard from './admin/AdminDashboard';
export default function SiteView() {
  return <div id="root"><StrictMode>
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Public website routes */}
          <Route path="/" element={<HomePage />} />
          <Route path="/providers" element={<ProvidersPage />} />
          <Route path="/life-sciences" element={<LifeSciencesPage />} />
          <Route path="/customers" element={<CustomersPage />} />
          <Route path="/clinical-research" element={<ClinicalResearchPage />} />
          <Route path="/resources" element={<ResourcesPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />

          {/* Admin routes */}
          <Route path="/admin/login" element={<LoginPage />} />
          <Route
            path="/admin"
            element={
              <ProtectedRoute>
                <AdminDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/*"
            element={
              <ProtectedRoute>
                <AdminDashboard />
              </ProtectedRoute>
            }
          />

          {/* Catch-all redirect */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  </StrictMode></div>;
}
