
import { useEffect } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import { Navbar } from '@/components/Navbar'
import { Footer } from '@/components/Footer'
import { Loader } from '@/components/Loader'
import { CustomCursor } from '@/components/CustomCursor'
import { BackToTop } from '@/components/BackToTop'
import { ScrollToHash } from '@/components/ScrollToHash'
import HomePage from '@/pages/HomePage'
import PrivacyPage from '@/pages/PrivacyPage'
import TermsPage from '@/pages/TermsPage'
import NotFoundPage from '@/pages/NotFoundPage'
import { initializeAnalytics, trackPageView } from '@/lib/analytics'

function AnalyticsTracker() {
  const location = useLocation()

  useEffect(() => {
    initializeAnalytics()
  }, [])

  useEffect(() => {
    trackPageView(location.pathname + location.search)
  }, [location.pathname, location.search])

  return null
}

export default function App() {
  return (
    <BrowserRouter>
      <AnalyticsTracker />

      <a
        href="#main"
        className="sr-only z-[200] rounded-full bg-neon px-4 py-2 font-semibold text-black focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>

      <ScrollToHash />
      <Loader />
      <CustomCursor />
      <Navbar />

      <main id="main">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/privacy" element={<PrivacyPage />} />
          <Route path="/terms" element={<TermsPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>

      <Footer />
      <BackToTop />
    </BrowserRouter>
  )
}
