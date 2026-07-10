import { lazy, Suspense } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

// ── Auth ──────────────────────────────────────────────────────────────────────
import { AuthProvider } from './auth/AuthContext'
import ProtectedRoute from './auth/ProtectedRoute'

// ── Landing Page components (eager — critical above-the-fold path) ────────────
import Header from './components/Header'
import Hero from './components/Hero'
import VillageIntro from './components/VillageIntro'
import OrganizationChart from './components/OrganizationChart'
import StatisticsSection from './components/StatisticsSection'
import VillageDataSection from './components/VillageDataSection'
import EcoIndustrySection from './components/EcoIndustrySection'
import NewsSection from './components/NewsSection'
import InitiativesSection from './components/InitiativesSection'
import CommunitySection from './components/CommunitySection'
import Footer from './components/Footer'

// ── Error / utility UI ────────────────────────────────────────────────────────
import LoadingScreen from './components/LoadingScreen'
import NotFoundPage from './components/NotFoundPage'

// ── Lazy-loaded routes ────────────────────────────────────────────────────────
// Auth pages
const LoginPage = lazy(() => import('./pages/LoginPage'))

// Admin portal (authenticated)
const AdminDashboard = lazy(() => import('./portal-admin/AdminDashboard'))

// Public portal layout + pages
const PortalLayout       = lazy(() => import('./portal/PortalLayout'))
const DashboardUtama     = lazy(() => import('./portal/pages/DashboardUtama'))
const EcoIndustryPage    = lazy(() => import('./portal/pages/EcoIndustryPage'))
const EnergiDesaPage     = lazy(() => import('./portal/pages/EnergiDesaPage'))
const BankSampahPage     = lazy(() => import('./portal/pages/BankSampahPage'))
const SitePlanPage       = lazy(() => import('./portal/pages/SitePlanPage'))
const SmartEnvironmentPage = lazy(() => import('./portal/pages/SmartEnvironmentPage'))
const SdgsDesaPage       = lazy(() => import('./portal/pages/SdgsDesaPage'))
const SotkDesaPage       = lazy(() => import('./portal/pages/SotkDesaPage'))
const KeuanganDesaPage   = lazy(() => import('./portal/pages/KeuanganDesaPage'))

import './styles/globals.css'

// ── Landing page layout (eager) ───────────────────────────────────────────────
function LandingPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <Hero />
      <VillageIntro />
      <OrganizationChart />
      <StatisticsSection />
      <VillageDataSection />
      <EcoIndustrySection />
      <NewsSection />
      <InitiativesSection />
      <CommunitySection />
      <Footer />
    </div>
  )
}

// ── App ───────────────────────────────────────────────────────────────────────
export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        {/*
         * Suspense wraps all routes so that when a lazy chunk is loading,
         * the full-screen LoadingScreen is displayed instead of a blank page.
         */}
        <Suspense fallback={<LoadingScreen />}>
          <Routes>
            {/* Landing page — eager */}
            <Route path="/" element={<LandingPage />} />

            {/* Login */}
            <Route path="/login" element={<LoginPage />} />

            {/* Admin portal — protected + lazy */}
            <Route
              path="/portal-admin"
              element={
                <ProtectedRoute>
                  <AdminDashboard />
                </ProtectedRoute>
              }
            />

            {/* Public portal — nested lazy routes */}
            <Route path="/portal" element={<PortalLayout />}>
              <Route index                   element={<DashboardUtama />} />
              <Route path="eco-industry"     element={<EcoIndustryPage />} />
              <Route path="energi-desa"      element={<EnergiDesaPage />} />
              <Route path="bank-sampah"      element={<BankSampahPage />} />
              <Route path="site-plan"        element={<SitePlanPage />} />
              <Route path="smart-environment" element={<SmartEnvironmentPage />} />
              <Route path="sdgs-desa"        element={<SdgsDesaPage />} />
              <Route path="sotk-desa"        element={<SotkDesaPage />} />
              <Route path="keuangan-desa"    element={<KeuanganDesaPage />} />
            </Route>

            {/* 404 — any unknown URL */}
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </BrowserRouter>
    </AuthProvider>
  )
}

