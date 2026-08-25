/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { HelmetProvider } from 'react-helmet-async';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Layout } from './components/layout/Layout';
import { Home } from './pages/Home';
import { About } from './pages/About';
import { Services } from './pages/Services';
import { ServiceDetail } from './pages/ServiceDetail';
import { Blog } from './pages/Blog';
import { Contact } from './pages/Contact';
import { Legal } from './pages/Legal';

export default function App() {
  return (
    <HelmetProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="about-us" element={<About />} />
            <Route path="services" element={<Services />} />
            <Route path="web-designing" element={<ServiceDetail />} />
            <Route path="seo-services" element={<ServiceDetail />} />
            <Route path="website-development" element={<ServiceDetail />} />
            <Route path="ecommerce-website" element={<ServiceDetail />} />
            <Route path="blog" element={<Blog />} />
            <Route path="contact" element={<Contact />} />
            <Route path="privacy-policy" element={<Legal />} />
            <Route path="terms" element={<Legal />} />
            <Route path="disclaimer" element={<Legal />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </HelmetProvider>
  );
}
