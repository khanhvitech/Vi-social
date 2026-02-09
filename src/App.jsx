import { Routes, Route } from 'react-router-dom'
import Header from './components/layout/Header'
import Footer from './components/layout/Footer'
import HomePage from './pages/HomePage'
import AboutPage from './pages/AboutPage'
import ContactPage from './pages/ContactPage'
import NotFoundPage from './pages/NotFoundPage'
import { TeamPage, CareersPage, StudentTestimonialsPage } from './pages/about'
import { ServicesPage, FacebookServicePage, ZaloServicePage, OtherServicesPage } from './pages/services'
import SoftwarePage from './pages/software/SoftwarePage'
import { TrainingPage, TrainingDetailPage } from './pages/training'
import { BlogPage } from './pages/blog'
import { NewsPage, NewsDetailPage } from './pages/news'

function App() {
  return (
    <div className="app">
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/about/team" element={<TeamPage />} />
          <Route path="/about/careers" element={<CareersPage />} />
          <Route path="/about/testimonials" element={<StudentTestimonialsPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/services/facebook" element={<FacebookServicePage />} />
          <Route path="/services/zalo" element={<ZaloServicePage />} />
          <Route path="/services/other" element={<OtherServicesPage />} />
          <Route path="/software" element={<SoftwarePage />} />
          <Route path="/software/:category" element={<SoftwarePage />} />
          <Route path="/training" element={<TrainingPage />} />
          <Route path="/training/:slug" element={<TrainingDetailPage />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/news" element={<NewsPage />} />
          <Route path="/news/:slug" element={<NewsDetailPage />} />
          <Route path="/news/category/:category" element={<NewsPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}

export default App
