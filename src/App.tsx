import React, { useEffect } from 'react';
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation } from
'react-router-dom';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { WhyChooseUsPage } from './pages/WhyChooseUsPage';
import { ServicesPage } from './pages/ServicesPage';
import { ContactPage } from './pages/ContactPage';
import { WebsiteDevelopmentPage } from './pages/WebsiteDevelopmentPage';
import { DesigningServicesPage } from './pages/DesigningServicesPage';
import { DigitalMarketingPage } from './pages/DigitalMarketingPage';
import { EventsConsultingPage } from './pages/EventsConsultingPage';
import { AnalyticsQAPage } from './pages/AnalyticsQAPage';
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}
export function App() {
  return (
    <Router>
      <ScrollToTop />
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/why-choose-us" element={<WhyChooseUsPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/contact" element={<ContactPage />} />

          {/* Service Detail Routes */}
          <Route
            path="/services/website-development"
            element={<WebsiteDevelopmentPage />} />

          <Route
            path="/services/designing"
            element={<DesigningServicesPage />} />

          <Route
            path="/services/digital-marketing"
            element={<DigitalMarketingPage />} />

          <Route
            path="/services/events-consulting"
            element={<EventsConsultingPage />} />

          <Route path="/services/analytics-qa" element={<AnalyticsQAPage />} />
        </Routes>
      </Layout>
    </Router>);

}